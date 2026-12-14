[**@venuecms/sdk**](../Index.md)

***

# Type Alias: AuthResult\<TData, TReason\>

```ts
type AuthResult<TData, TReason> = 
  | AuthSuccess<TData>
| AuthFailure<TReason>;
```

Defined in: [result.ts:117](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L117)

The result of an auth call. `TReason` is narrowed per endpoint to the
failures that endpoint can actually produce, so a `switch` over `reason` is
exhaustive without arms for refusals that cannot happen.

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `TData` | - |
| `TReason` *extends* [`AuthFailureReason`](AuthFailureReason.md) | [`AuthFailureReason`](AuthFailureReason.md) |
