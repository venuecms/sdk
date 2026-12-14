[**@venuecms/sdk**](../Index.md)

***

# Type Alias: AuthRequestOptions

```ts
type AuthRequestOptions = object;
```

Defined in: [result.ts:515](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L515)

Options shared by every auth call.

## Type declaration

| Name | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="basepath"></a> `basePath`? | `string` | Prefixed to every auth URL. Defaults to `""` — the current origin. Same-origin is the default because that is what makes login work: the API signs a visitor in by setting a session cookie, and a cookie set by `app.venuecms.com` is not one a site on its own domain can read back. A template serves these paths from its own origin — Next's `rewrites`, say — so the cookie lands in the site's own scope. | [result.ts:525](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L525) |
| <a id="client"></a> `client`? | `Client` | The client to send on, when one is already built. | [result.ts:549](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L549) |
| <a id="fetch"></a> `fetch`? | *typeof* `globalThis.fetch` | Replaces the `fetch` used for the call. Mainly for tests. | [result.ts:547](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L547) |
| <a id="headers"></a> `headers`? | `Record`\<`string`, `string`\> | Extra headers for the request. The reason this exists is server-side reads. In a browser the session cookie rides along on its own, but on a server there is no cookie jar: a Server Component that wants to know who is signed in has to pass an absolute `basePath` and forward the visitor's own `Cookie` header, since the session belongs to their request and not to the server. **Example** `// In a Next Server Component. const session = await getSession({ siteKey, basePath: "https://app.venuecms.com", headers: { Cookie: (await cookies()).toString() }, });` | [result.ts:545](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L545) |
