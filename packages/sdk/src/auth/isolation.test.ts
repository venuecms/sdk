/**
 * The auth entry point must not inherit what `main.ts` does to the shared
 * client.
 *
 * This is the reason the auth surface is a separate module rather than three
 * more exports on the barrel. Loading `main.ts` reconfigures the one generated
 * client with a cross-origin base URL, an `Authorization: Bearer
 * ${VENUE_API_KEY}` header and a fetch that stamps `next: { revalidate: 60 }`
 * onto every request. A login that picked those up would set the session cookie
 * on the wrong origin, ship the site's API key to the browser, and read a
 * cached `me` belonging to the previous visitor.
 *
 * Kept in its own file because it turns on module load order: `main.ts` has to
 * have already run, and vitest gives each file its own module registry.
 */
import { beforeAll, describe, expect, it } from "vitest";

import { client as sharedClient } from "../client/sdk.gen";

const BASE = "https://site.test";
const API_KEY = "secret-server-only-key";

beforeAll(async () => {
  process.env.VENUE_API_KEY = API_KEY;
  process.env.VENUE_SITE_KEY = "configured-site";

  // The import *is* the setup: `main.ts` calls `client.setConfig` at module
  // scope, so simply loading the rest of the SDK is enough to reconfigure the
  // shared client.
  await import("../main");
});

describe("auth isolation from the cached server client", () => {
  it("leaves main.ts's configuration on the shared client", () => {
    // Guards the two tests below. They assert that auth requests carry none of
    // main.ts's configuration, which would also be true if main.ts had simply
    // stopped applying it — in which case they would pass while proving
    // nothing. This pins that there is something to be isolated from.
    const { baseUrl, headers } = sharedClient.getConfig();

    expect(baseUrl).toBe("https://app.venuecms.com");

    if (!(headers instanceof Headers)) {
      throw new Error("expected the client to normalise its headers");
    }

    expect(headers.get("Authorization")).toBe(`Bearer ${API_KEY}`);
  });

  it("sends no Authorization header and stays on the configured origin", async () => {
    const { getSession } = await import("./index");

    const requests: Request[] = [];
    const result = await getSession({
      siteKey: "site",
      basePath: BASE,
      fetch: async (input) => {
        requests.push(input as Request);

        return new Response(JSON.stringify({ name: "Ada", roles: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
    });

    expect(result.ok).toBe(true);

    // That the stub ran at all is half the assertion: the shared client's fetch
    // is main.ts's revalidating wrapper, so a call that had gone through it
    // would never have reached this one.
    expect(requests).toHaveLength(1);

    const [request] = requests;

    expect(request?.headers.get("Authorization")).toBeNull();
    expect(request?.url).toBe(`${BASE}/api/v2/site/public/auth/me`);
  });

  it("does not let the shared client's API key reach a request", async () => {
    const { requestOtp } = await import("./index");

    const requests: Request[] = [];
    await requestOtp({
      siteKey: "site",
      basePath: BASE,
      email: "ada@example.com",
      fetch: async (input) => {
        requests.push(input as Request);

        return new Response(JSON.stringify({ success: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
    });

    const carryingTheKey: string[] = [];

    requests[0]?.headers.forEach((value, name) => {
      if (value.includes(API_KEY)) {
        carryingTheKey.push(name);
      }
    });

    expect(carryingTheKey).toStrictEqual([]);
    // The request has to have happened for the absence above to mean anything.
    expect(requests).toHaveLength(1);
  });
});
