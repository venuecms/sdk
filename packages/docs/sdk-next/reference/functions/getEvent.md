[**@venuecms/sdk-next**](../Index.md)

***

# Function: getEvent()

```ts
function getEvent(params): Promise<{
  data: undefined | Event;
  error: unknown;
}>
```

Defined in: [packages/sdk-next/src/lib/api/index.ts:60](https://github.com/venuecms/sdk/blob/9ee3e17dfe267256da65ee6abe55aab2e44d9ff5/packages/sdk-next/src/lib/api/index.ts#L60)

Retrieve data for a single event (cached)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `params` | `Omit`\<\{ `siteKey`: `string`; `slug`: `string`; \}, `"siteKey"`\> |

## Returns

`Promise`\<\{
  `data`: `undefined` \| [`Event`](../type-aliases/Event.md);
  `error`: `unknown`;
 \}\>
