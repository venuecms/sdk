**@venuecms/sdk**

***

# @venuecms/sdk

Public auth — signing a site's visitors in, and reading who is signed in.

A separate entry point from the rest of the SDK, and necessarily so. The
client `main.ts` configures is built for cached server reads: it points at
`app.venuecms.com`, sends `Authorization: Bearer ${VENUE_API_KEY}`, and wraps
every request in `next: { revalidate: 60 }`. Each of those is wrong here.

- The base URL has to be the site's own origin, not ours. Signing in means
  setting a session cookie, and a cookie set by `app.venuecms.com` is not one
  a site on its own domain can read back.
- The API key is a server-side secret. It is `undefined` in a browser bundle,
  and shipping one that resolved would hand every visitor the site's key.
- A cached `me` reports the previous visitor, including after they sign out.

So importing this module does not pull in `main.ts`, and these calls do not
use the client it configures. They build their own: same-origin by default,
no `Authorization` header, and `no-store` throughout.

## Auth

| Function | Description |
| ------ | ------ |
| [createAuth](functions/createAuth.md) | Binds `siteKey` and the transport once, so call sites pass only their own arguments. |
| [getSession](functions/getSession.md) | Reads the signed-in visitor's account on this site. |
| [requestOtp](functions/requestOtp.md) | Asks for a one-time code to be emailed. |
| [signIn](functions/signIn.md) | Signs in with an email address and password. |
| [signOut](functions/signOut.md) | Clears the visitor's session. |
| [signUp](functions/signUp.md) | Creates an account on this site. |
| [verifyOtp](functions/verifyOtp.md) | Trades an emailed code for a session. |

## Other

| Name | Description |
| ------ | ------ |
| [AuthFailure](type-aliases/AuthFailure.md) | A call that did not succeed. |
| [AuthFailureReason](type-aliases/AuthFailureReason.md) | Why an auth call did not succeed. |
| [AuthRequestOptions](type-aliases/AuthRequestOptions.md) | Options shared by every auth call. |
| [AuthResult](type-aliases/AuthResult.md) | The result of an auth call. `TReason` is narrowed per endpoint to the failures that endpoint can actually produce, so a `switch` over `reason` is exhaustive without arms for refusals that cannot happen. |
| [AuthSuccess](type-aliases/AuthSuccess.md) | A call that succeeded, carrying the endpoint's body. |
| [CommonAuthFailureReason](type-aliases/CommonAuthFailureReason.md) | The reasons any endpoint can produce, whether or not it documents them. |
| [SiteAuthOptions](type-aliases/SiteAuthOptions.md) | Which site the call is against, plus how to reach it. |
| [createAuthClient](functions/createAuthClient.md) | Builds the client these calls send on. |
