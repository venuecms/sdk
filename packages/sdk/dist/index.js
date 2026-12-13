"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }




















var _chunkVEEHC4YCjs = require('./chunk-VEEHC4YC.js');

// src/utils/content.ts
var getLocalizedContent = (localizedContent, locale) => {
  const currentLocale = locale;
  const foundLocalizedContent = _optionalChain([localizedContent, 'optionalAccess', _ => _.find, 'call', _2 => _2(
    (content2) => content2.locale === currentLocale
  )]);
  const content = _nullishCoalesce(_nullishCoalesce(foundLocalizedContent, () => ( _optionalChain([localizedContent, 'optionalAccess', _3 => _3[0]]))), () => ( {}));
  return { content, currentLocale };
};

// src/utils/cache.ts
var memCache = /* @__PURE__ */ new Map();
var MEMCACHE_EXPIRE = 2 * 60 * 1e3;
var TypeMap = {
  site: "site",
  customDomain: "customDomain"
};
var getCacheKey = (type, siteKey2 = "global", params) => {
  const key = TypeMap[type];
  const [fullSlug, ...otherParams] = params;
  const slug = _nullishCoalesce(_optionalChain([fullSlug, 'optionalAccess', _4 => _4.split, 'call', _5 => _5("/"), 'access', _6 => _6.slice, 'call', _7 => _7(-1), 'access', _8 => _8[0]]), () => ( ""));
  return `${siteKey2}/${key}/${slug}${_optionalChain([otherParams, 'optionalAccess', _9 => _9.length]) ? `:${otherParams.join(":")}` : ""}`;
};
var cache = async ({
  type,
  siteKey: siteKey2,
  params = [],
  fetch: fetch2,
  disable,
  ttl = MEMCACHE_EXPIRE
}) => {
  const cacheKey = getCacheKey(type, siteKey2, params);
  if (!disable) {
    if (memCache.has(cacheKey)) {
      const cachedVal = memCache.get(cacheKey);
      if (Date.now() - cachedVal.createdAt < ttl) {
        return cachedVal.data;
      }
    }
  }
  const newData = await fetch2();
  if (newData) {
    memCache.set(cacheKey, { createdAt: Date.now(), data: newData });
  }
  return newData;
};

// src/main.ts
var siteKey = process.env.VENUE_SITE_KEY;
var apiKey = process.env.VENUE_API_KEY;
var headers = {
  Authorization: `Bearer ${apiKey}`
};
var baseUrl = `https://app.venuecms.com`;
var customFetch = (url, options) => fetch(url, { ...options, next: { revalidate: 60 } });
var defaultOptions = {
  baseUrl,
  headers,
  fetch: customFetch
};
_chunkVEEHC4YCjs.client.setConfig(defaultOptions);
var setConfig = (params) => {
  siteKey = params.siteKey;
  _chunkVEEHC4YCjs.client.setConfig({ ...defaultOptions, ...params.options });
};
var getSiteKey = () => siteKey;
var withSiteKey = (key, fn) => {
  const configured = siteKey;
  siteKey = key;
  try {
    return fn();
  } finally {
    siteKey = configured;
  }
};
var getSite2 = () => {
  return _chunkVEEHC4YCjs.getSite.call(void 0, {
    path: {
      siteKey
    },
    headers
  });
};
var getSiteKeyByDomain = ({ domain }) => {
  return cache({
    type: "site",
    params: [domain],
    ttl: 24 * 60 * 60 * 1e3,
    // 24 hour
    fetch: () => _chunkVEEHC4YCjs.getSiteByDomain.call(void 0, {
      path: {
        siteKey: "-",
        // this is arbitrary and may be fixed later
        domain
      },
      headers
    })
  });
};
var listSiteDomains2 = () => _chunkVEEHC4YCjs.listSiteDomains.call(void 0, { path: { siteKey: "noop" } });
var getEvents2 = (params = {}) => {
  return _chunkVEEHC4YCjs.getEvents.call(void 0, {
    path: {
      siteKey
    },
    query: params
  });
};
var getEvent2 = (params) => {
  return _chunkVEEHC4YCjs.getEvent.call(void 0, {
    path: {
      ...params,
      siteKey
    }
  });
};
var getEventDates2 = (params) => {
  return _chunkVEEHC4YCjs.getEventDates.call(void 0, {
    path: {
      siteKey
    },
    query: params
  });
};
var getPages2 = (params = {}) => {
  return _chunkVEEHC4YCjs.getPages.call(void 0, {
    path: {
      siteKey
    },
    query: params
  });
};
var getPage2 = (params) => {
  return _chunkVEEHC4YCjs.getPage.call(void 0, {
    path: {
      ...params,
      siteKey
    }
  });
};
var getNews2 = (params = {}) => {
  return _chunkVEEHC4YCjs.getNews.call(void 0, {
    path: {
      siteKey
    },
    query: params
  });
};
var getNewsArticle2 = (params) => {
  return _chunkVEEHC4YCjs.getNewsArticle.call(void 0, {
    path: {
      ...params,
      siteKey
    }
  });
};
var getNewsDates2 = (params) => {
  return _chunkVEEHC4YCjs.getNewsDates.call(void 0, {
    path: {
      siteKey
    },
    query: params
  });
};
var getProfiles2 = (params = {}) => {
  return _chunkVEEHC4YCjs.getProfiles.call(void 0, {
    path: {
      siteKey
    },
    query: params
  });
};
var getProfile2 = (params) => {
  return _chunkVEEHC4YCjs.getProfile.call(void 0, {
    path: {
      ...params,
      siteKey
    }
  });
};
var getProfileEvents2 = (params) => {
  const { slug, ...query } = params;
  return _chunkVEEHC4YCjs.getProfileEvents.call(void 0, {
    path: {
      slug,
      siteKey
    },
    query
  });
};
var getProfileProducts2 = (params) => {
  const { slug, ...query } = params;
  return _chunkVEEHC4YCjs.getProfileProducts.call(void 0, {
    path: {
      slug,
      siteKey
    },
    query
  });
};
var getProducts2 = (params) => {
  return _chunkVEEHC4YCjs.getProducts.call(void 0, {
    path: {
      siteKey
    },
    query: params
  });
};
var getProduct2 = (params) => {
  return _chunkVEEHC4YCjs.getProduct.call(void 0, {
    path: {
      ...params,
      siteKey
    }
  });
};
var getTags2 = (params) => {
  return _chunkVEEHC4YCjs.getTags.call(void 0, {
    path: {
      siteKey
    },
    query: params
  });
};
var searchSite2 = (params) => {
  return _chunkVEEHC4YCjs.searchSite.call(void 0, {
    path: {
      siteKey
    },
    query: params
  });
};

























exports.cache = cache; exports.getEvent = getEvent2; exports.getEventDates = getEventDates2; exports.getEvents = getEvents2; exports.getLocalizedContent = getLocalizedContent; exports.getNews = getNews2; exports.getNewsArticle = getNewsArticle2; exports.getNewsDates = getNewsDates2; exports.getPage = getPage2; exports.getPages = getPages2; exports.getProduct = getProduct2; exports.getProducts = getProducts2; exports.getProfile = getProfile2; exports.getProfileEvents = getProfileEvents2; exports.getProfileProducts = getProfileProducts2; exports.getProfiles = getProfiles2; exports.getSite = getSite2; exports.getSiteKey = getSiteKey; exports.getSiteKeyByDomain = getSiteKeyByDomain; exports.getTags = getTags2; exports.listSiteDomains = listSiteDomains2; exports.searchSite = searchSite2; exports.setConfig = setConfig; exports.withSiteKey = withSiteKey;
