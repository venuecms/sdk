[**@venuecms/sdk**](../Index.md)

***

# Type Alias: AuthSuccess\<TData\>

```ts
type AuthSuccess<TData> = object;
```

Defined in: [result.ts:85](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L85)

A call that succeeded, carrying the endpoint's body.

## Type Parameters

| Type Parameter |
| ------ |
| `TData` |

## Type declaration

| Name | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="data"></a> `data` | `TData` | - | [result.ts:88](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L88) |
| <a id="ok"></a> `ok` | `true` | - | [result.ts:86](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L86) |
| <a id="response"></a> `response` | `Response` | The API's own response. Here for its `Set-Cookie`. In a browser the session cookie is applied by the time this resolves and nothing needs to touch it, but a server calling `signIn`, `verifyOtp` or `signOut` on a visitor's behalf has to copy that header onto its own response or the visitor stays exactly as signed in as they were — and in the sign-out case keeps a session they asked to end. **Example** `const result = await signIn({ siteKey, email, password, basePath }); if (result.ok) { for (const cookie of result.response.headers.getSetCookie()) { response.headers.append("Set-Cookie", cookie); } }` | [result.ts:109](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L109) |
| <a id="status"></a> `status` | `number` | - | [result.ts:87](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L87) |
