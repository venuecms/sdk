import { L as LocalizedContent, G as GetEventData, E as Event, g as GetEventDatesData, h as EventDates, i as GetEventsData, j as GetEventsResponse, k as GetNewsData, l as GetNewsResponse, m as GetNewsArticleData, n as GetNewsArticleResponse, o as GetNewsDatesData, N as NewsDates, p as GetPageData, q as GetPageResponse, r as GetPagesData, s as GetPagesResponse, t as GetProductData, u as Product, v as GetProductsData, w as GetProductsResponse, x as GetProfileData, y as Profile, z as GetProfileEventsData, A as GetProfileEventsResponse, B as GetProfileProductsData, C as GetProfileProductsResponse, D as GetProfilesData, F as GetProfilesResponse, S as Site, H as GetTagsData, I as GetTagsResponse, J as ListSiteDomainsResponse, K as SearchSiteData, M as SearchSiteResults } from './types.gen-BCD-sYN_.mjs';
export { O as AccessRole, Q as AccessZonesResponse, R as AddCustomDomainData, T as AddCustomDomainError, U as AddCustomDomainResponse, V as AddDomainInput, W as AddDomainResponse, X as AddEventImageResponse, Y as AddEventRelationData, Z as AddEventRelationError, _ as AddEventRelationResponse, $ as AddImageResponse, a0 as AddImageToEventData, a1 as AddImageToEventError, a2 as AddImageToEventResponse, a3 as AddImageToLocationData, a4 as AddImageToLocationError, a5 as AddImageToLocationResponse, a6 as AddImageToMailingListData, a7 as AddImageToMailingListError, a8 as AddImageToMailingListResponse, a9 as AddImageToNoteData, aa as AddImageToNoteError, ab as AddImageToNoteInput, ac as AddImageToNoteResponse, ad as AddImageToNoteResponse2, ae as AddImageToPageData, af as AddImageToPageError, ag as AddImageToPageResponse, ah as AddImageToProductData, ai as AddImageToProductError, aj as AddImageToProductResponse, ak as AddImageToProfileData, al as AddImageToProfileError, am as AddImageToProfileResponse, an as AddImageToSiteData, ao as AddImageToSiteError, ap as AddImageToSiteResponse, aq as AddImageToUserData, ar as AddImageToUserError, as as AddImageToUserInput, at as AddImageToUserResponse, au as AddImageToWebsiteData, av as AddImageToWebsiteError, aw as AddImageToWebsiteResponse, ax as AddItemToMediaCollectionData, ay as AddItemToMediaCollectionError, az as AddItemToMediaCollectionResponse, aA as AddLocaleInput, aB as AddLocaleToEventData, aC as AddLocaleToEventError, aD as AddLocaleToEventInput, aE as AddLocaleToEventResponse, aF as AddLocaleToLocationData, aG as AddLocaleToLocationError, aH as AddLocaleToLocationInput, aI as AddLocaleToLocationResponse, aJ as AddLocaleToPageData, aK as AddLocaleToPageError, aL as AddLocaleToPageInput, aM as AddLocaleToPageResponse, aN as AddLocaleToProductData, aO as AddLocaleToProductError, aP as AddLocaleToProductInput, aQ as AddLocaleToProductResponse, aR as AddLocaleToProfileData, aS as AddLocaleToProfileError, aT as AddLocaleToProfileInput, aU as AddLocaleToProfileResponse, aV as AddLocaleToSiteData, aW as AddLocaleToSiteError, aX as AddLocaleToSiteResponse, aY as AddLocaleToWebsiteData, aZ as AddLocaleToWebsiteError, a_ as AddLocaleToWebsiteResponse, a$ as AddLocationToEventData, b0 as AddLocationToEventError, b1 as AddLocationToEventResponse, b2 as AddLogoToWebsiteData, b3 as AddLogoToWebsiteError, b4 as AddLogoToWebsiteResponse, b5 as AddMailingListImageResponse, b6 as AddMediaItemToCollectionInput, b7 as AddNoteToEventData, b8 as AddNoteToEventError, b9 as AddNoteToEventResponse, ba as AddNoteToLocationData, bb as AddNoteToLocationError, bc as AddNoteToLocationResponse, bd as AddNoteToProfileData, be as AddNoteToProfileError, bf as AddNoteToProfileResponse, bg as AddPageImageResponse, bh as AddParentToPageData, bi as AddParentToPageError, bj as AddParentToPageInput, bk as AddParentToPageResponse, bl as AddProductImageResponse, bm as AddProductVariantData, bn as AddProductVariantError, bo as AddProductVariantResponse, bp as AddProfileToEventData, bq as AddProfileToEventError, br as AddProfileToEventInput, bs as AddProfileToEventResponse, bt as AddProfileToPageData, bu as AddProfileToPageError, bv as AddProfileToPageInput, bw as AddProfileToPageResponse, bx as AddProfileToProductData, by as AddProfileToProductError, bz as AddProfileToProductInput, bA as AddProfileToProductResponse, bB as AddRoleToMediaCollectionData, bC as AddRoleToMediaCollectionError, bD as AddRoleToMediaCollectionInput, bE as AddRoleToMediaCollectionResponse, bF as AddRoleToMediaItemData, bG as AddRoleToMediaItemError, bH as AddRoleToMediaItemInput, bI as AddRoleToMediaItemResponse, bJ as AddRoleToPageData, bK as AddRoleToPageError, bL as AddRoleToPageInput, bM as AddRoleToPageResponse, bN as AddRoleToUserData, bO as AddRoleToUserError, bP as AddRoleToUserInput, bQ as AddRoleToUserResponse, bR as AddSiteImageResponse, bS as AddSiteLocaleInput, bT as AddTicketToEventData, bU as AddTicketToEventError, bV as AddTicketToEventResponse, bW as AddUserToEventData, bX as AddUserToEventError, bY as AddUserToEventInput, bZ as AddUserToEventResponse, b_ as AddUserToProfileData, b$ as AddUserToProfileError, c0 as AddUserToProfileInput, c1 as AddUserToProfileResponse, c2 as AddWebsiteLogoResponse, c3 as AtprotoOauthDisconnectData, c4 as AtprotoOauthDisconnectError, c5 as AtprotoOauthDisconnectResponse, c6 as AtprotoOauthDisconnectResponse2, c7 as AtprotoOauthStartData, c8 as AtprotoOauthStartError, c9 as AtprotoOauthStartInput, ca as AtprotoOauthStartResponse, cb as AtprotoOauthStartResponse2, cc as AtprotoOauthStatusData, cd as AtprotoOauthStatusError, ce as AtprotoOauthStatusResponse, cf as AtprotoOauthStatusResponse2, cg as AtprotoSettingsGetData, ch as AtprotoSettingsGetError, ci as AtprotoSettingsGetResponse, cj as AtprotoSettingsInput, ck as AtprotoSettingsResponse, cl as AtprotoSettingsUpdateData, cm as AtprotoSettingsUpdateError, cn as AtprotoSettingsUpdateResponse, co as AttachEventToTagData, cp as AttachEventToTagError, cq as AttachEventToTagResponse, cr as AttachLocationToEventInput, cs as AttachPageToTagData, ct as AttachPageToTagError, cu as AttachPageToTagResponse, cv as AttachProductToTagData, cw as AttachProductToTagError, cx as AttachProductToTagResponse, cy as AttachProfileToTagData, cz as AttachProfileToTagError, cA as AttachProfileToTagResponse, cB as AttachTagRelationResponse, cC as AttachTicketToEventInput, cD as AttacheventsToTagInput, cE as AttachpagesToTagInput, cF as AttachproductsToTagInput, cG as AttachprofilesToTagInput, cH as BatchEmail, cI as BatchPagination, cJ as BatchSendOutcome, cK as BatchSendResult, cL as BustCacheResponse, cM as BustPageCacheData, cN as BustPageCacheError, cO as BustPageCacheResponse, cP as CreateAndSendBatchData, cQ as CreateAndSendBatchError, cR as CreateAndSendBatchResponse, cS as CreateDraftBatchData, cT as CreateDraftBatchError, cU as CreateDraftBatchInput, cV as CreateDraftBatchResponse, cW as CreateEventData, cX as CreateEventError, cY as CreateEventInput, cZ as CreateEventLivestreamData, c_ as CreateEventLivestreamError, c$ as CreateEventLivestreamResponse, d0 as CreateEventResponse, d1 as CreateLivestreamInput, d2 as CreateLocationData, d3 as CreateLocationError, d4 as CreateLocationInput, d5 as CreateLocationResponse, d6 as CreateMailingListData, d7 as CreateMailingListError, d8 as CreateMailingListInput, d9 as CreateMailingListResponse, da as CreateMediaCollectionData, db as CreateMediaCollectionError, dc as CreateMediaCollectionInput, dd as CreateMediaCollectionResponse, de as CreatePageData, df as CreatePageError, dg as CreatePageInput, dh as CreatePageResponse, di as CreateProductData, dj as CreateProductError, dk as CreateProductResponse, dl as CreateProfileData, dm as CreateProfileError, dn as CreateProfileInput, dp as CreateProfileResponse, dq as CreateRoleData, dr as CreateRoleError, ds as CreateRoleInput, dt as CreateRoleResponse, du as CreateSimulcastTargetData, dv as CreateSimulcastTargetError, dw as CreateSimulcastTargetInput, dx as CreateSimulcastTargetResponse, dy as CreateSiteApiKeyData, dz as CreateSiteApiKeyError, dA as CreateSiteApiKeyInput, dB as CreateSiteApiKeyResponse, dC as CreateSiteApiKeyResponse2, dD as CreateTagData, dE as CreateTagError, dF as CreateTagInput, dG as CreateTagResponse, dH as CreateTicketData, dI as CreateTicketError, dJ as CreateTicketInput, dK as CreateTicketResponse, dL as CreateUserData, dM as CreateUserError, dN as CreateUserInput, dO as CreateUserResponse, dP as CreateWebsiteData, dQ as CreateWebsiteError, dR as CreateWebsiteResponse, dS as CustomSchemaData, dT as DeleteBatchData, dU as DeleteBatchError, dV as DeleteBatchResponse, dW as DeleteEventData, dX as DeleteEventError, dY as DeleteEventLivestreamData, dZ as DeleteEventLivestreamError, d_ as DeleteEventLivestreamResponse, d$ as DeleteEventResponse, e0 as DeleteMailingListData, e1 as DeleteMailingListError, e2 as DeleteMailingListResponse, e3 as DeleteMediaCollectionData, e4 as DeleteMediaCollectionError, e5 as DeleteMediaCollectionResponse, e6 as DeleteMediaItemData, e7 as DeleteMediaItemError, e8 as DeleteMediaItemResponse, e9 as DeletePageData, ea as DeletePageError, eb as DeletePageResponse, ec as DeleteProductData, ed as DeleteProductError, ee as DeleteProductResponse, ef as DeleteResponse, eg as DeleteRoleData, eh as DeleteRoleError, ei as DeleteRoleResponse, ej as DeleteSimulcastTargetData, ek as DeleteSimulcastTargetError, el as DeleteSimulcastTargetResponse, em as DeleteTicketData, en as DeleteTicketError, eo as DeleteTicketResponse, ep as DeleteUserData, eq as DeleteUserError, er as DeleteUserResponse, es as DetachMediaItemFromEntityData, et as DetachMediaItemFromEntityError, eu as DetachMediaItemFromEntityResponse, ev as DetachMediaItemInput, ew as DetachMediaItemResponse, ex as DisconnectStripeConnectData, ey as DisconnectStripeConnectError, ez as DisconnectStripeConnectResponse, eA as DnsRecord, eB as DomainStatus, eC as DraftBatchResult, eD as DuplicateEventData, eE as DuplicateEventError, eF as DuplicateEventResponse, eG as DuplicatePageData, eH as DuplicatePageError, eI as DuplicatePageResponse, eJ as Email, eK as EmailAudience, eL as EmailAudienceCount, eM as EmailAudienceMember, eN as EmailAudiencePeople, eO as EmailAudiencePreview, eP as EmailBatch, eQ as EmailBatchContent, eR as EmailBatchDetail, eS as EmailBatchPreview, eT as EmailBatchesResponse, eU as EmailConfig, eV as EmailConfigInput, eW as EmailMailingListCount, eX as EmailMailingListCounts, eY as EmailRecordAudience, eZ as EmailRecordAudienceResponse, e_ as EmailRecordTestSendInput, e$ as EmailSendHistory, f0 as EmailSendHistoryPoint, f1 as EmailStats, f2 as EmailUsage, f3 as EmailsResponse, f4 as EnrollMfaFactorData, f5 as EnrollMfaFactorError, f6 as EnrollMfaFactorResponse, f7 as EntityMediaCount, f8 as EntityMediaItems, f9 as EventChildOrderInput, fa as EventMediaItemUpload, fb as EventNote, fc as EventNoteOk, fd as EventNoteOrderOk, fe as EventNotesResponse, ff as EventProfiles, fg as EventRecord, fh as EventReference, fi as EventRelationInput, fj as EventRelations, fk as EventTagsResponse, fl as ExportMailingListData, fm as ExportMailingListError, fn as ExportMailingListResponse, fo as GetBackendEventData, fp as GetBackendEventError, fq as GetBackendEventResponse, fr as GetBackendLinkPreviewData, fs as GetBackendLinkPreviewError, ft as GetBackendLinkPreviewResponse, fu as GetBackendPageData, fv as GetBackendPageError, fw as GetBackendPageResponse, fx as GetBackendProductData, fy as GetBackendProductError, fz as GetBackendProductResponse, fA as GetBackendProfileData, fB as GetBackendProfileError, fC as GetBackendProfileEventsData, fD as GetBackendProfileEventsError, fE as GetBackendProfileEventsResponse, fF as GetBackendProfileProductsData, fG as GetBackendProfileProductsError, fH as GetBackendProfileProductsResponse, fI as GetBackendProfileResponse, fJ as GetBackendSiteData, fK as GetBackendSiteError, fL as GetBackendSiteResponse, fM as GetDomainStatusData, fN as GetDomainStatusError, fO as GetDomainStatusResponse, fP as GetEmailAudienceCountData, fQ as GetEmailAudienceCountError, fR as GetEmailAudienceCountResponse, fS as GetEmailAudiencePeopleData, fT as GetEmailAudiencePeopleError, fU as GetEmailAudiencePeopleResponse, fV as GetEmailAudiencePreviewData, fW as GetEmailAudiencePreviewError, fX as GetEmailAudiencePreviewResponse, fY as GetEmailBatchData, fZ as GetEmailBatchError, f_ as GetEmailBatchResponse, f$ as GetEmailBatchesData, g0 as GetEmailBatchesError, g1 as GetEmailBatchesResponse, g2 as GetEmailByIdData, g3 as GetEmailByIdError, g4 as GetEmailByIdResponse, g5 as GetEmailConfigData, g6 as GetEmailConfigError, g7 as GetEmailConfigResponse, g8 as GetEmailMailingListCountsData, g9 as GetEmailMailingListCountsError, ga as GetEmailMailingListCountsResponse, gb as GetEmailRecordAudienceData, gc as GetEmailRecordAudienceError, gd as GetEmailRecordAudienceResponse, ge as GetEmailSendHistoryData, gf as GetEmailSendHistoryError, gg as GetEmailSendHistoryResponse, gh as GetEmailStatsData, gi as GetEmailStatsError, gj as GetEmailStatsResponse, gk as GetEmailUsageData, gl as GetEmailUsageError, gm as GetEmailUsageResponse, gn as GetEmailsData, go as GetEmailsError, gp as GetEmailsResponse, gq as GetEntityMediaCountData, gr as GetEntityMediaCountError, gs as GetEntityMediaCountResponse, gt as GetEventDatesError, gu as GetEventDatesResponse, gv as GetEventError, gw as GetEventLivestreamData, gx as GetEventLivestreamError, gy as GetEventLivestreamResponse, gz as GetEventProfilesData, gA as GetEventProfilesError, gB as GetEventProfilesResponse, gC as GetEventRelationsData, gD as GetEventRelationsError, gE as GetEventRelationsResponse, gF as GetEventResponse, gG as GetEventsError, gH as GetEventsPublicPreviewData, gI as GetEventsPublicPreviewError, gJ as GetEventsPublicPreviewResponse, gK as GetImageDescriptionData, gL as GetImageDescriptionError, gM as GetImageDescriptionResponse, gN as GetLocationData, gO as GetLocationError, gP as GetLocationNotesData, gQ as GetLocationNotesError, gR as GetLocationNotesResponse, gS as GetLocationResponse, gT as GetMailingListData, gU as GetMailingListError, gV as GetMailingListResponse, gW as GetMailingListsData, gX as GetMailingListsError, gY as GetMailingListsResponse, gZ as GetMediaCollectionData, g_ as GetMediaCollectionError, g$ as GetMediaCollectionResponse, h0 as GetMediaEmbedData, h1 as GetMediaEmbedError, h2 as GetMediaEmbedResponse, h3 as GetMediaShareData, h4 as GetMediaShareError, h5 as GetMediaShareResponse, h6 as GetMembershipTierData, h7 as GetMembershipTierError, h8 as GetMembershipTierResponse, h9 as GetNewsArticleError, ha as GetNewsDatesError, hb as GetNewsDatesResponse, hc as GetNewsError, hd as GetNewsPublicPreviewData, he as GetNewsPublicPreviewError, hf as GetNewsPublicPreviewResponse, hg as GetPageError, hh as GetPagesError, hi as GetPagesPublicPreviewData, hj as GetPagesPublicPreviewError, hk as GetPagesPublicPreviewResponse, hl as GetPlaybackTokenData, hm as GetPlaybackTokenError, hn as GetPlaybackTokenResponse, ho as GetProductError, hp as GetProductResponse, hq as GetProductsError, hr as GetProductsPublicPreviewData, hs as GetProductsPublicPreviewError, ht as GetProductsPublicPreviewResponse, hu as GetProfileError, hv as GetProfileEventsError, hw as GetProfileNotesData, hx as GetProfileNotesError, hy as GetProfileNotesResponse, hz as GetProfilePagesData, hA as GetProfilePagesError, hB as GetProfilePagesResponse, hC as GetProfileProductsError, hD as GetProfileResponse, hE as GetProfilesError, hF as GetProfilesPublicPreviewData, hG as GetProfilesPublicPreviewError, hH as GetProfilesPublicPreviewResponse, hI as GetPublicLinkPreviewData, hJ as GetPublicLinkPreviewError, hK as GetPublicLinkPreviewResponse, hL as GetRoleData, hM as GetRoleError, hN as GetRoleResponse, hO as GetSiteByDomainData, hP as GetSiteByDomainError, hQ as GetSiteByDomainResponse, hR as GetSiteData, hS as GetSiteError, hT as GetSiteResponse, hU as GetTagData, hV as GetTagError, hW as GetTagResponse, hX as GetTagsError, hY as GetUserData, hZ as GetUserError, h_ as GetUserResponse, h$ as GoogleOauthDisconnectData, i0 as GoogleOauthDisconnectError, i1 as GoogleOauthDisconnectResponse, i2 as GoogleOauthDisconnectResponse2, i3 as GoogleOauthStartData, i4 as GoogleOauthStartError, i5 as GoogleOauthStartResponse, i6 as GoogleOauthStartResponse2, i7 as GoogleOauthStatusData, i8 as GoogleOauthStatusError, i9 as GoogleOauthStatusResponse, ia as GoogleOauthStatusResponse2, ib as ImageDescription, ic as ImageDescriptionInput, id as ImportUsersData, ie as ImportUsersError, ig as ImportUsersInput, ih as ImportUsersResponse, ii as ImportUsersResult, ij as LinkPreview, ik as ListAccessZonesData, il as ListAccessZonesError, im as ListAccessZonesResponse, io as ListChildTagsData, ip as ListChildTagsError, iq as ListChildTagsResponse, ir as ListEntityMediaItemsData, is as ListEntityMediaItemsError, it as ListEntityMediaItemsResponse, iu as ListEventNotesData, iv as ListEventNotesError, iw as ListEventNotesResponse, ix as ListEventTagsData, iy as ListEventTagsError, iz as ListEventTagsResponse, iA as ListEventsData, iB as ListEventsError, iC as ListEventsResponse, iD as ListLocationTagsData, iE as ListLocationTagsError, iF as ListLocationTagsResponse, iG as ListLocationsData, iH as ListLocationsError, iI as ListLocationsResponse, iJ as ListMediaCollectionRolesData, iK as ListMediaCollectionRolesError, iL as ListMediaCollectionRolesResponse, iM as ListMediaCollectionsData, iN as ListMediaCollectionsError, iO as ListMediaCollectionsResponse, iP as ListMediaItemDownloadsData, iQ as ListMediaItemDownloadsError, iR as ListMediaItemDownloadsResponse, iS as ListMediaItemRolesData, iT as ListMediaItemRolesError, iU as ListMediaItemRolesResponse, iV as ListMembershipSubscribersData, iW as ListMembershipSubscribersError, iX as ListMembershipSubscribersResponse, iY as ListMembershipTiersData, iZ as ListMembershipTiersError, i_ as ListMembershipTiersResponse, i$ as ListMfaFactorsData, j0 as ListMfaFactorsError, j1 as ListMfaFactorsResponse, j2 as ListPageTagsData, j3 as ListPageTagsError, j4 as ListPageTagsResponse, j5 as ListPagesData, j6 as ListPagesError, j7 as ListPagesResponse, j8 as ListParentTagsData, j9 as ListParentTagsError, ja as ListParentTagsResponse, jb as ListProductTagsData, jc as ListProductTagsError, jd as ListProductTagsResponse, je as ListProductsData, jf as ListProductsError, jg as ListProductsResponse, jh as ListProfileTagsData, ji as ListProfileTagsError, jj as ListProfileTagsResponse, jk as ListProfilesData, jl as ListProfilesError, jm as ListProfilesResponse, jn as ListRoleUsersData, jo as ListRoleUsersError, jp as ListRoleUsersResponse, jq as ListRoleVocabularyData, jr as ListRoleVocabularyError, js as ListRoleVocabularyResponse, jt as ListRolesData, ju as ListRolesError, jv as ListRolesResponse, jw as ListSimulcastTargetsData, jx as ListSimulcastTargetsError, jy as ListSimulcastTargetsResponse, jz as ListSiteApiKeysData, jA as ListSiteApiKeysError, jB as ListSiteApiKeysResponse, jC as ListSiteDomainsData, jD as ListSiteDomainsError, jE as ListTagRelationsData, jF as ListTagRelationsError, jG as ListTagRelationsResponse, jH as ListTagsData, jI as ListTagsError, jJ as ListTagsResponse, jK as ListTicketsData, jL as ListTicketsError, jM as ListTicketsResponse, jN as ListUserTagsData, jO as ListUserTagsError, jP as ListUserTagsResponse, jQ as ListUsersData, jR as ListUsersError, jS as ListUsersResponse, jT as ListWebsiteTemplatesData, jU as ListWebsiteTemplatesError, jV as ListWebsiteTemplatesResponse, jW as LivestreamResponse, jX as Location, jY as LocationMediaItemUpload, jZ as LocationNotesResponse, j_ as LocationSlim, j$ as LocationTagsResponse, k0 as LocationsListResponse, k1 as MailingList, k2 as MailingListFilter, k3 as MailingListImage, k4 as MailingListMediaItemUpload, k5 as MailingListsResponse, k6 as MediaCollection, k7 as MediaCollectionRole, k8 as MediaDownload, k9 as MediaDownloads, ka as MediaEmbed, kb as MediaItem, kc as MediaItemRole, kd as MediaItemUpload, ke as MediaOriginalDownload, kf as MediaShare, kg as MembershipSubscriber, kh as MembershipTier, ki as MetaOauthDisconnectData, kj as MetaOauthDisconnectError, kk as MetaOauthDisconnectResponse, kl as MetaOauthDisconnectResponse2, km as MetaOauthStartData, kn as MetaOauthStartError, ko as MetaOauthStartResponse, kp as MetaOauthStartResponse2, kq as MetaOauthStatusData, kr as MetaOauthStatusError, ks as MetaOauthStatusResponse, kt as MetaOauthStatusResponse2, ku as MfaEnroll, kv as MfaEnrollInput, kw as MfaFactorsList, kx as MfaOk, ky as MfaUnenrollInput, kz as MfaVerifyInput, kA as Note, kB as Ok, kC as OkRecord, kD as Page, kE as PageMediaItemUpload, kF as PageTagsResponse, kG as PagesListResponse, kH as Pagination, kI as PlaybackToken, kJ as PreviewEmailBatchData, kK as PreviewEmailBatchError, kL as PreviewEmailBatchResponse, kM as ProductMediaItemUpload, kN as ProductTagsResponse, kO as ProductVariant, kP as ProductsListResponse, kQ as ProfileConnectedRecords, kR as ProfileMediaItemUpload, kS as ProfilePreview, kT as ProfileSlim, kU as ProfileTagsResponse, kV as ProfilesListResponse, kW as PublicAuthRefusal, kX as PublicGetSessionData, kY as PublicGetSessionError, f as PublicGetSessionResponse, kZ as PublicLinkPreview, k_ as PublicMailingListSignupData, k$ as PublicMailingListSignupError, l0 as PublicMailingListSignupResponse, l1 as PublicRequestOtpData, l2 as PublicRequestOtpError, c as PublicRequestOtpResponse, e as PublicSession, l3 as PublicSignInData, l4 as PublicSignInError, P as PublicSignInResponse, l5 as PublicSignOutData, l6 as PublicSignOutError, b as PublicSignOutResponse, l7 as PublicSignUpData, l8 as PublicSignUpError, a as PublicSignUpResponse, l9 as PublicVerifyOtpData, la as PublicVerifyOtpError, d as PublicVerifyOtpResponse, lb as PublishEventData, lc as PublishEventError, ld as PublishEventResponse, le as PublishLocationData, lf as PublishLocationError, lg as PublishLocationResponse, lh as PublishPageData, li as PublishPageError, lj as PublishPageResponse, lk as PublishProductData, ll as PublishProductError, lm as PublishProductResponse, ln as PublishProfileData, lo as PublishProfileError, lp as PublishProfileResponse, lq as PublishState, lr as PublishStateResponse, ls as QueuedBatchResult, lt as Recipient, lu as RemoveCustomDomainData, lv as RemoveCustomDomainError, lw as RemoveCustomDomainResponse, lx as RemoveEventImageInput, ly as RemoveEventRelationData, lz as RemoveEventRelationError, lA as RemoveEventRelationResponse, lB as RemoveImageFromEventData, lC as RemoveImageFromEventError, lD as RemoveImageFromEventResponse, lE as RemoveImageFromLocationData, lF as RemoveImageFromLocationError, lG as RemoveImageFromLocationResponse, lH as RemoveImageFromMailingListData, lI as RemoveImageFromMailingListError, lJ as RemoveImageFromMailingListResponse, lK as RemoveImageFromPageData, lL as RemoveImageFromPageError, lM as RemoveImageFromPageResponse, lN as RemoveImageFromProductData, lO as RemoveImageFromProductError, lP as RemoveImageFromProductResponse, lQ as RemoveImageFromProfileData, lR as RemoveImageFromProfileError, lS as RemoveImageFromProfileResponse, lT as RemoveImageFromSiteData, lU as RemoveImageFromSiteError, lV as RemoveImageFromSiteResponse, lW as RemoveImageFromWebsiteData, lX as RemoveImageFromWebsiteError, lY as RemoveImageFromWebsiteResponse, lZ as RemoveItemFromMediaCollectionData, l_ as RemoveItemFromMediaCollectionError, l$ as RemoveItemFromMediaCollectionResponse, m0 as RemoveLocaleFromSiteData, m1 as RemoveLocaleFromSiteError, m2 as RemoveLocaleFromSiteResponse, m3 as RemoveLocationImageInput, m4 as RemoveLogoFromWebsiteData, m5 as RemoveLogoFromWebsiteError, m6 as RemoveLogoFromWebsiteResponse, m7 as RemoveNoteOnEventData, m8 as RemoveNoteOnEventError, m9 as RemoveNoteOnEventResponse, ma as RemoveNoteOnLocationData, mb as RemoveNoteOnLocationError, mc as RemoveNoteOnLocationResponse, md as RemoveNoteOnProfileData, me as RemoveNoteOnProfileError, mf as RemoveNoteOnProfileResponse, mg as RemovePageImageInput, mh as RemoveProductImageInput, mi as RemoveProductVariantData, mj as RemoveProductVariantError, mk as RemoveProductVariantResponse, ml as RemoveProfileData, mm as RemoveProfileError, mn as RemoveProfileFromEventData, mo as RemoveProfileFromEventError, mp as RemoveProfileFromEventResponse, mq as RemoveProfileFromPageData, mr as RemoveProfileFromPageError, ms as RemoveProfileFromPageResponse, mt as RemoveProfileFromProductData, mu as RemoveProfileFromProductError, mv as RemoveProfileFromProductResponse, mw as RemoveProfileImageInput, mx as RemoveProfileResponse, my as RemoveRoleFromMediaCollectionData, mz as RemoveRoleFromMediaCollectionError, mA as RemoveRoleFromMediaCollectionResponse, mB as RemoveRoleFromMediaItemData, mC as RemoveRoleFromMediaItemError, mD as RemoveRoleFromMediaItemResponse, mE as RemoveRoleFromPageData, mF as RemoveRoleFromPageError, mG as RemoveRoleFromPageResponse, mH as RemoveRoleFromPageResponse2, mI as RemoveRoleFromUserData, mJ as RemoveRoleFromUserError, mK as RemoveRoleFromUserResponse, mL as RemoveTicketFromEventData, mM as RemoveTicketFromEventError, mN as RemoveTicketFromEventResponse, mO as RemoveUserFromEventData, mP as RemoveUserFromEventError, mQ as RemoveUserFromEventResponse, mR as RemoveUserFromProfileData, mS as RemoveUserFromProfileError, mT as RemoveUserFromProfileResponse, mU as ReorderMediaCollectionItemData, mV as ReorderMediaCollectionItemError, mW as ReorderMediaCollectionItemInput, mX as ReorderMediaCollectionItemResponse, mY as ReorderProductInput, mZ as ReorderVariantInput, m_ as RequestMediaItemOriginalDownloadData, m$ as RequestMediaItemOriginalDownloadError, n0 as RequestMediaItemOriginalDownloadResponse, n1 as RevokeSiteApiKeyData, n2 as RevokeSiteApiKeyError, n3 as RevokeSiteApiKeyResponse, n4 as RoleAccessInput, n5 as RoleMember, n6 as RoleMembersListResponse, n7 as RoleVocabularyResponse, n8 as RolesListResponse, n9 as SaveEmailRecordAudienceData, na as SaveEmailRecordAudienceError, nb as SaveEmailRecordAudienceInput, nc as SaveEmailRecordAudienceResponse, nd as SearchAllData, ne as SearchAllError, nf as SearchAllResponse, ng as SearchAllSiteResults, nh as SearchSiteError, ni as SearchSiteResponse, nj as SendBatchData, nk as SendBatchError, nl as SendBatchResponse, nm as SendEmailRecordTestData, nn as SendEmailRecordTestError, no as SendEmailRecordTestResponse, np as SetOwnerForProfileData, nq as SetOwnerForProfileError, nr as SetOwnerForProfileInput, ns as SetOwnerForProfileResponse, nt as SimulcastTarget, nu as SimulcastTargetList, nv as SiteApiKey, nw as SiteApiKeySuccess, nx as SiteApiKeysListResponse, ny as SiteMediaItemUpload, nz as SiteSettings, nA as StopEventLivestreamData, nB as StopEventLivestreamError, nC as StopEventLivestreamResponse, nD as StopLivestreamResponse, nE as StripeConnectDisconnectSuccess, nF as Tag, nG as TagGraphListResponse, nH as TagItemResponse, nI as TagListItem, nJ as TagRelationsResponse, nK as TagsListResponse, nL as Ticket, nM as TicketOnEvent, nN as TicketOnEventRecord, nO as TicketRecordResponse, nP as TicketsListResponse, nQ as ToggleProfileVisibilityOnEventData, nR as ToggleProfileVisibilityOnEventError, nS as ToggleProfileVisibilityOnEventResponse, nT as ToggleProfileVisibilityOnPageData, nU as ToggleProfileVisibilityOnPageError, nV as ToggleProfileVisibilityOnPageResponse, nW as ToggleProfileVisibilityOnProductData, nX as ToggleProfileVisibilityOnProductError, nY as ToggleProfileVisibilityOnProductResponse, nZ as TranslateEmailData, n_ as TranslateEmailError, n$ as TranslateEmailResponse, o0 as TranslateEventData, o1 as TranslateEventError, o2 as TranslateEventResponse, o3 as TranslateInput, o4 as TranslateLocationData, o5 as TranslateLocationError, o6 as TranslateLocationResponse, o7 as TranslatePageData, o8 as TranslatePageError, o9 as TranslatePageResponse, oa as TranslateProductData, ob as TranslateProductError, oc as TranslateProductResponse, od as TranslateProfileData, oe as TranslateProfileError, of as TranslateProfileResponse, og as TranslateWebsiteContentData, oh as TranslateWebsiteContentError, oi as TranslateWebsiteContentResponse, oj as TranslateWebsiteInput, ok as TranslatedContent, ol as Translation, om as UnenrollMfaFactorData, on as UnenrollMfaFactorError, oo as UnenrollMfaFactorResponse, op as UnpublishEventData, oq as UnpublishEventError, or as UnpublishEventInput, os as UnpublishEventResponse, ot as UnpublishPageData, ou as UnpublishPageError, ov as UnpublishPageInput, ow as UnpublishPageResponse, ox as UnsubscribeFromSiteEmailsData, oy as UnsubscribeFromSiteEmailsError, oz as UnsubscribeFromSiteEmailsResponse, oA as UnsubscribeOneClickData, oB as UnsubscribeOneClickError, oC as UnsubscribeOneClickPageData, oD as UnsubscribeOneClickResponse, oE as UnsubscribeResult, oF as UpdateChildTagsData, oG as UpdateChildTagsError, oH as UpdateChildTagsInput, oI as UpdateChildTagsResponse, oJ as UpdateDraftBatchData, oK as UpdateDraftBatchError, oL as UpdateDraftBatchInput, oM as UpdateDraftBatchResponse, oN as UpdateEmailConfigData, oO as UpdateEmailConfigError, oP as UpdateEmailConfigResponse, oQ as UpdateEventData, oR as UpdateEventError, oS as UpdateEventInput, oT as UpdateEventNoteInput, oU as UpdateEventNoteOrderInput, oV as UpdateEventResponse, oW as UpdateEventTagsData, oX as UpdateEventTagsError, oY as UpdateEventTagsInput, oZ as UpdateEventTagsResponse, o_ as UpdateLocationData, o$ as UpdateLocationError, p0 as UpdateLocationInput, p1 as UpdateLocationResponse, p2 as UpdateLocationTagsData, p3 as UpdateLocationTagsError, p4 as UpdateLocationTagsInput, p5 as UpdateLocationTagsResponse, p6 as UpdateMailingListData, p7 as UpdateMailingListError, p8 as UpdateMailingListInput, p9 as UpdateMailingListResponse, pa as UpdateMediaCollectionData, pb as UpdateMediaCollectionError, pc as UpdateMediaCollectionInput, pd as UpdateMediaCollectionResponse, pe as UpdateMediaItemData, pf as UpdateMediaItemError, pg as UpdateMediaItemInput, ph as UpdateMediaItemOrderData, pi as UpdateMediaItemOrderError, pj as UpdateMediaItemOrderInput, pk as UpdateMediaItemOrderResponse, pl as UpdateMediaItemOrderResponse2, pm as UpdateMediaItemResponse, pn as UpdateNoteInput, po as UpdateNoteOnEventData, pp as UpdateNoteOnEventError, pq as UpdateNoteOnEventResponse, pr as UpdateNoteOnLocationData, ps as UpdateNoteOnLocationError, pt as UpdateNoteOnLocationResponse, pu as UpdateNoteOnProfileData, pv as UpdateNoteOnProfileError, pw as UpdateNoteOnProfileResponse, px as UpdateNoteOrderInput, py as UpdateNoteOrderOnEventData, pz as UpdateNoteOrderOnEventError, pA as UpdateNoteOrderOnEventResponse, pB as UpdateNoteOrderOnLocationData, pC as UpdateNoteOrderOnLocationError, pD as UpdateNoteOrderOnLocationResponse, pE as UpdateNoteOrderOnProfileData, pF as UpdateNoteOrderOnProfileError, pG as UpdateNoteOrderOnProfileResponse, pH as UpdatePageData, pI as UpdatePageError, pJ as UpdatePageInput, pK as UpdatePageOrderData, pL as UpdatePageOrderError, pM as UpdatePageOrderInput, pN as UpdatePageOrderResponse, pO as UpdatePageResponse, pP as UpdatePageTagsData, pQ as UpdatePageTagsError, pR as UpdatePageTagsInput, pS as UpdatePageTagsResponse, pT as UpdateParentTagsData, pU as UpdateParentTagsError, pV as UpdateParentTagsInput, pW as UpdateParentTagsResponse, pX as UpdateProductData, pY as UpdateProductError, pZ as UpdateProductInput, p_ as UpdateProductOrderData, p$ as UpdateProductOrderError, q0 as UpdateProductOrderResponse, q1 as UpdateProductResponse, q2 as UpdateProductTagsData, q3 as UpdateProductTagsError, q4 as UpdateProductTagsInput, q5 as UpdateProductTagsResponse, q6 as UpdateProductVariantData, q7 as UpdateProductVariantError, q8 as UpdateProductVariantResponse, q9 as UpdateProfileData, qa as UpdateProfileError, qb as UpdateProfileInput, qc as UpdateProfileOrderOnEventData, qd as UpdateProfileOrderOnEventError, qe as UpdateProfileOrderOnEventResponse, qf as UpdateProfileOrderOnPageData, qg as UpdateProfileOrderOnPageError, qh as UpdateProfileOrderOnPageInput, qi as UpdateProfileOrderOnPageResponse, qj as UpdateProfileOrderOnProductData, qk as UpdateProfileOrderOnProductError, ql as UpdateProfileOrderOnProductInput, qm as UpdateProfileOrderOnProductResponse, qn as UpdateProfileResponse, qo as UpdateProfileTagsData, qp as UpdateProfileTagsError, qq as UpdateProfileTagsInput, qr as UpdateProfileTagsResponse, qs as UpdateRoleData, qt as UpdateRoleError, qu as UpdateRoleInput, qv as UpdateRoleResponse, qw as UpdateSiteData, qx as UpdateSiteError, qy as UpdateSiteInput, qz as UpdateSiteResponse, qA as UpdateTagData, qB as UpdateTagError, qC as UpdateTagInput, qD as UpdateTagResponse, qE as UpdateTicketData, qF as UpdateTicketError, qG as UpdateTicketInput, qH as UpdateTicketOnEventData, qI as UpdateTicketOnEventError, qJ as UpdateTicketOnEventInput, qK as UpdateTicketOnEventResponse, qL as UpdateTicketOrderOnEventData, qM as UpdateTicketOrderOnEventError, qN as UpdateTicketOrderOnEventResponse, qO as UpdateTicketResponse, qP as UpdateUserData, qQ as UpdateUserError, qR as UpdateUserInput, qS as UpdateUserOnEventData, qT as UpdateUserOnEventError, qU as UpdateUserOnEventInput, qV as UpdateUserOnEventResponse, qW as UpdateUserOnProfileData, qX as UpdateUserOnProfileError, qY as UpdateUserOnProfileInput, qZ as UpdateUserOnProfileResponse, q_ as UpdateUserResponse, q$ as UpdateUserTagsData, r0 as UpdateUserTagsError, r1 as UpdateUserTagsInput, r2 as UpdateUserTagsResponse, r3 as UpdateVariantInput, r4 as UpdateVariantOrderOnProductData, r5 as UpdateVariantOrderOnProductError, r6 as UpdateVariantOrderOnProductResponse, r7 as UpdateWebsiteData, r8 as UpdateWebsiteError, r9 as UpdateWebsiteInput, ra as UpdateWebsiteResponse, rb as UpdateWebsiteSettingsData, rc as UpdateWebsiteSettingsError, rd as UpdateWebsiteSettingsInput, re as UpdateWebsiteSettingsResponse, rf as UpdatedMediaItem, rg as User, rh as UserTagsResponse, ri as UsersListResponse, rj as VerifyDomainData, rk as VerifyDomainError, rl as VerifyDomainResponse, rm as VerifyMfaFactorData, rn as VerifyMfaFactorError, ro as VerifyMfaFactorResponse, rp as VerifyWebsiteDomainData, rq as VerifyWebsiteDomainError, rr as VerifyWebsiteDomainResponse, rs as WebSite, rt as Website, ru as WebsiteDomainStatus, rv as WebsiteLogoMediaItemUpload, rw as WebsiteTemplatesList, rx as bucket, ry as entityType, rz as kind, rA as kind2, rB as kind3, rC as liveStatus, rD as liveStatus2, rE as mode, rF as playbackPolicy, rG as publishState, rH as publishState2, rI as reason, rJ as recordType, rK as relationType, rL as status, rM as status2, rN as status3, rO as status4, rP as status5, rQ as status6, rR as type } from './types.gen-BCD-sYN_.mjs';
import { RequestOptions } from '@hey-api/client-fetch';

/**
 * This function will properly resolve content blocks that are localized.
 * It takes in the array of localized content and returns the proper content
 * to be used in your page.
 *
 * @category Utilities
 * @example
 * ```typescript
 * import { getEvent, getLocalizedContent } from "@venuecms/sdk";
 * import { ContentRender, type RenderNode } from "@/lib/utils/renderer";
 *
 * // let's assume we are looking at an event and want to show the locale-specific title of that event in english
 * const { data: event } = await getEvent({ slug });
 *
 *
 * // Use getLocalizedContent to retrieve all localized content in the correct locale
 * // typically you will pass a locale from your app (such as from a i18n library) but
 * // for clarity I am passing "en" explicitly to retrieve the english version
 * const { content } = getLocalizedContent(event.localizedContent, "en");
 *
 * // Render the content in english using the renderer
 * return (
 *   <div>
 *     <VenueContent classes={renderedStyles} content={content} />
 *   </div>
 * );
 * ```
 */
declare const getLocalizedContent: (localizedContent: Array<LocalizedContent> | undefined, locale: string) => {
    content: LocalizedContent;
    currentLocale: string;
};

declare const TypeMap: {
    site: string;
    customDomain: string;
};
declare const cache: <T = any>({ type, siteKey, params, fetch, disable, ttl, }: {
    type: keyof typeof TypeMap;
    siteKey?: string;
    params?: any[];
    fetch: () => Promise<any>;
    disable?: boolean;
    ttl?: number;
}) => Promise<T>;

/**
 * Allows you to pass in the siteKey and API key manually in case you want it to be dynamically set. If you don't use this function, the SDK will default to using process.env.VENUE_SITE_KEY and process.env.VENUE_API_KEY instead.
 * @category Configuration
 */
declare const setConfig: (params: {
    siteKey: string;
    options?: Partial<RequestOptions>;
}) => void;
/**
 * The siteKey the SDK is currently configured with, from {@link setConfig} or
 * `process.env.VENUE_SITE_KEY`.
 *
 * @category Configuration
 */
declare const getSiteKey: () => string;
/**
 * Runs `fn` against an explicit siteKey, restoring the configured one after.
 *
 * {@link setConfig} writes a module-level siteKey, so in a process serving more
 * than one site — one Next server behind several domains — the key a read uses
 * is whichever site configured itself most recently, not the one the request
 * belongs to. A caller that already knows which site it is reading for passes
 * it here instead of trusting that global.
 *
 * Safe despite the shared variable because the swap spans no await: every read
 * below puts the siteKey into its request synchronously and `fn` returns the
 * pending promise, so nothing else can run between the assignment and the read.
 * That also means `fn` must not await before it calls a read — pass the read
 * itself, not an async wrapper around it.
 *
 * @category Configuration
 * @example
 * ```typescript
 * const site = await withSiteKey("my-site", () => getSite());
 * ```
 */
declare const withSiteKey: <T>(key: string, fn: () => T) => T;
/**
 * Get the site configured via the siteKey
 *
 * @category Sites
 */
declare const getSite: () => Promise<({
    data: Site;
    error: undefined;
} | {
    data: undefined;
    error: unknown;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Get the siteKey and site id from a domain name.
 *
 * @category Sites
 * @example
 * ```typescript
 * // It should not include the 'https://' component.
 * import { getSiteKeyByDomain } from "@venuecms/sdk";
 * const { data: { siteKey, id } = await getSiteKeyByDomain({ domain: 'mywebsite.com' });
 * ```
 *
 */
declare const getSiteKeyByDomain: ({ domain }: {
    domain: string;
}) => Promise<any>;
/**
 * @category Sites
 */
declare const listSiteDomains: () => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: ListSiteDomainsResponse;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * @category Events
 */
declare const getEvents: (params?: GetEventsData["query"]) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: GetEventsResponse;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Retrieve data for a single event
 *
 * @category Events
 * @example
 * ```typescript
 * import { getEvent } from "@venuecms/sdk";
 * import { ContentRender, type RenderNode } from "@/lib/utils/renderer";
 *
 * const { data: event } = await getEvent({ slug });
 *
 * // If the event is not found, you should do something like a 404
 * if (!event) {
 *   notFound();
 * }
 * const { localizedContent, location, artists } = event;
 *
 * // Get the content in a localized form (usually locale is pulled from somewhere like your url params)
 * const { content } = getLocalizedContent(event.localizedContent, locale);
 *
 * // Render content for the event
 * return (
 *   <div>
 *     <VenueContent classes={renderedStyles} content={content} />
 *   </div>
 * );
 * ```
 */
declare const getEvent: (params: Omit<GetEventData["path"], "siteKey">) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: Event;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
declare const getEventDates: (params: GetEventDatesData["query"]) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: EventDates;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Get a list of all pages
 *
 * @category Pages
 */
declare const getPages: (params?: GetPagesData["query"]) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: GetPagesResponse;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Get a single page using the slug
 *
 * @category Pages
 */
declare const getPage: (params: Omit<GetPageData["path"], "siteKey">) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: GetPageResponse;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Get a list of all news items
 *
 * @category News
 */
declare const getNews: (params?: GetNewsData["query"]) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: GetNewsResponse;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Get a single news item using the slug
 *
 * @category News
 */
declare const getNewsArticle: (params: Omit<GetNewsArticleData["path"], "siteKey">) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: GetNewsArticleResponse;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * @category News
 */
declare const getNewsDates: (params: GetNewsDatesData["query"]) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: NewsDates;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Get a list of profiles
 *
 * @category Profiles
 */
declare const getProfiles: (params?: GetProfilesData["query"]) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: GetProfilesResponse;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Get a profile
 *
 * @category Profiles
 */
declare const getProfile: (params: Omit<GetProfileData["path"], "siteKey">) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: Profile;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Get a listing of events for a profile
 * @category Profiles
 */
declare const getProfileEvents: (params: Omit<GetProfileEventsData["path"], "siteKey"> & GetProfileEventsData["query"]) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: GetProfileEventsResponse;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Get a listing of products for a profile
 * @category Profiles
 */
declare const getProfileProducts: (params: Omit<GetProfileProductsData["path"], "siteKey"> & GetProfileProductsData["query"]) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: GetProfileProductsResponse;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Get a listing of products
 * @category Products
 */
declare const getProducts: (params: GetProductsData["query"]) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: GetProductsResponse;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Get a product
 *
 * @category Products
 */
declare const getProduct: (params: Omit<GetProductData["path"], "siteKey">) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: Product;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Get a listing of tags in use
 * @category Tags
 */
declare const getTags: (params: GetTagsData["query"]) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: GetTagsResponse;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;
/**
 * Search a site for all content types
 *
 * @category Sites
 */
declare const searchSite: (params: SearchSiteData["query"]) => Promise<({
    data: undefined;
    error: unknown;
} | {
    data: SearchSiteResults;
    error: undefined;
}) & {
    request: Request;
    response: Response;
}>;

export { Event, EventDates, GetEventData, GetEventDatesData, GetEventsData, GetEventsResponse, GetNewsArticleData, GetNewsArticleResponse, GetNewsData, GetNewsDatesData, GetNewsResponse, GetPageData, GetPageResponse, GetPagesData, GetPagesResponse, GetProductData, GetProductsData, GetProductsResponse, GetProfileData, GetProfileEventsData, GetProfileEventsResponse, GetProfileProductsData, GetProfileProductsResponse, GetProfilesData, GetProfilesResponse, GetTagsData, GetTagsResponse, ListSiteDomainsResponse, LocalizedContent, NewsDates, Product, Profile, SearchSiteData, SearchSiteResults, Site, cache, getEvent, getEventDates, getEvents, getLocalizedContent, getNews, getNewsArticle, getNewsDates, getPage, getPages, getProduct, getProducts, getProfile, getProfileEvents, getProfileProducts, getProfiles, getSite, getSiteKey, getSiteKeyByDomain, getTags, listSiteDomains, searchSite, setConfig, withSiteKey };
