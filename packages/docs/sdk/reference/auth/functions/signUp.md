[**@venuecms/sdk**](../Index.md)

***

# Function: signUp()

```ts
function signUp(__namedParameters): Promise<AuthResult<PublicSignUpResponse, 
  | "signups_disabled"
| CommonAuthFailureReason>>
```

Defined in: [index.ts:164](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L164)

Creates an account on this site.

`confirmEmail` on the response says the address has to be confirmed before
the account can be used, so a success here does not always mean signed in.
Sites that have not opted into public signups refuse with
`signups_disabled`.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`AuthRequestOptions`](../type-aliases/AuthRequestOptions.md) & `object` & `object` |

## Returns

`Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\<`PublicSignUpResponse`, 
  \| `"signups_disabled"`
  \| [`CommonAuthFailureReason`](../type-aliases/CommonAuthFailureReason.md)\>\>
