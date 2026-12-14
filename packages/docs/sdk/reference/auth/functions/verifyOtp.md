[**@venuecms/sdk**](../Index.md)

***

# Function: verifyOtp()

```ts
function verifyOtp(__namedParameters): Promise<AuthResult<PublicVerifyOtpResponse, 
  | "invalid_code"
| CommonAuthFailureReason>>
```

Defined in: [index.ts:270](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L270)

Trades an emailed code for a session.

The address goes along with the code because a code is only meaningful
against the one it was mailed to.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`AuthRequestOptions`](../type-aliases/AuthRequestOptions.md) & `object` & `object` |

## Returns

`Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\<`PublicVerifyOtpResponse`, 
  \| `"invalid_code"`
  \| [`CommonAuthFailureReason`](../type-aliases/CommonAuthFailureReason.md)\>\>
