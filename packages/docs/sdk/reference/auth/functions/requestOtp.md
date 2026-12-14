[**@venuecms/sdk**](../Index.md)

***

# Function: requestOtp()

```ts
function requestOtp(__namedParameters): Promise<AuthResult<PublicRequestOtpResponse, CommonAuthFailureReason>>
```

Defined in: [index.ts:239](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L239)

Asks for a one-time code to be emailed.

A success means the request was accepted, not that a code was sent: the API
answers the same whether or not the address has an account, so that asking
cannot be used to find out which addresses exist. Callers must not tell the
visitor a code is on its way.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`AuthRequestOptions`](../type-aliases/AuthRequestOptions.md) & `object` & `object` |

## Returns

`Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\<`PublicRequestOtpResponse`, [`CommonAuthFailureReason`](../type-aliases/CommonAuthFailureReason.md)\>\>
