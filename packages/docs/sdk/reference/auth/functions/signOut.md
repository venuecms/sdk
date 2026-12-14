[**@venuecms/sdk**](../Index.md)

***

# Function: signOut()

```ts
function signOut(options): Promise<AuthResult<PublicSignOutResponse, CommonAuthFailureReason>>
```

Defined in: [index.ts:212](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L212)

Clears the visitor's session.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `options` | [`SiteAuthOptions`](../type-aliases/SiteAuthOptions.md) |

## Returns

`Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\<`PublicSignOutResponse`, [`CommonAuthFailureReason`](../type-aliases/CommonAuthFailureReason.md)\>\>
