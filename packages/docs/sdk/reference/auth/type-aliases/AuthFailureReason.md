[**@venuecms/sdk**](../Index.md)

***

# Type Alias: AuthFailureReason

```ts
type AuthFailureReason = 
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
```

Defined in: [result.ts:48](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L48)

Why an auth call did not succeed.

These are derived from the response status rather than reported by the API,
which sends only a message. The generated error types are no help: the spec
declares a different body per status, and the generator unions them with the
schema-less ones into `unknown`, so narrowing has to happen here.

- `invalid_credentials` — the email/password pair was refused.
- `invalid_code` — the emailed code is wrong, expired, or was never asked for.
- `no_session` — the request carried no session this site can read.
- `not_on_site` — there is a session, but its account has no record on this
  site. VenueCMS accounts span every site it hosts, so this is an ordinary
  outcome of signing in with an account belonging to a different one, not a
  fault. The visitor holds a live session that this site will not honour.
- `signups_disabled` — this site has not opted into public signups.
- `rejected` — the API would not take the request: a failed captcha, an
  address it will not accept.
- `rate_limited` — too many attempts; `retryAfter` carries the wait when the
  API named one.
- `no_such_site` — no site answers to this `siteKey`.
- `misconfigured` — the call cannot be made as configured, and retrying will
  not change that. The one case is the default same-origin `basePath` used
  where there is no origin to resolve it against — a server, where a relative
  URL has nothing to be relative to. Separate from `network` because that one
  invites a retry.
- `unavailable` — the API could not complete the read and says to retry.
- `network` — no readable response at all: a dropped connection, a blocked
  request, or a body that was not the JSON the endpoint promises. Distinct
  from every reason above, all of which mean the API answered.
- `unexpected` — a status this endpoint does not document.
