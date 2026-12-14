"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }// src/client/sdk.gen.ts
var _clientfetch = require('@hey-api/client-fetch');
var client = _clientfetch.createClient.call(void 0, _clientfetch.createConfig.call(void 0, ));
var publicSignIn = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _ => _.client]), () => ( client))).post({
    ...options,
    url: "/api/v2/{siteKey}/public/auth/signin"
  });
};
var publicSignOut = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _2 => _2.client]), () => ( client))).post({
    ...options,
    url: "/api/v2/{siteKey}/public/auth/signout"
  });
};
var publicSignUp = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _3 => _3.client]), () => ( client))).post({
    ...options,
    url: "/api/v2/{siteKey}/public/auth/signup"
  });
};
var publicGetSession = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _4 => _4.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/auth/me"
  });
};
var publicRequestOtp = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _5 => _5.client]), () => ( client))).post({
    ...options,
    url: "/api/v2/{siteKey}/public/auth/otp"
  });
};
var publicVerifyOtp = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _6 => _6.client]), () => ( client))).post({
    ...options,
    url: "/api/v2/{siteKey}/public/auth/otp/verify"
  });
};
var getSite = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _7 => _7.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/site"
  });
};
var getEvents = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _8 => _8.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/events"
  });
};
var getEventDates = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _9 => _9.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/events/dates"
  });
};
var getEvent = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _10 => _10.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/events/{slug}"
  });
};
var getNews = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _11 => _11.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/news"
  });
};
var getNewsDates = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _12 => _12.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/news/dates"
  });
};
var getNewsArticle = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _13 => _13.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/news/{slug}"
  });
};
var getPages = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _14 => _14.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/pages"
  });
};
var getPage = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _15 => _15.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/pages/{slug}"
  });
};
var getProfiles = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _16 => _16.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/profiles"
  });
};
var getProfile = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _17 => _17.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/profiles/{slug}"
  });
};
var getProfileEvents = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _18 => _18.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/profiles/{slug}/events"
  });
};
var getProfileProducts = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _19 => _19.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/profiles/{slug}/products"
  });
};
var getProducts = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _20 => _20.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/products"
  });
};
var getProduct = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _21 => _21.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/products/{slug}"
  });
};
var searchSite = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _22 => _22.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/search"
  });
};
var getTags = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _23 => _23.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/tags"
  });
};
var listSiteDomains = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _24 => _24.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/domains"
  });
};
var getSiteByDomain = (options) => {
  return (_nullishCoalesce(_optionalChain([options, 'optionalAccess', _25 => _25.client]), () => ( client))).get({
    ...options,
    url: "/api/v2/{siteKey}/public/domain/{domain}"
  });
};




























exports.client = client; exports.publicSignIn = publicSignIn; exports.publicSignOut = publicSignOut; exports.publicSignUp = publicSignUp; exports.publicGetSession = publicGetSession; exports.publicRequestOtp = publicRequestOtp; exports.publicVerifyOtp = publicVerifyOtp; exports.getSite = getSite; exports.getEvents = getEvents; exports.getEventDates = getEventDates; exports.getEvent = getEvent; exports.getNews = getNews; exports.getNewsDates = getNewsDates; exports.getNewsArticle = getNewsArticle; exports.getPages = getPages; exports.getPage = getPage; exports.getProfiles = getProfiles; exports.getProfile = getProfile; exports.getProfileEvents = getProfileEvents; exports.getProfileProducts = getProfileProducts; exports.getProducts = getProducts; exports.getProduct = getProduct; exports.searchSite = searchSite; exports.getTags = getTags; exports.listSiteDomains = listSiteDomains; exports.getSiteByDomain = getSiteByDomain;
