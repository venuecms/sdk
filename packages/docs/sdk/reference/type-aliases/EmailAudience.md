[**@venuecms/sdk**](../Index.md)

***

# Type Alias: EmailAudience

```ts
type EmailAudience = 
  | {
  createdAfter: string;
  createdBefore: string;
  mailingListIds: string[];
  marketingOptIn: boolean;
  roleIds: string[];
  tagIds: string[];
  userIds: string[];
 }
  | null;
```

Defined in: [packages/sdk/src/client/types.gen.ts:427](https://github.com/venuecms/sdk/blob/9ee3e17dfe267256da65ee6abe55aab2e44d9ff5/packages/sdk/src/client/types.gen.ts#L427)
