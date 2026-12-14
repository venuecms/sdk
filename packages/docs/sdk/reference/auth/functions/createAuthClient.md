[**@venuecms/sdk**](../Index.md)

***

# Function: createAuthClient()

```ts
function createAuthClient(__namedParameters): Client
```

Defined in: [index.ts:78](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L78)

Builds the client these calls send on.

`createConfig()` already defaults `baseUrl` to `""`, so an unconfigured
client resolves `/api/v2/...` against the current origin. What matters is
what is *not* set: no `Authorization` header and no `next.revalidate`, both
of which the shared client in `main.ts` sets globally and neither of which
belongs on a request whose answer depends on a cookie.

`credentials: "include"` so that a `basePath` pointed at another origin still
carries the session cookie; on the same origin it is what the browser does
anyway. `cache: "no-store"` applies to all six rather than only the session
read — none of these answers is the same for two visitors, so none of them
should ever come from a cache.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | `Pick`\<[`AuthRequestOptions`](../type-aliases/AuthRequestOptions.md), `"fetch"` \| `"basePath"`\> |

## Returns

`Client`
