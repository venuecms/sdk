// src/client/sdk.gen.ts
import { createClient, createConfig } from "@hey-api/client-fetch";
var client = createClient(createConfig());
var publicSignIn = (options) => {
  return (options?.client ?? client).post({
    ...options,
    url: "/api/v2/{siteKey}/public/auth/signin"
  });
};
var publicSignOut = (options) => {
  return (options?.client ?? client).post({
    ...options,
    url: "/api/v2/{siteKey}/public/auth/signout"
  });
};
var publicSignUp = (options) => {
  return (options?.client ?? client).post({
    ...options,
    url: "/api/v2/{siteKey}/public/auth/signup"
  });
};
var publicGetSession = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/auth/me"
  });
};
var publicRequestOtp = (options) => {
  return (options?.client ?? client).post({
    ...options,
    url: "/api/v2/{siteKey}/public/auth/otp"
  });
};
var publicVerifyOtp = (options) => {
  return (options?.client ?? client).post({
    ...options,
    url: "/api/v2/{siteKey}/public/auth/otp/verify"
  });
};
var getSite = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/site"
  });
};
var getEvents = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/events"
  });
};
var getEventDates = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/events/dates"
  });
};
var getEvent = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/events/{slug}"
  });
};
var getNews = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/news"
  });
};
var getNewsDates = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/news/dates"
  });
};
var getNewsArticle = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/news/{slug}"
  });
};
var getPages = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/pages"
  });
};
var getPage = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/pages/{slug}"
  });
};
var getProfiles = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/profiles"
  });
};
var getProfile = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/profiles/{slug}"
  });
};
var getProfileEvents = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/profiles/{slug}/events"
  });
};
var getProfileProducts = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/profiles/{slug}/products"
  });
};
var getProducts = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/products"
  });
};
var getProduct = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/products/{slug}"
  });
};
var searchSite = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/search"
  });
};
var getTags = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/tags"
  });
};
var listSiteDomains = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/domains"
  });
};
var getSiteByDomain = (options) => {
  return (options?.client ?? client).get({
    ...options,
    url: "/api/v2/{siteKey}/public/domain/{domain}"
  });
};

export {
  client,
  publicSignIn,
  publicSignOut,
  publicSignUp,
  publicGetSession,
  publicRequestOtp,
  publicVerifyOtp,
  getSite,
  getEvents,
  getEventDates,
  getEvent,
  getNews,
  getNewsDates,
  getNewsArticle,
  getPages,
  getPage,
  getProfiles,
  getProfile,
  getProfileEvents,
  getProfileProducts,
  getProducts,
  getProduct,
  searchSite,
  getTags,
  listSiteDomains,
  getSiteByDomain
};
