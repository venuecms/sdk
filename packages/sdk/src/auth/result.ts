/**
 * The shape every auth call answers with, and the plumbing that produces it.
 *
 * Auth is the one part of the SDK whose callers are forms. A form has to render
 * a refusal, so a refusal cannot be an exception; and it has to tell "the API
 * said no" apart from "the API never answered", because only one of those is
 * worth retrying and only one of them is the visitor's to fix. So nothing here
 * throws and nothing collapses a status into a boolean: every call resolves to
 * a discriminated result carrying both a machine-readable `reason` and whatever
 * message the API supplied.
 */
import type { Client } from "@hey-api/client-fetch";

import type { PublicSession } from "../client/types.gen";

/**
 * Why an auth call did not succeed.
 *
 * These are derived from the response status rather than reported by the API,
 * which sends only a message. The generated error types are no help: the spec
 * declares a different body per status, and the generator unions them with the
 * schema-less ones into `unknown`, so narrowing has to happen here.
 *
 * - `invalid_credentials` — the email/password pair was refused.
 * - `invalid_code` — the emailed code is wrong, expired, or was never asked for.
 * - `no_session` — the request carried no session this site can read.
 * - `not_on_site` — there is a session, but its account has no record on this
 *   site. VenueCMS accounts span every site it hosts, so this is an ordinary
 *   outcome of signing in with an account belonging to a different one, not a
 *   fault. The visitor holds a live session that this site will not honour.
 * - `signups_disabled` — this site has not opted into public signups.
 * - `rejected` — the API would not take the request: a failed captcha, an
 *   address it will not accept.
 * - `rate_limited` — too many attempts; `retryAfter` carries the wait when the
 *   API named one.
 * - `no_such_site` — no site answers to this `siteKey`.
 * - `misconfigured` — the call cannot be made as configured, and retrying will
 *   not change that. The one case is the default same-origin `basePath` used
 *   where there is no origin to resolve it against — a server, where a relative
 *   URL has nothing to be relative to. Separate from `network` because that one
 *   invites a retry.
 * - `unavailable` — the API could not complete the read and says to retry.
 * - `network` — no readable response at all: a dropped connection, a blocked
 *   request, or a body that was not the JSON the endpoint promises. Distinct
 *   from every reason above, all of which mean the API answered.
 * - `unexpected` — a status this endpoint does not document.
 */
export type AuthFailureReason =
  | "invalid_credentials"
  | "invalid_code"
  | "no_session"
  | "not_on_site"
  | "signups_disabled"
  | "rejected"
  | "rate_limited"
  | "no_such_site"
  | "unavailable"
  | "misconfigured"
  | "network"
  | "unexpected";

/**
 * A call that did not succeed.
 *
 * `error` is the API's own message, and `null` when it sent none — an empty
 * body, a non-JSON one, or a dropped connection. Callers show their own
 * translated message in that case rather than one written in English here.
 *
 * `status` is the HTTP status, or `0` for `network`, where there was no
 * response to take one from.
 */
export type AuthFailure<TReason extends AuthFailureReason = AuthFailureReason> =
  {
    ok: false;
    reason: TReason;
    status: number;
    error: string | null;
    /** Seconds to wait, when `reason` is `rate_limited` and the API named one. */
    retryAfter?: number;
  };

/**
 * A call that succeeded, carrying the endpoint's body.
 */
export type AuthSuccess<TData> = {
  ok: true;
  status: number;
  data: TData;
  /**
   * The API's own response.
   *
   * Here for its `Set-Cookie`. In a browser the session cookie is applied by
   * the time this resolves and nothing needs to touch it, but a server calling
   * `signIn`, `verifyOtp` or `signOut` on a visitor's behalf has to copy that
   * header onto its own response or the visitor stays exactly as signed in as
   * they were — and in the sign-out case keeps a session they asked to end.
   *
   * @example
   * ```typescript
   * const result = await signIn({ siteKey, email, password, basePath });
   *
   * if (result.ok) {
   *   for (const cookie of result.response.headers.getSetCookie()) {
   *     response.headers.append("Set-Cookie", cookie);
   *   }
   * }
   * ```
   */
  response: Response;
};

/**
 * The result of an auth call. `TReason` is narrowed per endpoint to the
 * failures that endpoint can actually produce, so a `switch` over `reason` is
 * exhaustive without arms for refusals that cannot happen.
 */
export type AuthResult<
  TData,
  TReason extends AuthFailureReason = AuthFailureReason,
> = AuthSuccess<TData> | AuthFailure<TReason>;

/**
 * The reasons any endpoint can produce, whether or not it documents them.
 *
 * `rejected` and `rate_limited` are here rather than on the two endpoints whose
 * spec declares them because the statuses behind them mean the same thing
 * wherever they appear: a 400 is "the API would not take this request" and a
 * 429 is "too many of them", on any route. Leaving them off the other four
 * turned a refusal a form could have rendered into `unexpected` — `signin`
 * answering 400 to a malformed address being the case that showed it. Whether a
 * given route currently emits either is the backend's business; the mapping
 * does not need to track it.
 */
export type CommonAuthFailureReason =
  | "rejected"
  | "rate_limited"
  | "no_such_site"
  | "unavailable"
  | "misconfigured"
  | "network"
  | "unexpected";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * The API's `{ error }` message, or null when the body did not carry one.
 *
 * The body arrives already parsed: `@hey-api/client-fetch` reads and JSON-parses
 * a failure body itself, handing back the parsed value, the raw text when it was
 * not JSON, or `{}` when it was empty. Re-reading it from the `Response` is not
 * an option — that stream is spent — which is why this takes the parsed value.
 */
export const readErrorMessage = (body: unknown): string | null =>
  isRecord(body) && typeof body.error === "string" ? body.error : null;

/**
 * The declared `reason` on a `me` refusal, when the body carried a known one.
 *
 * Only the 401 and 403 schemas declare this field, and both declare the same
 * two values — the API distinguishes "no session" from "not on this site" in
 * the body as well as the status. Where it says so, that is taken over the
 * status, since the body is the more specific statement of the two.
 */
const readRefusalReason = (
  body: unknown,
): "no_session" | "not_on_site" | undefined => {
  if (!isRecord(body)) {
    return undefined;
  }

  return body.reason === "no_session" || body.reason === "not_on_site"
    ? body.reason
    : undefined;
};

/**
 * How long to wait before retrying a rate-limited call, in seconds.
 *
 * Preferring the body over the header because the body is what the spec
 * declares; the header is the transport's copy of the same number. A
 * `Retry-After` holding an HTTP date rather than a count of seconds reports
 * nothing rather than a nonsense number — the refusal still stands, the caller
 * just has no interval to show.
 */
const readRetryAfter = (
  body: unknown,
  response: Response,
): number | undefined => {
  if (
    isRecord(body) &&
    typeof body.retryAfter === "number" &&
    Number.isFinite(body.retryAfter)
  ) {
    return body.retryAfter;
  }

  const header = response.headers.get("Retry-After");

  if (header === null || header.trim() === "") {
    return undefined;
  }

  const seconds = Number(header);

  return Number.isFinite(seconds) ? seconds : undefined;
};

/**
 * What a generated operation resolves to when `throwOnError` is left off.
 *
 * `error` holds the parsed failure body; on success `data` holds the parsed
 * one. `response` is the only place the status can be read from, since the
 * generated error types do not carry it.
 */
type SentRequest<TData> = {
  data?: TData;
  error?: unknown;
  response: Response;
};

/**
 * Accepts a success body only if it is a JSON object, which every one of these
 * endpoints answers with. Returning `undefined` marks it as not having come
 * from the API at all.
 *
 * This does not check the object's *shape*: the generated response types are
 * the contract, and a field the API stopped sending is a different problem from
 * a body that is an HTML page. {@link readSession} is stricter, because what it
 * reads decides whether somebody is signed in.
 */
const asObject = <TData>(body: unknown): TData | undefined =>
  isRecord(body) ? (body as TData) : undefined;

/**
 * Reads a `me` body.
 *
 * Stricter than {@link asObject}, because this is the read every "is anyone
 * signed in" decision rests on and "an object arrived" is not enough to answer
 * it: `{"error":"Not Found"}` is an object, and defaulting the fields it does
 * not have would turn it into a signed-in visitor with no name and no roles.
 * So `roles` has to actually be there — the spec declares it required, and it
 * is the field authorisation is decided from.
 *
 * `name` is the one field defaulted, since the API declares it nullable and an
 * account created through public signup may carry nothing but its address.
 * Refusing is the safe failure here: a caller shown `unexpected` retries or
 * reports, where a phantom session would be acted on.
 */
export const readSession = (body: unknown): PublicSession | undefined => {
  if (!isRecord(body) || !Array.isArray(body.roles)) {
    return undefined;
  }

  return {
    // Spread rather than rebuilt from the two known fields: `me` gaining one
    // would otherwise typecheck after `pnpm generate` — the generated response
    // type would carry it — and read `undefined` at runtime, because this had
    // quietly dropped everything it was not told about.
    ...body,
    name: typeof body.name === "string" ? body.name : null,
    // A role that does not parse is dropped rather than failing the whole read.
    // That is the one place here that prefers carrying on to refusing, and
    // deliberately: these roles gate what a visitor may see, so a shape change
    // costs them some access, where refusing the session costs them all of it.
    roles: body.roles.map(readRole).filter(isPresent),
  } as PublicSession;
};

type PublicRole = PublicSession["roles"][number];

/** Keeps only the numeric entries the access map is declared to hold. */
const readAccess = (value: unknown): PublicRole["access"] =>
  isRecord(value)
    ? Object.fromEntries(
        Object.entries(value).filter(
          (entry): entry is [string, number] => typeof entry[1] === "number",
        ),
      )
    : {};

const readRole = (value: unknown): PublicRole | undefined =>
  isRecord(value) &&
  typeof value.id === "string" &&
  typeof value.name === "string"
    ? { id: value.id, name: value.name, access: readAccess(value.access) }
    : undefined;

const isPresent = <T>(value: T | undefined): value is T => value !== undefined;

/**
 * Accepts a body that carries the `user` a sign-in answers with.
 *
 * `asObject` is not enough for these: it casts whatever object arrived to the
 * declared type, so a proxy's `200 {"ok":true}` became an `ok` result whose
 * `data.user.id` throws at the call site — the failure surfacing as a crash in
 * the caller rather than as the refusal it is. Only `user.id` is required,
 * since that is the field callers read and the rest of the body is the API's to
 * extend.
 */
export const readCredentialed = <TData>(body: unknown): TData | undefined =>
  isRecord(body) && isRecord(body.user) && typeof body.user.id === "string"
    ? (body as TData)
    : undefined;

/**
 * Accepts the body of a call whose whole answer is "yes".
 *
 * `signout` and `otp` report nothing but acceptance, so there is no field to
 * require the way the others require `user` — which left them accepting a
 * gateway's `200 {"error":"…"}` as a success. For `otp` that tells a visitor a
 * code is on its way that was never sent, and for `signout` it reports a
 * session ended while the cookie is still live. An `error` string is therefore
 * taken as disqualifying, since neither endpoint has any reason to send one
 * alongside a success.
 *
 * `success` is filled in when the body omits it: the client hands back `{}` for
 * a 204, and a field the caller is told is a `boolean` should not arrive
 * `undefined`. A 2xx is the answer; this only makes the body say so too.
 */
export const readAccepted = <TData extends { success: boolean }>(
  body: unknown,
): TData | undefined => {
  // `success: false` is the endpoint's own "no" and is not a success to be
  // reported as one, however the status read.
  if (
    !isRecord(body) ||
    typeof body.error === "string" ||
    body.success === false
  ) {
    return undefined;
  }

  return {
    ...body,
    success: typeof body.success === "boolean" ? body.success : true,
  } as TData;
};

/**
 * Accepts a signup body, which answers with the account and whether its address
 * still has to be confirmed.
 */
export const readSignUp = <TData>(body: unknown): TData | undefined =>
  isRecord(body) &&
  isRecord(body.user) &&
  typeof body.user.id === "string" &&
  typeof body.confirmEmail === "boolean"
    ? (body as TData)
    : undefined;

/**
 * Whether a client's base path can produce a URL in this environment.
 *
 * A relative base — the same-origin default — only resolves against a document,
 * so on a server it cannot build a URL at all and the request fails before it
 * is sent. That is a configuration mistake rather than a transport failure, and
 * it is knowable up front, so it is checked rather than inferred from the
 * resulting exception.
 */
const canResolveBasePath = (client: Client): boolean => {
  const { baseUrl } = client.getConfig();

  // A scheme, or the protocol-relative `//host` a browser completes with its
  // own. Checked for rather than just "does not start with /", which counted a
  // schemeless `app.venuecms.com` as absolute — and that is a configuration
  // mistake of exactly the kind this reports, not a URL.
  if (baseUrl !== undefined && /^([a-z][a-z0-9+.-]*:)?\/\//i.test(baseUrl)) {
    return true;
  }

  return typeof globalThis.location !== "undefined";
};

/**
 * Runs one generated operation and maps its answer onto an {@link AuthResult}.
 *
 * `classify` turns a status and the parsed failure body into this endpoint's
 * reason, and `readData` decides whether a success body actually came from the
 * API. Everything else — the message, the rate-limit interval, and the
 * rejection that means no response arrived — is the same for all six endpoints
 * and lives here.
 */
export const performAuthRequest = async <
  TData,
  TReason extends AuthFailureReason,
>(
  client: Client,
  send: () => Promise<SentRequest<TData>>,
  classify: (status: number, body: unknown) => TReason,
  readData: (body: unknown) => TData | undefined = asObject<TData>,
): Promise<AuthResult<TData, TReason | CommonAuthFailureReason>> => {
  if (!canResolveBasePath(client)) {
    // `error` stays null: it is documented as the API's own message, and this
    // request never reached it. What went wrong is the `reason`, which is for
    // the developer who configured the call and not for a visitor to be shown.
    return { ok: false, reason: "misconfigured", status: 0, error: null };
  }

  let sent: SentRequest<TData>;

  try {
    sent = await send();
  } catch {
    // Nothing readable came back. The caller has to be able to say "we could
    // not reach the API" rather than "the API refused you", so this is a
    // result and not a rethrow — a thrown network failure would be
    // indistinguishable from a refusal at the call site.
    return { ok: false, reason: "network", status: 0, error: null };
  }

  const { response } = sent;

  if (response.ok) {
    // A 2xx is not on its own enough to report success. The client parses by
    // content type, so a proxy or rewrite that falls through to an HTML error
    // page served as `text/html` arrives here as a 200 whose body is a string
    // — and handing that back as `ok` makes `getSession` report a signed-in
    // visitor who does not exist. Every one of these endpoints answers with a
    // JSON object, so a body that is not one did not come from the API.
    const data = readData(sent.data);

    if (data === undefined) {
      return {
        ok: false,
        reason: "unexpected",
        status: response.status,
        error: null,
      };
    }

    // A success with an empty body is still a success: the client hands back
    // `{}` for a 204 and only the status says whether the call worked.
    return { ok: true, status: response.status, data, response };
  }

  const reason = classify(response.status, sent.error);
  const retryAfter =
    reason === "rate_limited"
      ? readRetryAfter(sent.error, response)
      : undefined;

  return {
    ok: false,
    reason,
    status: response.status,
    error: readErrorMessage(sent.error),
    ...(retryAfter === undefined ? {} : { retryAfter }),
  };
};

/**
 * The status-to-reason mapping shared by every endpoint.
 *
 * An endpoint's own classifier handles the statuses that mean something
 * particular to it — a 401 is bad credentials on `signin` and no session on
 * `me` — and defers here for the rest.
 */
export const classifyCommon = (status: number): CommonAuthFailureReason => {
  // Any 5xx is the API failing to answer rather than refusing, so it is
  // retryable. Only `me` documents a 503, but a 502 or 504 from a gateway in
  // front of any of them means the same thing, and reporting those as
  // `unexpected` told the caller not to bother trying again.
  if (status >= 500) {
    return "unavailable";
  }

  switch (status) {
    case 400:
      return "rejected";
    case 404:
      return "no_such_site";
    case 429:
      return "rate_limited";
    default:
      return "unexpected";
  }
};

/**
 * How a `me` refusal is read. Exported for the endpoint to use and for tests
 * to pin the body-over-status preference.
 */
export const classifySessionFailure = (
  status: number,
  body: unknown,
): "no_session" | "not_on_site" | "unavailable" | CommonAuthFailureReason => {
  switch (status) {
    case 401:
    case 403: {
      const reason = readRefusalReason(body);

      if (reason) {
        return reason;
      }

      // The endpoint always sends `reason`, so a refusal without one did not
      // come from it — a WAF, a geo-block or a proxy answering for it. The two
      // statuses are defaulted differently because of what each conclusion
      // costs if it is wrong. `no_session` means "offer the login form", which
      // at worst is offered to somebody who cannot use it; `not_on_site` means
      // "do not offer it again", which would leave a merely signed-out visitor
      // with no way back in. So an unexplained 403 is reported as what it is
      // rather than guessed at.
      return status === 401 ? "no_session" : "unexpected";
    }
    case 503:
      return "unavailable";
    default:
      return classifyCommon(status);
  }
};

/** Options shared by every auth call. */
export type AuthRequestOptions = {
  /**
   * Prefixed to every auth URL. Defaults to `""` — the current origin.
   *
   * Same-origin is the default because that is what makes login work: the API
   * signs a visitor in by setting a session cookie, and a cookie set by
   * `app.venuecms.com` is not one a site on its own domain can read back. A
   * template serves these paths from its own origin — Next's `rewrites`, say —
   * so the cookie lands in the site's own scope.
   */
  basePath?: string;
  /**
   * Extra headers for the request.
   *
   * The reason this exists is server-side reads. In a browser the session
   * cookie rides along on its own, but on a server there is no cookie jar: a
   * Server Component that wants to know who is signed in has to pass an
   * absolute `basePath` and forward the visitor's own `Cookie` header, since
   * the session belongs to their request and not to the server.
   *
   * @example
   * ```typescript
   * // In a Next Server Component.
   * const session = await getSession({
   *   siteKey,
   *   basePath: "https://app.venuecms.com",
   *   headers: { Cookie: (await cookies()).toString() },
   * });
   * ```
   */
  headers?: Record<string, string>;
  /** Replaces the `fetch` used for the call. Mainly for tests. */
  fetch?: typeof globalThis.fetch;
  /** The client to send on, when one is already built. */
  client?: Client;
};
