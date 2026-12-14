[**@venuecms/sdk**](../Index.md)

***

# Function: getSession()

```ts
function getSession(options): Promise<AuthResult<PublicSession, 
  | "no_session"
  | "not_on_site"
| CommonAuthFailureReason>>
```

Defined in: [index.ts:325](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/index.ts#L325)

Reads the signed-in visitor's account on this site.

The four outcomes are deliberately not collapsed into "an account or not",
because they are not interchangeable:

- `ok` — signed in, with the account's name and roles on this site. `name`
  can be null, so callers label a nameless account rather than reading it as
  no account; having a record at all is what makes a visitor signed in.
- `no_session` — nobody is signed in. The only one of these that means
  "offer the login form".
- `not_on_site` — somebody *is* signed in, with an account this site has no
  record of. Offering them the login form again is a loop: the credentials
  work, and the session still will not be honoured here.
- `unavailable` / `network` — the question was not answered. Treating either
  as "nobody is signed in" shows a visitor who just signed in successfully a
  browser that refused their cookie.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `options` | [`SiteAuthOptions`](../type-aliases/SiteAuthOptions.md) |

## Returns

`Promise`\<[`AuthResult`](../type-aliases/AuthResult.md)\<`PublicSession`, 
  \| `"no_session"`
  \| `"not_on_site"`
  \| [`CommonAuthFailureReason`](../type-aliases/CommonAuthFailureReason.md)\>\>
