[**@venuecms/sdk**](../Index.md)

***

# Type Alias: CommonAuthFailureReason

```ts
type CommonAuthFailureReason = 
  | "rejected"
  | "rate_limited"
  | "no_such_site"
  | "unavailable"
  | "misconfigured"
  | "network"
  | "unexpected";
```

Defined in: [result.ts:134](https://github.com/venuecms/sdk/blob/6ffda090c464607a8e0f4de47afb130f5f41ff0a/packages/sdk/src/auth/result.ts#L134)

The reasons any endpoint can produce, whether or not it documents them.

`rejected` and `rate_limited` are here rather than on the two endpoints whose
spec declares them because the statuses behind them mean the same thing
wherever they appear: a 400 is "the API would not take this request" and a
429 is "too many of them", on any route. Leaving them off the other four
turned a refusal a form could have rendered into `unexpected` — `signin`
answering 400 to a malformed address being the case that showed it. Whether a
given route currently emits either is the backend's business; the mapping
does not need to track it.
