import type { Client } from "@hey-api/client-fetch";
import { describe, expect, it } from "vitest";

import {
  createAuth,
  createAuthClient,
  getSession,
  requestOtp,
  signIn,
  signOut,
  signUp,
  verifyOtp,
} from "./index";

const BASE = "https://site.test";

/**
 * The headers a client is configured with.
 *
 * `getConfig()` types them as the union it accepts rather than the `Headers` it
 * normalises them to, so this narrows — and throws rather than defaulting,
 * since a quietly empty `Headers` would make "no Authorization header" pass for
 * the wrong reason.
 */
const configuredHeaders = (client: Client): Headers => {
  const { headers } = client.getConfig();

  if (!(headers instanceof Headers)) {
    throw new Error("expected the client to normalise its headers");
  }

  return headers;
};

/**
 * A `fetch` that answers every call the same way, keeping the requests it was
 * given.
 *
 * The requests are the point of most of these tests: the client builds a
 * `Request` and hands it straight to this, so its url, method, headers and body
 * are what actually went out.
 */
const stubFetch = (response: () => Response) => {
  const requests: Request[] = [];

  const fetchImpl: typeof globalThis.fetch = async (input) => {
    requests.push(input as Request);

    return response();
  };

  return { fetchImpl, requests };
};

const json = (
  status: number,
  body?: unknown,
  headers: Record<string, string> = {},
) =>
  new Response(body === undefined ? null : JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });

/** Runs `call` against a canned response and returns both sides of it. */
const answering = async <T>(
  response: () => Response,
  call: (options: { basePath: string; fetch: typeof globalThis.fetch }) => T,
) => {
  const { fetchImpl, requests } = stubFetch(response);
  const result = await call({ basePath: BASE, fetch: fetchImpl });

  return { result, requests, request: requests[0] };
};

describe("createAuthClient", () => {
  it("defaults to the current origin", () => {
    // The acceptance criterion behind the whole module: a relative base is what
    // keeps the browser on the site's own origin, so the session cookie the API
    // sets is one the site can read back.
    expect(createAuthClient().getConfig().baseUrl).toBe("");
  });

  it("sends no Authorization header", () => {
    expect(configuredHeaders(createAuthClient()).get("Authorization")).toBeNull();
  });

  it("asks for no caching and sends credentials", () => {
    const config = createAuthClient().getConfig();

    expect(config.cache).toBe("no-store");
    expect(config.credentials).toBe("include");
  });

  it("carries no Next revalidation", () => {
    // A revalidated `me` reports whoever asked last, including after they
    // signed out.
    expect(createAuthClient().getConfig()).not.toHaveProperty("next");
  });

  it("drops a trailing slash from the base path", async () => {
    const { fetchImpl, requests } = stubFetch(() => json(200, { success: true }));

    await requestOtp({
      siteKey: "site",
      email: "ada@example.com",
      basePath: `${BASE}/`,
      fetch: fetchImpl,
    });

    expect(requests[0]?.url).toBe(`${BASE}/api/v2/site/public/auth/otp`);
  });
});

describe("getSession", () => {
  it("reads the account on a 200", async () => {
    const account = {
      name: "Ada",
      roles: [{ id: "r1", name: "member", access: { events: 1 } }],
    };

    const { result, request } = await answering(
      () => json(200, account),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toStrictEqual({
      ok: true,
      status: 200,
      data: account,
      response: expect.any(Response),
    });
    expect(request?.method).toBe("GET");
    expect(request?.url).toBe(`${BASE}/api/v2/site/public/auth/me`);
  });

  it("hands back the response so a server can forward Set-Cookie", async () => {
    const { result } = await answering(
      () =>
        new Response(JSON.stringify({ name: "Ada", roles: [] }), {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Set-Cookie": "sb-access-token=abc; Path=/",
          },
        }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(
      result.ok ? result.response.headers.getSetCookie() : [],
    ).toStrictEqual(["sb-access-token=abc; Path=/"]);
  });

  it("reports no session on a 401", async () => {
    const { result } = await answering(
      () => json(401, { error: "No session", reason: "no_session" }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toStrictEqual({
      ok: false,
      reason: "no_session",
      status: 401,
      error: "No session",
    });
  });

  it("reports an account that is not on this site on a 403", async () => {
    // Not a fault: VenueCMS accounts span every site it hosts, so this is what
    // signing in with an account belonging to a different one looks like.
    const { result } = await answering(
      () => json(403, { error: "Not on site", reason: "not_on_site" }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "not_on_site" });
  });

  it("prefers the reason in the body over the one the status implies", async () => {
    // Both the 401 and 403 schemas declare the same two reasons, so the API can
    // say `not_on_site` with either status. The body is the more specific
    // statement of the two.
    const { result } = await answering(
      () => json(401, { error: "Refused", reason: "not_on_site" }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, status: 401, reason: "not_on_site" });
  });

  it("reads an unexplained 401 as nobody being signed in", async () => {
    // The benign default: offering the login form to somebody who cannot use it
    // costs a wasted attempt, which is recoverable.
    const { result } = await answering(
      () => json(401, { error: "Unauthorized" }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "no_session" });
  });

  it("does not read an unexplained 403 as an account on another site", async () => {
    // A WAF or geo-block answers 403 without the `reason` the endpoint always
    // sends. Calling that `not_on_site` tells the caller to stop offering the
    // login form, which would leave a signed-out visitor no way back in.
    const { result } = await answering(
      () => json(403, { error: "Forbidden" }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected", status: 403 });
  });

  it("still honours a 403 that does name its reason", async () => {
    const { result } = await answering(
      () => json(403, { error: "Not on site", reason: "not_on_site" }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "not_on_site" });
  });

  it("reports a 503 as retryable rather than as no session", async () => {
    // The distinction this endpoint exists to make: treating "could not read"
    // as "nobody is signed in" shows a visitor who just signed in a browser
    // that refused their cookie.
    const { result } = await answering(
      () => json(503, { error: "Try again" }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unavailable", status: 503 });
  });

  it("reports an unknown siteKey", async () => {
    const { result } = await answering(
      () => new Response(null, { status: 404 }),
      (options) => getSession({ siteKey: "nope", ...options }),
    );

    expect(result).toMatchObject({
      ok: false,
      reason: "no_such_site",
      status: 404,
      error: null,
    });
  });

  it("reports an undocumented status as unexpected", async () => {
    const { result } = await answering(
      () => json(418, { error: "Teapot" }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected", status: 418 });
  });

  it("reports a dropped connection as a result rather than throwing", async () => {
    const result = await getSession({
      siteKey: "site",
      basePath: BASE,
      fetch: async () => {
        throw new TypeError("Failed to fetch");
      },
    });

    expect(result).toStrictEqual({
      ok: false,
      reason: "network",
      status: 0,
      error: null,
    });
  });

  it("reports a body that is not the promised JSON as unreadable", async () => {
    // The client parses a 200 before this sees it, so a broken body rejects in
    // the same place a dropped connection does. Either way there is no readable
    // answer, which is what `network` says.
    const { result } = await answering(
      () =>
        new Response("<html>gateway</html>", {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "network", status: 0 });
  });

  it("refuses an HTML page served as a 200", async () => {
    // The dangerous shape: a rewrite that falls through answers 200 with
    // `text/html`, which the client parses as text rather than rejecting. Handed
    // on as `ok`, that string would be read as a signed-in visitor.
    const { result } = await answering(
      () =>
        new Response("<!doctype html><title>Not found</title>", {
          status: 200,
          headers: { "Content-Type": "text/html" },
        }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected", status: 200 });
  });

  it("refuses a 200 whose body is a bare JSON string", async () => {
    const { result } = await answering(
      () => json(200, "signed in"),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected" });
  });

  it("refuses a 200 that carries no roles", async () => {
    // `roles` is declared required and is what authorisation is decided from.
    // Defaulting it turned any JSON object into a signed-in visitor.
    const { result } = await answering(
      () => json(200, { name: "Ada" }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected", status: 200 });
  });

  it("refuses an error body answered with a 200", async () => {
    const { result } = await answering(
      () => json(200, { error: "Not Found" }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected" });
  });

  it("refuses a 200 whose body is an array", async () => {
    // An array is `typeof "object"`, so it reached the field defaulting and
    // came back as a nameless, role-less session.
    const { result } = await answering(
      () => json(200, []),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected" });
  });

  it("defaults a name the account may not carry", async () => {
    const { result } = await answering(
      () => json(200, { roles: [] }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toStrictEqual({
      ok: true,
      status: 200,
      data: { name: null, roles: [] },
      response: expect.any(Response),
    });
  });

  it("drops roles that are not role records", async () => {
    const { result } = await answering(
      () =>
        json(200, {
          name: "Ada",
          roles: [
            { id: "r1", name: "member", access: { events: 2, bad: "no" } },
            "member",
            { name: "nameless" },
          ],
        }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toStrictEqual({
      ok: true,
      status: 200,
      data: {
        name: "Ada",
        // The non-numeric access entry goes with it; the map is declared to
        // hold numbers.
        roles: [{ id: "r1", name: "member", access: { events: 2 } }],
      },
      response: expect.any(Response),
    });
  });

  it("url-encodes the siteKey", async () => {
    const { request } = await answering(
      () => json(200, { name: null, roles: [] }),
      (options) => getSession({ siteKey: "a/b c", ...options }),
    );

    expect(request?.url).toBe(`${BASE}/api/v2/a%2Fb%20c/public/auth/me`);
  });

  it("keeps a null name rather than reading it as no account", async () => {
    // A nameless account is still an account; the caller labels it.
    const { result } = await answering(
      () => json(200, { name: null, roles: [] }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toStrictEqual({
      ok: true,
      status: 200,
      data: { name: null, roles: [] },
      response: expect.any(Response),
    });
  });
});

describe("requestOtp", () => {
  it("posts the address to the otp endpoint", async () => {
    const { result, request } = await answering(
      () => json(200, { success: true }),
      (options) =>
        requestOtp({ siteKey: "site", email: "ada@example.com", ...options }),
    );

    expect(result).toMatchObject({ ok: true, data: { success: true } });
    expect(request?.method).toBe("POST");
    expect(request?.url).toBe(`${BASE}/api/v2/site/public/auth/otp`);
    await expect(request?.json()).resolves.toStrictEqual({
      email: "ada@example.com",
    });
  });

  it("sends a captcha token only when given one", async () => {
    const { request } = await answering(
      () => json(200, { success: true }),
      (options) =>
        requestOtp({
          siteKey: "site",
          email: "ada@example.com",
          captchaToken: "tok",
          ...options,
        }),
    );

    await expect(request?.json()).resolves.toStrictEqual({
      email: "ada@example.com",
      captchaToken: "tok",
    });
  });

  it("carries the wait from a rate-limited body", async () => {
    const { result } = await answering(
      () => json(429, { error: "Slow down", retryAfter: 42 }),
      (options) =>
        requestOtp({ siteKey: "site", email: "ada@example.com", ...options }),
    );

    expect(result).toStrictEqual({
      ok: false,
      reason: "rate_limited",
      status: 429,
      error: "Slow down",
      retryAfter: 42,
    });
  });

  it("falls back to the Retry-After header", async () => {
    const { result } = await answering(
      () => json(429, { error: "Slow down" }, { "Retry-After": "30" }),
      (options) =>
        requestOtp({ siteKey: "site", email: "ada@example.com", ...options }),
    );

    expect(result).toMatchObject({ reason: "rate_limited", retryAfter: 30 });
  });

  it("omits the wait when Retry-After is a date rather than a count", async () => {
    // The refusal still stands; there is just no interval to show.
    const { result } = await answering(
      () =>
        json(
          429,
          { error: "Slow down" },
          { "Retry-After": "Wed, 21 Oct 2026 07:28:00 GMT" },
        ),
      (options) =>
        requestOtp({ siteKey: "site", email: "ada@example.com", ...options }),
    );

    expect(result).toMatchObject({ reason: "rate_limited" });
    expect(result).not.toHaveProperty("retryAfter");
  });

  it("reports a refused request", async () => {
    const { result } = await answering(
      () => json(400, { error: "Captcha failed" }),
      (options) =>
        requestOtp({ siteKey: "site", email: "ada@example.com", ...options }),
    );

    expect(result).toMatchObject({
      ok: false,
      reason: "rejected",
      error: "Captcha failed",
    });
  });

  it("refuses an error body answered with a 200", async () => {
    // The consequence this guards: a success here is what makes a form tell the
    // visitor to go and check their email.
    const { result } = await answering(
      () => json(200, { error: "Gateway timeout" }),
      (options) =>
        requestOtp({ siteKey: "site", email: "ada@example.com", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected", status: 200 });
  });

  it("refuses an HTML page served as a 200", async () => {
    // Not only `getSession`: every one of these endpoints answers with a JSON
    // object, so a 200 carrying a page is a rewrite that fell through and not
    // an accepted request. Reporting it as success tells the visitor a code is
    // on its way.
    const { result } = await answering(
      () =>
        new Response("<!doctype html><title>Not found</title>", {
          status: 200,
          headers: { "Content-Type": "text/html" },
        }),
      (options) =>
        requestOtp({ siteKey: "site", email: "ada@example.com", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected", status: 200 });
  });

  it("refuses a 200 whose body is an array", async () => {
    // An array is `typeof "object"`, so without an explicit check it counted as
    // the JSON object these endpoints are documented to answer with.
    const { result } = await answering(
      () => json(200, [{ success: true }]),
      (options) =>
        requestOtp({ siteKey: "site", email: "ada@example.com", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected", status: 200 });
  });
});

describe("verifyOtp", () => {
  it("posts the address with the code", async () => {
    const { request } = await answering(
      () => json(200, { session: {}, user: { id: "u1" } }),
      (options) =>
        verifyOtp({
          siteKey: "site",
          email: "ada@example.com",
          token: "123456",
          ...options,
        }),
    );

    expect(request?.url).toBe(`${BASE}/api/v2/site/public/auth/otp/verify`);
    await expect(request?.json()).resolves.toStrictEqual({
      email: "ada@example.com",
      token: "123456",
    });
  });

  it("reports a wrong or expired code", async () => {
    const { result } = await answering(
      () => json(401, { error: "Invalid code" }),
      (options) =>
        verifyOtp({
          siteKey: "site",
          email: "ada@example.com",
          token: "000000",
          ...options,
        }),
    );

    expect(result).toMatchObject({ ok: false, reason: "invalid_code" });
  });

  it("passes the marketing opt-in through when set to false", async () => {
    // `false` is a decision, not an absence, so it must not be dropped the way
    // an unset captcha token is.
    const { request } = await answering(
      () => json(200, { session: {}, user: { id: "u1" } }),
      (options) =>
        verifyOtp({
          siteKey: "site",
          email: "ada@example.com",
          token: "123456",
          marketingEmailOptIn: false,
          ...options,
        }),
    );

    await expect(request?.json()).resolves.toMatchObject({
      marketingEmailOptIn: false,
    });
  });
});

describe("signIn", () => {
  it("posts the credentials", async () => {
    const { request } = await answering(
      () => json(200, { session: {}, user: { id: "u1" } }),
      (options) =>
        signIn({
          siteKey: "site",
          email: "ada@example.com",
          password: "hunter2",
          ...options,
        }),
    );

    expect(request?.url).toBe(`${BASE}/api/v2/site/public/auth/signin`);
    await expect(request?.json()).resolves.toStrictEqual({
      email: "ada@example.com",
      password: "hunter2",
    });
  });

  it("reports refused credentials", async () => {
    const { result } = await answering(
      () => json(401, { error: "Invalid credentials" }),
      (options) =>
        signIn({
          siteKey: "site",
          email: "ada@example.com",
          password: "wrong",
          ...options,
        }),
    );

    expect(result).toMatchObject({
      ok: false,
      reason: "invalid_credentials",
      error: "Invalid credentials",
    });
  });

  it("reports a rejected request even though the spec declares no 400", async () => {
    // A malformed address is refused by the handler's validation whether or not
    // the spec lists the status, and a form can render "rejected". Reporting
    // `unexpected` here threw away a message it could have shown.
    const { result } = await answering(
      () => json(400, { error: "Invalid email" }),
      (options) =>
        signIn({
          siteKey: "site",
          email: "not-an-address",
          password: "hunter2",
          ...options,
        }),
    );

    expect(result).toMatchObject({
      ok: false,
      reason: "rejected",
      error: "Invalid email",
    });
  });

  it("refuses a 200 that carries no signed-in user", async () => {
    const { result } = await answering(
      () => json(200, { ok: true }),
      (options) =>
        signIn({
          siteKey: "site",
          email: "ada@example.com",
          password: "hunter2",
          ...options,
        }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected", status: 200 });
  });

  it("reports a gateway failure as retryable", async () => {
    // Only `me` documents a 503, but a 502 from a gateway in front of any of
    // these means the same thing; `unexpected` told the caller not to retry.
    const { result } = await answering(
      () => new Response("<html>bad gateway</html>", { status: 502 }),
      (options) =>
        signIn({
          siteKey: "site",
          email: "ada@example.com",
          password: "hunter2",
          ...options,
        }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unavailable", status: 502 });
  });

  it("reports rate limiting on repeated attempts", async () => {
    // Supabase throttles sign-in attempts too, not just code requests.
    const { result } = await answering(
      () => json(429, { error: "Too many attempts", retryAfter: 60 }),
      (options) =>
        signIn({
          siteKey: "site",
          email: "ada@example.com",
          password: "wrong",
          ...options,
        }),
    );

    expect(result).toMatchObject({ reason: "rate_limited", retryAfter: 60 });
  });
});

describe("server-side reads", () => {
  it("reports a relative base path with no origin as a misconfiguration", async () => {
    // These tests run under the node environment, which is the situation: no
    // `location`, so a relative URL has nothing to resolve against and the
    // request cannot be built. Reporting `network` invited a retry that could
    // never succeed.
    let sent = false;
    const result = await getSession({
      siteKey: "site",
      fetch: async () => {
        sent = true;

        return json(200, { name: null, roles: [] });
      },
    });

    expect(result).toMatchObject({ ok: false, reason: "misconfigured", status: 0 });
    expect(sent).toBe(false);
  });

  it("reports a base path with no scheme as a misconfiguration", async () => {
    // `app.venuecms.com` is not a URL. Treating anything not starting with "/"
    // as absolute let this through to fail as a retryable dropped connection.
    const result = await getSession({
      siteKey: "site",
      basePath: "app.venuecms.com",
      fetch: async () => json(200, { name: null, roles: [] }),
    });

    expect(result).toMatchObject({ ok: false, reason: "misconfigured" });
  });

  it("keeps a session field the API adds", async () => {
    // Rebuilding the body from the two known fields would drop a new one, which
    // the regenerated response type would have told callers they could read.
    const { result } = await answering(
      () => json(200, { name: "Ada", roles: [], email: "ada@example.com" }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result.ok && result.data).toMatchObject({ email: "ada@example.com" });
  });

  it("makes the call once an absolute base path is given", async () => {
    const { result } = await answering(
      () => json(200, { name: null, roles: [] }),
      (options) => getSession({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: true });
  });

  it("forwards headers so a session can be read off the caller's cookie", async () => {
    // On a server there is no cookie jar: the session belongs to the visitor's
    // request, so it has to be passed in explicitly.
    const { fetchImpl, requests } = stubFetch(() =>
      json(200, { name: "Ada", roles: [] }),
    );

    await getSession({
      siteKey: "site",
      basePath: BASE,
      headers: { Cookie: "sb-access-token=abc" },
      fetch: fetchImpl,
    });

    expect(requests[0]?.headers.get("Cookie")).toBe("sb-access-token=abc");
  });

  it("forwards headers even when the client is supplied", async () => {
    // The headers used to be baked into the client, so a supplied one — which
    // is what `createAuth` does — swallowed them and the request went out
    // without the cookie it was given.
    const { fetchImpl, requests } = stubFetch(() =>
      json(200, { name: "Ada", roles: [] }),
    );

    await getSession({
      siteKey: "site",
      client: createAuthClient({ basePath: BASE, fetch: fetchImpl }),
      headers: { Cookie: "sb-access-token=abc" },
    });

    expect(requests[0]?.headers.get("Cookie")).toBe("sb-access-token=abc");
  });

  it("reports a misconfiguration with no message of its own", async () => {
    // `error` is documented as the API's message. A developer-facing English
    // string there would be rendered to a visitor by a template showing
    // `result.error`.
    const result = await getSession({ siteKey: "site", fetch: async () => json(200) });

    expect(result).toMatchObject({ reason: "misconfigured", error: null });
  });

  it("adds a per-call header to the bound ones rather than replacing them", async () => {
    const { fetchImpl, requests } = stubFetch(() =>
      json(200, { name: "Ada", roles: [] }),
    );
    const auth = createAuth({
      siteKey: "site",
      basePath: BASE,
      headers: { "Accept-Language": "sv" },
      fetch: fetchImpl,
    });

    await auth.getSession({ headers: { Cookie: "abc" } });

    expect(requests[0]?.headers.get("Accept-Language")).toBe("sv");
    expect(requests[0]?.headers.get("Cookie")).toBe("abc");
  });

  it("lets a binding forward a different cookie per call", async () => {
    const { fetchImpl, requests } = stubFetch(() =>
      json(200, { name: "Ada", roles: [] }),
    );
    const auth = createAuth({ siteKey: "site", basePath: BASE, fetch: fetchImpl });

    await auth.getSession({ headers: { Cookie: "first" } });
    await auth.getSession({ headers: { Cookie: "second" } });

    expect(requests.map((request) => request.headers.get("Cookie"))).toStrictEqual(
      ["first", "second"],
    );
  });
});

describe("signUp", () => {
  it("reports a site that has not opted into public signups", async () => {
    const { result } = await answering(
      () => json(403, { error: "Signups are not allowed" }),
      (options) =>
        signUp({
          siteKey: "site",
          email: "ada@example.com",
          password: "hunter2",
          ...options,
        }),
    );

    expect(result).toMatchObject({ ok: false, reason: "signups_disabled" });
  });

  it("does not read an unexplained 403 as signups being disabled", async () => {
    // Same guess `getSession` stopped making: a WAF's 403 carries no `{ error }`
    // body, and reporting it as signups_disabled tells a site that does accept
    // signups that it does not.
    const { result } = await answering(
      () =>
        new Response("<!doctype html><title>Forbidden</title>", {
          status: 403,
          headers: { "Content-Type": "text/html" },
        }),
      (options) =>
        signUp({
          siteKey: "site",
          email: "ada@example.com",
          password: "hunter2",
          ...options,
        }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected", status: 403 });
  });

  it("refuses a 200 that carries no account", async () => {
    // A proxy answering `{"ok":true}` used to come back as a success whose
    // `data.user.id` threw at the call site.
    const { result } = await answering(
      () => json(200, { ok: true }),
      (options) =>
        signUp({
          siteKey: "site",
          email: "ada@example.com",
          password: "hunter2",
          ...options,
        }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected", status: 200 });
  });

  it("reports a rejected signup", async () => {
    const { result } = await answering(
      () => json(400, { error: "Password too short" }),
      (options) =>
        signUp({
          siteKey: "site",
          email: "ada@example.com",
          password: "x",
          ...options,
        }),
    );

    expect(result).toMatchObject({ ok: false, reason: "rejected" });
  });

  it("surfaces whether the address still needs confirming", async () => {
    const { result } = await answering(
      () => json(200, { user: { id: "u1" }, confirmEmail: true }),
      (options) =>
        signUp({
          siteKey: "site",
          email: "ada@example.com",
          password: "hunter2",
          ...options,
        }),
    );

    expect(result).toMatchObject({ ok: true, data: { confirmEmail: true } });
  });
});

describe("signOut", () => {
  it("posts to the signout endpoint", async () => {
    const { result, request } = await answering(
      () => json(200, { success: true }),
      (options) => signOut({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: true, data: { success: true } });
    expect(request?.method).toBe("POST");
    expect(request?.url).toBe(`${BASE}/api/v2/site/public/auth/signout`);
  });

  it("treats an empty body as success", async () => {
    const { result } = await answering(
      () => new Response(null, { status: 204 }),
      (options) => signOut({ siteKey: "site", ...options }),
    );

    // `success` is typed `boolean`, so it should not arrive `undefined` just
    // because the API answered 204 with nothing in it.
    expect(result).toMatchObject({ ok: true, status: 204, data: { success: true } });
  });

  it("refuses an error body answered with a 200", async () => {
    // Nothing in a signout body is load-bearing, so there was no field to
    // require — which let a gateway's `200 {"error":…}` report a session ended
    // while the cookie was still live.
    const { result } = await answering(
      () => json(200, { error: "Gateway timeout" }),
      (options) => signOut({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected", status: 200 });
  });

  it("refuses the endpoint's own no", async () => {
    const { result } = await answering(
      () => json(200, { success: false }),
      (options) => signOut({ siteKey: "site", ...options }),
    );

    expect(result).toMatchObject({ ok: false, reason: "unexpected" });
  });
});

describe("createAuth", () => {
  it("binds the siteKey and transport once", async () => {
    const { fetchImpl, requests } = stubFetch(() => json(200, { success: true }));
    const auth = createAuth({ siteKey: "bound", basePath: BASE, fetch: fetchImpl });

    await auth.requestOtp({ email: "ada@example.com" });
    await auth.signOut();

    expect(requests.map((request) => request.url)).toStrictEqual([
      `${BASE}/api/v2/bound/public/auth/otp`,
      `${BASE}/api/v2/bound/public/auth/signout`,
    ]);
  });

  it("reuses one client across its calls", async () => {
    const { fetchImpl } = stubFetch(() => json(200, { name: null, roles: [] }));
    const auth = createAuth({ siteKey: "bound", basePath: BASE, fetch: fetchImpl });

    await expect(auth.getSession()).resolves.toMatchObject({ ok: true });
    await expect(auth.getSession()).resolves.toMatchObject({ ok: true });
  });
});
