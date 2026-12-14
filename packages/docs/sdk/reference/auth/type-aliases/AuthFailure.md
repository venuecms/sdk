[**@venuecms/sdk**](../Index.md)

***

# Type Alias: AuthFailure\<TReason\>

```ts
type AuthFailure<TReason> = object;
```

Defined in: [result.ts:72](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L72)

A call that did not succeed.

`error` is the API's own message, and `null` when it sent none — an empty
body, a non-JSON one, or a dropped connection. Callers show their own
translated message in that case rather than one written in English here.

`status` is the HTTP status, or `0` for `network`, where there was no
response to take one from.

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `TReason` *extends* [`AuthFailureReason`](AuthFailureReason.md) | [`AuthFailureReason`](AuthFailureReason.md) |

## Type declaration

| Name | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="error"></a> `error` | `string` \| `null` | - | [result.ts:77](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L77) |
| <a id="ok"></a> `ok` | `false` | - | [result.ts:74](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L74) |
| <a id="reason"></a> `reason` | `TReason` | - | [result.ts:75](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L75) |
| <a id="retryafter"></a> `retryAfter`? | `number` | Seconds to wait, when `reason` is `rate_limited` and the API named one. | [result.ts:79](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L79) |
| <a id="status"></a> `status` | `number` | - | [result.ts:76](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L76) |
