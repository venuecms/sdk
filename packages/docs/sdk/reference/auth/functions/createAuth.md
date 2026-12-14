[**@venuecms/sdk**](../Index.md)

***

# Function: createAuth()

```ts
function createAuth(defaults): object
```

Defined in: [index.ts:372](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L372)

Binds `siteKey` and the transport once, so call sites pass only their own
arguments.

The site a template serves does not change between calls, and threading it
through every one of them is how each template ends up with its own slightly
different copy of this.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `defaults` | [`SiteAuthOptions`](../type-aliases/SiteAuthOptions.md) |

## Returns

`object`

| Name | Type | Defined in |
| ------ | ------ | ------ |
| <a id="getsession"></a> `getSession` | (`params`) => `Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\<`PublicSession`, \| `"no_session"` \| `"not_on_site"` \| [`CommonAuthFailureReason`](../type-aliases/CommonAuthFailureReason.md)\>\> | [index.ts:397](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L397) |
| <a id="requestotp"></a> `requestOtp` | (`params`) => `Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\<`PublicRequestOtpResponse`, [`CommonAuthFailureReason`](../type-aliases/CommonAuthFailureReason.md)\>\> | [index.ts:393](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L393) |
| <a id="signin"></a> `signIn` | (`params`) => `Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\<`PublicSignInResponse`, \| `"invalid_credentials"` \| [`CommonAuthFailureReason`](../type-aliases/CommonAuthFailureReason.md)\>\> | [index.ts:390](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L390) |
| <a id="signout"></a> `signOut` | (`params`) => `Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\<`PublicSignOutResponse`, [`CommonAuthFailureReason`](../type-aliases/CommonAuthFailureReason.md)\>\> | [index.ts:392](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L392) |
| <a id="signup"></a> `signUp` | (`params`) => `Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\<`PublicSignUpResponse`, \| `"signups_disabled"` \| [`CommonAuthFailureReason`](../type-aliases/CommonAuthFailureReason.md)\>\> | [index.ts:391](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L391) |
| <a id="verifyotp"></a> `verifyOtp` | (`params`) => `Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\<`PublicVerifyOtpResponse`, \| `"invalid_code"` \| [`CommonAuthFailureReason`](../type-aliases/CommonAuthFailureReason.md)\>\> | [index.ts:395](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L395) |

## Example

```typescript
import { createAuth } from "@venuecms/sdk/auth";

const auth = createAuth({ siteKey });
const result = await auth.requestOtp({ email });

if (!result.ok && result.reason === "rate_limited") {
  // result.retryAfter
}
```
