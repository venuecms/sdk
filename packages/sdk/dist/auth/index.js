"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } }






var _chunkVEEHC4YCjs = require('../chunk-VEEHC4YC.js');

// src/auth/index.ts
var _clientfetch = require('@hey-api/client-fetch');

// src/auth/result.ts
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var readErrorMessage = (body) => isRecord(body) && typeof body.error === "string" ? body.error : null;
var readRefusalReason = (body) => {
  if (!isRecord(body)) {
    return void 0;
  }
  return body.reason === "no_session" || body.reason === "not_on_site" ? body.reason : void 0;
};
var readRetryAfter = (body, response) => {
  if (isRecord(body) && typeof body.retryAfter === "number" && Number.isFinite(body.retryAfter)) {
    return body.retryAfter;
  }
  const header = response.headers.get("Retry-After");
  if (header === null || header.trim() === "") {
    return void 0;
  }
  const seconds = Number(header);
  return Number.isFinite(seconds) ? seconds : void 0;
};
var asObject = (body) => isRecord(body) ? body : void 0;
var readSession = (body) => {
  if (!isRecord(body) || !Array.isArray(body.roles)) {
    return void 0;
  }
  return {
    // Spread rather than rebuilt from the two known fields: `me` gaining one
    // would otherwise typecheck after `pnpm generate` — the generated response
    // type would carry it — and read `undefined` at runtime, because this had
    // quietly dropped everything it was not told about.
    ...body,
    name: typeof body.name === "string" ? body.name : null,
    // A role that does not parse is dropped rather than failing the whole read.
    // That is the one place here that prefers carrying on to refusing, and
    // deliberately: these roles gate what a visitor may see, so a shape change
    // costs them some access, where refusing the session costs them all of it.
    roles: body.roles.map(readRole).filter(isPresent)
  };
};
var readAccess = (value) => isRecord(value) ? Object.fromEntries(
  Object.entries(value).filter(
    (entry) => typeof entry[1] === "number"
  )
) : {};
var readRole = (value) => isRecord(value) && typeof value.id === "string" && typeof value.name === "string" ? { id: value.id, name: value.name, access: readAccess(value.access) } : void 0;
var isPresent = (value) => value !== void 0;
var readCredentialed = (body) => isRecord(body) && isRecord(body.user) && typeof body.user.id === "string" ? body : void 0;
var readAccepted = (body) => {
  if (!isRecord(body) || typeof body.error === "string" || body.success === false) {
    return void 0;
  }
  return {
    ...body,
    success: typeof body.success === "boolean" ? body.success : true
  };
};
var readSignUp = (body) => isRecord(body) && isRecord(body.user) && typeof body.user.id === "string" && typeof body.confirmEmail === "boolean" ? body : void 0;
var canResolveBasePath = (client) => {
  const { baseUrl } = client.getConfig();
  if (baseUrl !== void 0 && /^([a-z][a-z0-9+.-]*:)?\/\//i.test(baseUrl)) {
    return true;
  }
  return typeof globalThis.location !== "undefined";
};
var performAuthRequest = async (client, send, classify, readData = asObject) => {
  if (!canResolveBasePath(client)) {
    return { ok: false, reason: "misconfigured", status: 0, error: null };
  }
  let sent;
  try {
    sent = await send();
  } catch (e) {
    return { ok: false, reason: "network", status: 0, error: null };
  }
  const { response } = sent;
  if (response.ok) {
    const data = readData(sent.data);
    if (data === void 0) {
      return {
        ok: false,
        reason: "unexpected",
        status: response.status,
        error: null
      };
    }
    return { ok: true, status: response.status, data, response };
  }
  const reason = classify(response.status, sent.error);
  const retryAfter = reason === "rate_limited" ? readRetryAfter(sent.error, response) : void 0;
  return {
    ok: false,
    reason,
    status: response.status,
    error: readErrorMessage(sent.error),
    ...retryAfter === void 0 ? {} : { retryAfter }
  };
};
var classifyCommon = (status) => {
  if (status >= 500) {
    return "unavailable";
  }
  switch (status) {
    case 400:
      return "rejected";
    case 404:
      return "no_such_site";
    case 429:
      return "rate_limited";
    default:
      return "unexpected";
  }
};
var classifySessionFailure = (status, body) => {
  switch (status) {
    case 401:
    case 403: {
      const reason = readRefusalReason(body);
      if (reason) {
        return reason;
      }
      return status === 401 ? "no_session" : "unexpected";
    }
    case 503:
      return "unavailable";
    default:
      return classifyCommon(status);
  }
};

// src/auth/index.ts
var createAuthClient = ({
  basePath = "",
  fetch: fetchImpl
} = {}) => _clientfetch.createClient.call(void 0, 
  _clientfetch.createConfig.call(void 0, {
    baseUrl: basePath,
    cache: "no-store",
    credentials: "include",
    ...fetchImpl ? { fetch: fetchImpl } : {}
  })
);
var clientFor = ({ client, basePath, fetch: fetchImpl }) => _nullishCoalesce(client, () => ( createAuthClient({ basePath, fetch: fetchImpl })));
var requestFor = ({ siteKey, headers }) => ({
  path: { siteKey },
  ...headers ? { headers } : {}
});
var signIn = ({
  email,
  password,
  captchaToken,
  ...options
}) => {
  const client = clientFor(options);
  return performAuthRequest(
    client,
    () => _chunkVEEHC4YCjs.publicSignIn.call(void 0, {
      client,
      ...requestFor(options),
      body: { email, password, ...captchaToken ? { captchaToken } : {} }
    }),
    (status) => status === 401 ? "invalid_credentials" : classifyCommon(status),
    readCredentialed
  );
};
var signUp = ({
  email,
  password,
  captchaToken,
  marketingEmailOptIn,
  ...options
}) => {
  const client = clientFor(options);
  return performAuthRequest(
    client,
    () => _chunkVEEHC4YCjs.publicSignUp.call(void 0, {
      client,
      ...requestFor(options),
      body: {
        email,
        password,
        ...captchaToken ? { captchaToken } : {},
        ...marketingEmailOptIn === void 0 ? {} : { marketingEmailOptIn }
      }
    }),
    (status, body) => (
      // Only when the refusal is the API's own. A 403 from a WAF or a proxy
      // carries no `{ error }` body, and calling that `signups_disabled` tells
      // a site that does accept signups that it does not.
      status === 403 && readErrorMessage(body) !== null ? "signups_disabled" : classifyCommon(status)
    ),
    readSignUp
  );
};
var signOut = (options) => {
  const client = clientFor(options);
  return performAuthRequest(
    client,
    () => _chunkVEEHC4YCjs.publicSignOut.call(void 0, {
      client,
      ...requestFor(options)
    }),
    classifyCommon,
    readAccepted
  );
};
var requestOtp = ({
  email,
  captchaToken,
  ...options
}) => {
  const client = clientFor(options);
  return performAuthRequest(
    client,
    () => _chunkVEEHC4YCjs.publicRequestOtp.call(void 0, {
      client,
      ...requestFor(options),
      body: { email, ...captchaToken ? { captchaToken } : {} }
    }),
    classifyCommon,
    readAccepted
  );
};
var verifyOtp = ({
  email,
  token,
  captchaToken,
  marketingEmailOptIn,
  ...options
}) => {
  const client = clientFor(options);
  return performAuthRequest(
    client,
    () => _chunkVEEHC4YCjs.publicVerifyOtp.call(void 0, {
      client,
      ...requestFor(options),
      body: {
        email,
        token,
        ...captchaToken ? { captchaToken } : {},
        ...marketingEmailOptIn === void 0 ? {} : { marketingEmailOptIn }
      }
    }),
    (status) => status === 401 ? "invalid_code" : classifyCommon(status),
    readCredentialed
  );
};
var getSession = (options) => {
  const client = clientFor(options);
  return performAuthRequest(
    client,
    () => _chunkVEEHC4YCjs.publicGetSession.call(void 0, {
      client,
      ...requestFor(options)
    }),
    classifySessionFailure,
    // Read more carefully than the other five: everything downstream of this
    // treats an `ok` as "somebody is signed in", so a 200 that is not a session
    // record has to refuse rather than be handed on as one.
    readSession
  );
};
var createAuth = (defaults) => {
  const client = clientFor(defaults);
  const bound = { ...defaults, client };
  const withCall = (params) => ({
    ...bound,
    ...params,
    ...defaults.headers || params.headers ? { headers: { ...defaults.headers, ...params.headers } } : {}
  });
  return {
    signIn: (params) => signIn(withCall(params)),
    signUp: (params) => signUp(withCall(params)),
    signOut: (params = {}) => signOut(withCall(params)),
    requestOtp: (params) => requestOtp(withCall(params)),
    verifyOtp: (params) => verifyOtp(withCall(params)),
    getSession: (params = {}) => getSession(withCall(params))
  };
};









exports.createAuth = createAuth; exports.createAuthClient = createAuthClient; exports.getSession = getSession; exports.requestOtp = requestOtp; exports.signIn = signIn; exports.signOut = signOut; exports.signUp = signUp; exports.verifyOtp = verifyOtp;
