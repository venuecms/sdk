[**@venuecms/sdk-next**](../Index.md)

***

# Function: getNews()

```ts
function getNews(params): Promise<{
  data: undefined | GetNewsResponse;
  error: unknown;
}>
```

Defined in: [packages/sdk-next/src/lib/api/index.ts:81](https://github.com/venuecms/sdk/blob/9ee3e17dfe267256da65ee6abe55aab2e44d9ff5/packages/sdk-next/src/lib/api/index.ts#L81)

Get a list of all news items (cached)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `params` | \| `undefined` \| \{ `dir`: `"asc"` \| `"desc"`; `featured`: `boolean`; `gt`: `null` \| `number`; `limit`: `null` \| `number`; `lt`: `null` \| `number`; `orderBy`: `string`; `page`: `null` \| `number`; `query`: `null` \| `string`; `tags`: `string` \| `string`[]; `upcoming`: `boolean`; \} |

## Returns

`Promise`\<\{
  `data`: `undefined` \| [`GetNewsResponse`](../type-aliases/GetNewsResponse.md);
  `error`: `unknown`;
 \}\>
