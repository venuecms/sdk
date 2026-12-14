[**@venuecms/sdk-next**](../Index.md)

***

# Function: getProduct()

```ts
function getProduct(params): Promise<{
  data: undefined | Product;
  error: unknown;
}>
```

Defined in: [packages/sdk-next/src/lib/api/index.ts:136](https://github.com/venuecms/sdk/blob/9ee3e17dfe267256da65ee6abe55aab2e44d9ff5/packages/sdk-next/src/lib/api/index.ts#L136)

Get a product (cached)

## Parameters

| Parameter | Type |
| ------ | ------ |
| `params` | `Omit`\<\{ `siteKey`: `string`; `slug`: `string`; \}, `"siteKey"`\> |

## Returns

`Promise`\<\{
  `data`: `undefined` \| [`Product`](../type-aliases/Product.md);
  `error`: `unknown`;
 \}\>
