/**
 * Public auth — signing a site's visitors in, and reading who is signed in.
 *
 * A separate entry point from the rest of the SDK, and necessarily so. The
 * client `main.ts` configures is built for cached server reads: it points at
 * `app.venuecms.com`, sends `Authorization: Bearer ${VENUE_API_KEY}`, and wraps
 * every request in `next: { revalidate: 60 }`. Each of those is wrong here.
 *
 * - The base URL has to be the site's own origin, not ours. Signing in means
 *   setting a session cookie, and a cookie set by `app.venuecms.com` is not one
 *   a site on its own domain can read back.
 * - The API key is a server-side secret. It is `undefined` in a browser bundle,
 *   and shipping one that resolved would hand every visitor the site's key.
 * - A cached `me` reports the previous visitor, including after they sign out.
 *
 * So importing this module does not pull in `main.ts`, and these calls do not
 * use the client it configures. They build their own: same-origin by default,
 * no `Authorization` header, and `no-store` throughout.
 *
 * @module
 */
import { createClient, createConfig, type Client } from "@hey-api/client-fetch";

import {
  publicGetSession,
  publicRequestOtp,
  publicSignIn,
  publicSignOut,
  publicSignUp,
  publicVerifyOtp,
} from "../client/sdk.gen";
import type {
  PublicGetSessionResponse,
  PublicRequestOtpResponse,
  PublicSignInResponse,
  PublicSignOutResponse,
  PublicSignUpResponse,
  PublicVerifyOtpResponse,
} from "../client/types.gen";
import {
  classifyCommon,
  classifySessionFailure,
  readErrorMessage,
  performAuthRequest,
  readAccepted,
  readCredentialed,
  readSession,
  readSignUp,
  type AuthRequestOptions,
  type AuthResult,
  type CommonAuthFailureReason,
} from "./result";

export type {
  AuthFailure,
  AuthFailureReason,
  AuthRequestOptions,
  AuthResult,
  AuthSuccess,
  CommonAuthFailureReason,
} from "./result";

/**
 * Builds the client these calls send on.
 *
 * `createConfig()` already defaults `baseUrl` to `""`, so an unconfigured
 * client resolves `/api/v2/...` against the current origin. What matters is
 * what is *not* set: no `Authorization` header and no `next.revalidate`, both
 * of which the shared client in `main.ts` sets globally and neither of which
 * belongs on a request whose answer depends on a cookie.
 *
 * `credentials: "include"` so that a `basePath` pointed at another origin still
 * carries the session cookie; on the same origin it is what the browser does
 * anyway. `cache: "no-store"` applies to all six rather than only the session
 * read — none of these answers is the same for two visitors, so none of them
 * should ever come from a cache.
 */
export const createAuthClient = ({
  basePath = "",
  fetch: fetchImpl,
}: Pick<AuthRequestOptions, "basePath" | "fetch"> = {}): Client =>
  createClient(
    createConfig({
      baseUrl: basePath,
      cache: "no-store",
      credentials: "include",
      ...(fetchImpl ? { fetch: fetchImpl } : {}),
    }),
  );

/** Which site the call is against, plus how to reach it. */
export type SiteAuthOptions = AuthRequestOptions & {
  /** The site the visitor is signing in to. */
  siteKey: string;
};

const clientFor = ({ client, basePath, fetch: fetchImpl }: SiteAuthOptions) =>
  client ?? createAuthClient({ basePath, fetch: fetchImpl });

/**
 * The parts of a call that go on the request rather than on the client.
 *
 * `headers` belongs here and not in {@link createAuthClient} because a supplied
 * `client` would otherwise swallow it: a per-request `Cookie` is exactly what a
 * server-side read needs, and a binding from {@link createAuth} shares one
 * client across calls. Put on the request, it composes with either.
 */
const requestFor = ({ siteKey, headers }: SiteAuthOptions) => ({
  path: { siteKey },
  ...(headers ? { headers } : {}),
});

/**
 * Signs in with an email address and password.
 *
 * On success the API has set the session cookie; nothing in the returned body
 * needs to be stored for the visitor to stay signed in.
 *
 * @category Auth
 */
export const signIn = ({
  email,
  password,
  captchaToken,
  ...options
}: SiteAuthOptions & {
  email: string;
  password: string;
  captchaToken?: string;
}): Promise<
  AuthResult<
    PublicSignInResponse,
    "invalid_credentials" | CommonAuthFailureReason
  >
> => {
  const client = clientFor(options);

  return performAuthRequest(
    client,
    () =>
      publicSignIn({
        client,
        ...requestFor(options),
        body: { email, password, ...(captchaToken ? { captchaToken } : {}) },
      }),
    (status) =>
      status === 401
        ? ("invalid_credentials" as const)
        : classifyCommon(status),
    readCredentialed<PublicSignInResponse>,
  );
};

/**
 * Creates an account on this site.
 *
 * `confirmEmail` on the response says the address has to be confirmed before
 * the account can be used, so a success here does not always mean signed in.
 * Sites that have not opted into public signups refuse with
 * `signups_disabled`.
 *
 * @category Auth
 */
export const signUp = ({
  email,
  password,
  captchaToken,
  marketingEmailOptIn,
  ...options
}: SiteAuthOptions & {
  email: string;
  password: string;
  captchaToken?: string;
  marketingEmailOptIn?: boolean;
}): Promise<
  AuthResult<
    PublicSignUpResponse,
    "signups_disabled" | CommonAuthFailureReason
  >
> => {
  const client = clientFor(options);

  return performAuthRequest(
    client,
    () =>
      publicSignUp({
        client,
        ...requestFor(options),
        body: {
          email,
          password,
          ...(captchaToken ? { captchaToken } : {}),
          ...(marketingEmailOptIn === undefined ? {} : { marketingEmailOptIn }),
        },
      }),
    (status, body) =>
      // Only when the refusal is the API's own. A 403 from a WAF or a proxy
      // carries no `{ error }` body, and calling that `signups_disabled` tells
      // a site that does accept signups that it does not.
      status === 403 && readErrorMessage(body) !== null
        ? ("signups_disabled" as const)
        : classifyCommon(status),
    readSignUp<PublicSignUpResponse>,
  );
};

/**
 * Clears the visitor's session.
 *
 * @category Auth
 */
export const signOut = (
  options: SiteAuthOptions,
): Promise<AuthResult<PublicSignOutResponse, CommonAuthFailureReason>> => {
  const client = clientFor(options);

  return performAuthRequest(
    client,
    () =>
      publicSignOut({
        client,
        ...requestFor(options),
      }),
    classifyCommon,
    readAccepted<PublicSignOutResponse>,
  );
};

/**
 * Asks for a one-time code to be emailed.
 *
 * A success means the request was accepted, not that a code was sent: the API
 * answers the same whether or not the address has an account, so that asking
 * cannot be used to find out which addresses exist. Callers must not tell the
 * visitor a code is on its way.
 *
 * @category Auth
 */
export const requestOtp = ({
  email,
  captchaToken,
  ...options
}: SiteAuthOptions & {
  email: string;
  captchaToken?: string;
}): Promise<AuthResult<PublicRequestOtpResponse, CommonAuthFailureReason>> => {
  const client = clientFor(options);

  return performAuthRequest(
    client,
    () =>
      publicRequestOtp({
        client,
        ...requestFor(options),
        body: { email, ...(captchaToken ? { captchaToken } : {}) },
      }),
    classifyCommon,
    readAccepted<PublicRequestOtpResponse>,
  );
};

/**
 * Trades an emailed code for a session.
 *
 * The address goes along with the code because a code is only meaningful
 * against the one it was mailed to.
 *
 * @category Auth
 */
export const verifyOtp = ({
  email,
  token,
  captchaToken,
  marketingEmailOptIn,
  ...options
}: SiteAuthOptions & {
  email: string;
  token: string;
  captchaToken?: string;
  marketingEmailOptIn?: boolean;
}): Promise<
  AuthResult<PublicVerifyOtpResponse, "invalid_code" | CommonAuthFailureReason>
> => {
  const client = clientFor(options);

  return performAuthRequest(
    client,
    () =>
      publicVerifyOtp({
        client,
        ...requestFor(options),
        body: {
          email,
          token,
          ...(captchaToken ? { captchaToken } : {}),
          ...(marketingEmailOptIn === undefined ? {} : { marketingEmailOptIn }),
        },
      }),
    (status) =>
      status === 401 ? ("invalid_code" as const) : classifyCommon(status),
    readCredentialed<PublicVerifyOtpResponse>,
  );
};

/**
 * Reads the signed-in visitor's account on this site.
 *
 * The four outcomes are deliberately not collapsed into "an account or not",
 * because they are not interchangeable:
 *
 * - `ok` — signed in, with the account's name and roles on this site. `name`
 *   can be null, so callers label a nameless account rather than reading it as
 *   no account; having a record at all is what makes a visitor signed in.
 * - `no_session` — nobody is signed in. The only one of these that means
 *   "offer the login form".
 * - `not_on_site` — somebody *is* signed in, with an account this site has no
 *   record of. Offering them the login form again is a loop: the credentials
 *   work, and the session still will not be honoured here.
 * - `unavailable` / `network` — the question was not answered. Treating either
 *   as "nobody is signed in" shows a visitor who just signed in successfully a
 *   browser that refused their cookie.
 *
 * @category Auth
 */
export const getSession = (
  options: SiteAuthOptions,
): Promise<
  AuthResult<
    PublicGetSessionResponse,
    "no_session" | "not_on_site" | "unavailable" | CommonAuthFailureReason
  >
> => {
  const client = clientFor(options);

  return performAuthRequest(
    client,
    () =>
      publicGetSession({
        client,
        ...requestFor(options),
      }),
    classifySessionFailure,
    // Read more carefully than the other five: everything downstream of this
    // treats an `ok` as "somebody is signed in", so a 200 that is not a session
    // record has to refuse rather than be handed on as one.
    readSession,
  );
};

/**
 * Binds `siteKey` and the transport once, so call sites pass only their own
 * arguments.
 *
 * The site a template serves does not change between calls, and threading it
 * through every one of them is how each template ends up with its own slightly
 * different copy of this.
 *
 * @example
 * ```typescript
 * import { createAuth } from "@venuecms/sdk/auth";
 *
 * const auth = createAuth({ siteKey });
 * const result = await auth.requestOtp({ email });
 *
 * if (!result.ok && result.reason === "rate_limited") {
 *   // result.retryAfter
 * }
 * ```
 *
 * @category Auth
 */
export const createAuth = (defaults: SiteAuthOptions) => {
  // One client for the lifetime of the binding rather than one per call, and
  // shared by every method on it.
  const client = clientFor(defaults);
  const bound = { ...defaults, client };

  // Spreading `params` over `bound` would replace the bound headers rather than
  // add to them, so a binding carrying an `Accept-Language` would lose it the
  // moment a call passed a `Cookie`. Per-call wins on a collision.
  const withCall = <TParams extends PerCallOptions>(params: TParams) => ({
    ...bound,
    ...params,
    ...(defaults.headers || params.headers
      ? { headers: { ...defaults.headers, ...params.headers } }
      : {}),
  });

  return {
    signIn: (params: BoundParams<typeof signIn>) => signIn(withCall(params)),
    signUp: (params: BoundParams<typeof signUp>) => signUp(withCall(params)),
    signOut: (params: PerCallOptions = {}) => signOut(withCall(params)),
    requestOtp: (params: BoundParams<typeof requestOtp>) =>
      requestOtp(withCall(params)),
    verifyOtp: (params: BoundParams<typeof verifyOtp>) =>
      verifyOtp(withCall(params)),
    getSession: (params: PerCallOptions = {}) => getSession(withCall(params)),
  };
};

/**
 * What a bound method still accepts on top of its own arguments.
 *
 * Only `headers`: the site and the transport are what the binding fixed, but a
 * `Cookie` belongs to one visitor's request and so cannot be bound along with
 * them.
 */
type PerCallOptions = Pick<AuthRequestOptions, "headers">;

/** A bound method's arguments: the endpoint's own, minus what was bound. */
type BoundParams<TCall extends (options: never) => unknown> = Omit<
  Parameters<TCall>[0],
  keyof SiteAuthOptions
> &
  PerCallOptions;
