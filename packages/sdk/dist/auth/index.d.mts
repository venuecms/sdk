import { P as PublicSignInResponse, a as PublicSignUpResponse, b as PublicSignOutResponse, c as PublicRequestOtpResponse, d as PublicVerifyOtpResponse, e as PublicSession, f as PublicGetSessionResponse } from '../types.gen-BCD-sYN_.mjs';
import { Client } from '@hey-api/client-fetch';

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
type AuthFailureReason = "invalid_credentials" | "invalid_code" | "no_session" | "not_on_site" | "signups_disabled" | "rejected" | "rate_limited" | "no_such_site" | "unavailable" | "misconfigured" | "network" | "unexpected";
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
type AuthFailure<TReason extends AuthFailureReason = AuthFailureReason> = {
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
type AuthSuccess<TData> = {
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
type AuthResult<TData, TReason extends AuthFailureReason = AuthFailureReason> = AuthSuccess<TData> | AuthFailure<TReason>;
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
type CommonAuthFailureReason = "rejected" | "rate_limited" | "no_such_site" | "unavailable" | "misconfigured" | "network" | "unexpected";
/** Options shared by every auth call. */
type AuthRequestOptions = {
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
declare const createAuthClient: ({ basePath, fetch: fetchImpl, }?: Pick<AuthRequestOptions, "basePath" | "fetch">) => Client;
/** Which site the call is against, plus how to reach it. */
type SiteAuthOptions = AuthRequestOptions & {
    /** The site the visitor is signing in to. */
    siteKey: string;
};
/**
 * Signs in with an email address and password.
 *
 * On success the API has set the session cookie; nothing in the returned body
 * needs to be stored for the visitor to stay signed in.
 *
 * @category Auth
 */
declare const signIn: ({ email, password, captchaToken, ...options }: SiteAuthOptions & {
    email: string;
    password: string;
    captchaToken?: string;
}) => Promise<AuthResult<PublicSignInResponse, "invalid_credentials" | CommonAuthFailureReason>>;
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
declare const signUp: ({ email, password, captchaToken, marketingEmailOptIn, ...options }: SiteAuthOptions & {
    email: string;
    password: string;
    captchaToken?: string;
    marketingEmailOptIn?: boolean;
}) => Promise<AuthResult<PublicSignUpResponse, "signups_disabled" | CommonAuthFailureReason>>;
/**
 * Clears the visitor's session.
 *
 * @category Auth
 */
declare const signOut: (options: SiteAuthOptions) => Promise<AuthResult<PublicSignOutResponse, CommonAuthFailureReason>>;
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
declare const requestOtp: ({ email, captchaToken, ...options }: SiteAuthOptions & {
    email: string;
    captchaToken?: string;
}) => Promise<AuthResult<PublicRequestOtpResponse, CommonAuthFailureReason>>;
/**
 * Trades an emailed code for a session.
 *
 * The address goes along with the code because a code is only meaningful
 * against the one it was mailed to.
 *
 * @category Auth
 */
declare const verifyOtp: ({ email, token, captchaToken, marketingEmailOptIn, ...options }: SiteAuthOptions & {
    email: string;
    token: string;
    captchaToken?: string;
    marketingEmailOptIn?: boolean;
}) => Promise<AuthResult<PublicVerifyOtpResponse, "invalid_code" | CommonAuthFailureReason>>;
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
declare const getSession: (options: SiteAuthOptions) => Promise<AuthResult<PublicGetSessionResponse, "no_session" | "not_on_site" | "unavailable" | CommonAuthFailureReason>>;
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
declare const createAuth: (defaults: SiteAuthOptions) => {
    signIn: (params: BoundParams<typeof signIn>) => Promise<AuthResult<PublicSignInResponse, CommonAuthFailureReason | "invalid_credentials">>;
    signUp: (params: BoundParams<typeof signUp>) => Promise<AuthResult<PublicSignUpResponse, CommonAuthFailureReason | "signups_disabled">>;
    signOut: (params?: PerCallOptions) => Promise<AuthResult<PublicSignOutResponse, CommonAuthFailureReason>>;
    requestOtp: (params: BoundParams<typeof requestOtp>) => Promise<AuthResult<PublicRequestOtpResponse, CommonAuthFailureReason>>;
    verifyOtp: (params: BoundParams<typeof verifyOtp>) => Promise<AuthResult<PublicVerifyOtpResponse, CommonAuthFailureReason | "invalid_code">>;
    getSession: (params?: PerCallOptions) => Promise<AuthResult<PublicSession, CommonAuthFailureReason | "no_session" | "not_on_site">>;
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
type BoundParams<TCall extends (options: never) => unknown> = Omit<Parameters<TCall>[0], keyof SiteAuthOptions> & PerCallOptions;

export { type AuthFailure, type AuthFailureReason, type AuthRequestOptions, type AuthResult, type AuthSuccess, type CommonAuthFailureReason, type SiteAuthOptions, createAuth, createAuthClient, getSession, requestOtp, signIn, signOut, signUp, verifyOtp };
