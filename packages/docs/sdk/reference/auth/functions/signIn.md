[**@venuecms/sdk**](../Index.md)

***

# Function: signIn()

```ts
function signIn(__namedParameters): Promise<AuthResult<PublicSignInResponse, 
  | "invalid_credentials"
| CommonAuthFailureReason>>
```

Defined in: [index.ts:121](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L121)

Signs in with an email address and password.

On success the API has set the session cookie; nothing in the returned body
needs to be stored for the visitor to stay signed in.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`AuthRequestOptions`](../type-aliases/AuthRequestOptions.md) & `object` & `object` |

## Returns

`Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\<`PublicSignInResponse`, 
  \| `"invalid_credentials"`
  \| [`CommonAuthFailureReason`](../type-aliases/CommonAuthFailureReason.md)\>\>
