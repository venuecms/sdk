/**
 * Public auth, re-exported for Next consumers.
 *
 * A pass-through rather than a wrapper, deliberately. The other entry points in
 * this package exist to add Next's request caching on top of the SDK's reads
 * (`src/lib/api`); auth is the one surface that must never be cached, since
 * every answer here depends on the caller's session cookie. There is nothing
 * Next-specific to add, so adding a second copy of the contract would only give
 * it somewhere to drift.
 *
 * It is a separate entry point for the same reason it is one in `@venuecms/sdk`:
 * importing it must not drag in the module that configures the shared client for
 * cached, API-keyed, cross-origin server reads.
 *
 * @module
 */
export * from "@venuecms/sdk/auth";
