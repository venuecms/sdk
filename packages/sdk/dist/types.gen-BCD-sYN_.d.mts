type AccessRole = {
    id: string;
    name: (string) | null;
};
type AccessZonesResponse = {
    zones: Array<(string)>;
};
type AddDomainInput = {
    domain: string;
};
type AddDomainResponse = {
    domain: string;
    records: Array<DnsRecord>;
};
type AddEventImageResponse = {
    [key: string]: unknown;
};
type AddImageResponse = {
    [key: string]: unknown;
};
type AddImageToNoteInput = {
    fileName: string;
    mimeType: string;
    size: number;
    contentHash?: string;
    metadata?: {
        [key: string]: unknown;
    };
    isMainImage?: boolean;
    title?: string;
    caption?: string;
    credit?: string;
    altText?: string;
};
type AddImageToNoteResponse = {
    uploadUrl: (string) | null;
    url?: (string) | null;
};
type AddImageToUserInput = {
    fileName: string;
    mimeType: string;
    size: number;
    contentHash?: string;
    metadata?: {
        [key: string]: unknown;
    };
    title?: string;
    caption?: string;
    credit?: string;
    altText?: string;
    isMainImage?: boolean;
};
type AddLocaleInput = {
    locale: string;
};
type AddLocaleToEventInput = {
    locale: string;
};
type AddLocaleToLocationInput = {
    locale: string;
};
type AddLocaleToPageInput = {
    locale: string;
};
type AddLocaleToProductInput = {
    locale: string;
};
type AddLocaleToProfileInput = {
    locale: string;
};
type AddMailingListImageResponse = {
    uploadUrl: (string) | null;
    url: string;
    mailingList: MailingList;
};
type AddMediaItemToCollectionInput = {
    mediaItemId: string;
};
type AddPageImageResponse = {
    [key: string]: unknown;
};
type AddParentToPageInput = {
    parentId: string;
};
type AddProductImageResponse = {
    [key: string]: unknown;
};
type AddProfileToEventInput = {
    profileId: string;
};
type AddProfileToPageInput = {
    profileId: string;
};
type AddProfileToProductInput = {
    profileId: string;
};
type AddRoleToMediaCollectionInput = {
    roleId: string;
};
type AddRoleToMediaItemInput = {
    roleId: string;
};
type AddRoleToPageInput = {
    roleId: string;
};
type AddRoleToUserInput = {
    roleId: string;
};
type AddSiteImageResponse = {
    [key: string]: unknown;
};
type AddSiteLocaleInput = {
    locale: string;
};
type AddUserToEventInput = {
    userId: string;
};
type AddUserToProfileInput = {
    userId: string;
};
type AddWebsiteLogoResponse = {
    [key: string]: unknown;
};
type AtprotoOauthDisconnectResponse = {
    success: boolean;
};
type AtprotoOauthStartInput = {
    /**
     * ATproto handle or DID to start OAuth for
     */
    handle?: string;
};
type AtprotoOauthStartResponse = {
    authorizeUrl: string;
};
type AtprotoOauthStatusResponse = {
    connected: boolean;
    did: (string) | null;
    handle: (string) | null;
    pdsUrl: (string) | null;
    needsReauth: boolean;
};
type AtprotoSettingsInput = {
    publishEnabled: boolean;
};
type AtprotoSettingsResponse = {
    publishEnabled: boolean;
};
type AttacheventsToTagInput = {
    eventId: string;
};
type AttachLocationToEventInput = {
    locationId: string;
};
type AttachpagesToTagInput = {
    pageId: string;
};
type AttachproductsToTagInput = {
    productId: string;
};
type AttachprofilesToTagInput = {
    profileId: string;
};
type AttachTagRelationResponse = {
    record: {
        [key: string]: unknown;
    };
};
type AttachTicketToEventInput = {
    ticketId: string;
};
type BatchEmail = {
    id: string;
    to: string;
    subject: (string) | null;
    status: 'PENDING' | 'SENT' | 'DELIVERED' | 'BOUNCED' | 'FAILED';
    createdAt: string;
    sentAt: (string) | null;
    errorMsg: (string) | null;
};
type status = 'PENDING' | 'SENT' | 'DELIVERED' | 'BOUNCED' | 'FAILED';
type BatchPagination = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};
type BatchSendOutcome = BatchSendResult | QueuedBatchResult;
type BatchSendResult = {
    batchId: string;
    status: 'COMPLETED';
    totalCount: number;
    sentCount: number;
    failedCount: number;
    results: Array<{
        emailId: string;
        to: string;
        status: 'PENDING' | 'SENT' | 'DELIVERED' | 'BOUNCED' | 'FAILED';
        resendId?: string;
        error?: string;
    }>;
};
type status2 = 'COMPLETED';
type BustCacheResponse = {
    results?: Array<{
        key: string;
        status: number;
    }>;
    error?: string;
};
type CreateDraftBatchInput = {
    name?: string;
    templateKey?: string;
    subject?: string;
    localizedContent?: Array<EmailBatchContent>;
    pageId?: string;
    recipients?: Array<Recipient>;
    audience?: EmailAudience;
};
type CreateEventInput = {
    title?: string;
    startDate?: string;
    endDate?: string;
    content?: string;
    locale?: string;
};
type CreateLivestreamInput = {
    title?: string;
    roleIds?: Array<(string)>;
};
type CreateLocationInput = {
    [key: string]: unknown;
};
type CreateMailingListInput = {
    name: string;
    description?: (string) | null;
    color?: (string) | null;
    filter: MailingListFilter;
};
type CreateMediaCollectionInput = {
    name: string;
    description?: string;
    entityType?: 'event' | 'profile' | 'page' | 'location' | 'product';
    entityId?: string;
};
type entityType = 'event' | 'profile' | 'page' | 'location' | 'product';
type CreatePageInput = {
    parentId?: string;
    date?: string;
    type?: 'CONTENT' | 'NEWS' | 'NEWSLIST' | 'EVENTLIST' | 'PROFILELIST' | 'PRODUCTLIST' | 'EMAIL' | 'LINK';
};
type type = 'CONTENT' | 'NEWS' | 'NEWSLIST' | 'EVENTLIST' | 'PROFILELIST' | 'PRODUCTLIST' | 'EMAIL' | 'LINK';
type CreateProfileInput = {
    title?: string;
    content?: string;
    shortContent?: string;
    eventId?: string;
};
type CreateRoleInput = {
    name: string;
    description?: (string) | null;
    access?: RoleAccessInput;
};
type CreateSimulcastTargetInput = {
    label: string;
    rtmpUrl: string;
    streamKey: string;
    ephemeral?: boolean;
};
type CreateSiteApiKeyInput = {
    name: string;
};
type CreateSiteApiKeyResponse = {
    key: string;
    record: SiteApiKey;
};
type CreateTagInput = {
    tag: string;
};
type CreateTicketInput = {
    name?: string;
    price?: (number) | null;
    currency?: (string) | null;
    localizedContent?: Array<{
        locale: string;
        title?: (string) | null;
        content?: (string) | null;
    }>;
    roleIds?: Array<(string)>;
};
type CreateUserInput = {
    email: string;
    name?: string;
};
type CustomSchemaData = {
    data?: unknown;
    customSchemaId?: (string) | null;
};
type DeleteResponse = {
    ok: boolean;
};
type DetachMediaItemInput = {
    entityType: 'event' | 'profile' | 'page' | 'location' | 'product';
    entityId: string;
    mediaItemId: string;
};
type DetachMediaItemResponse = {
    success: boolean;
};
type DnsRecord = {
    type: string;
    name: string;
    value: string;
    ttl?: string;
    priority?: number;
    status?: string;
};
type DomainStatus = {
    verified: boolean;
    status?: string;
    records?: Array<DnsRecord>;
} | null;
type DraftBatchResult = {
    batchId: string;
    status: 'DRAFT';
    recipientCount: number;
};
type status3 = 'DRAFT';
type Email = {
    id: string;
    siteId: string;
    batchId: string;
    createdAt: string;
    to: string;
    from: (string) | null;
    subject: (string) | null;
    templateKey: (string) | null;
    status: 'PENDING' | 'SENT' | 'DELIVERED' | 'BOUNCED' | 'FAILED';
    sentAt: (string) | null;
    resendId: (string) | null;
    errorMsg: (string) | null;
    batch: {
        id: string;
        name: (string) | null;
    } | null;
};
type EmailAudience = {
    tagIds?: Array<(string)>;
    roleIds?: Array<(string)>;
    marketingOptIn?: boolean;
    createdAfter?: string;
    createdBefore?: string;
    mailingListIds?: Array<(string)>;
    userIds?: Array<(string)>;
} | null;
type EmailAudienceCount = {
    count: number;
    max: number;
    maxIds: number;
};
type EmailAudienceMember = {
    id: string;
    name: (string) | null;
    email: string;
};
type EmailAudiencePeople = {
    members: Array<EmailAudienceMember>;
    hasMore: boolean;
};
type EmailAudiencePreview = {
    members: Array<EmailAudienceMember>;
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
};
type EmailBatch = {
    id: string;
    siteId: string;
    createdAt: string;
    name: (string) | null;
    templateKey: (string) | null;
    subject: (string) | null;
    status: 'DRAFT' | 'SENDING' | 'COMPLETED' | 'FAILED';
    totalCount: number;
    sentCount: number;
    failedCount: number;
    openedCount: number;
    clickedCount: number;
    sentAt: (string) | null;
    completedAt: (string) | null;
    scheduledAt?: (string) | null;
    failureReason?: (string) | null;
    audience?: EmailAudience;
    pageId?: (string) | null;
};
type status4 = 'DRAFT' | 'SENDING' | 'COMPLETED' | 'FAILED';
type EmailBatchContent = {
    locale: string;
    title?: (string) | null;
    content?: (string) | null;
    contentJSON?: unknown;
};
type EmailBatchDetail = EmailBatch & {
    recipients?: Array<Recipient>;
    emails?: Array<BatchEmail>;
    localizedContent: Array<(EmailBatchContent & {
        id: string;
    })>;
};
type EmailBatchesResponse = {
    batches: Array<EmailBatch>;
    pagination: BatchPagination;
};
type EmailBatchPreview = {
    html: string;
    subject?: string;
};
type EmailConfig = {
    id: string;
    siteId: string;
    fromEmail: (string) | null;
    fromName: (string) | null;
    replyToEmail: (string) | null;
    customDomain: (string) | null;
    domainVerified: boolean;
    signupsEnabled: boolean;
    createdAt: string;
    updatedAt: string;
} | null;
type EmailConfigInput = {
    fromEmail?: (string) | null;
    fromName?: (string) | null;
    replyToEmail?: (string) | null;
    signupsEnabled?: boolean;
};
type EmailMailingListCount = {
    mailingListId: string;
    count: (number) | null;
    reason?: string;
};
type EmailMailingListCounts = {
    counts: Array<EmailMailingListCount>;
};
type EmailRecordAudience = {
    tagIds?: Array<(string)>;
    roleIds?: Array<(string)>;
    marketingOptIn?: boolean;
    createdAfter?: string;
    createdBefore?: string;
    mailingListIds?: Array<(string)>;
    userIds?: Array<(string)>;
} | null;
type EmailRecordAudienceResponse = {
    audience: EmailRecordAudience;
};
type EmailRecordTestSendInput = {
    email: string;
};
type EmailSendHistory = {
    bucket: 'day' | 'month';
    points: Array<EmailSendHistoryPoint>;
    totals: {
        sent: number;
        opened: number;
        clicked: number;
    };
};
type bucket = 'day' | 'month';
type EmailSendHistoryPoint = {
    date: string;
    sent: number;
    opened: number;
    clicked: number;
};
type EmailsResponse = {
    emails: Array<Email>;
    pagination: Pagination;
};
type EmailStats = {
    total: number;
    byStatus: {
        [key: string]: (number);
    };
    period: {
        days: number;
        since: string;
    };
};
type EmailUsage = {
    used: number;
    limit: number;
    remaining: number;
    periodStart: string;
    periodEnd: string;
    packages: {
        used: number;
        limit: number;
        remaining: number;
        periodStart: string;
        periodEnd: string;
    } | null;
};
type EntityMediaCount = {
    count: number;
};
type EntityMediaItems = {
    records: Array<{
        mediaItemId: string;
        mediaItem?: unknown;
    }>;
    count: number;
};
type Event = {
    id: string;
    siteId: string;
    description?: (string) | null;
    slug: string;
    image?: MediaItem;
    startDate: (string);
    endDate: (string);
    hasTime: boolean;
    publishState: 'DRAFT' | 'REQUEST' | 'PUBLISHED' | 'CANCELLED';
    location?: LocationSlim;
    artists: Array<{
        profile: ProfileSlim;
    }>;
    tickets?: Array<TicketOnEvent>;
    tags?: Array<Tag>;
    custom?: Array<CustomSchemaData>;
    localizedContent: Array<LocalizedContent>;
    relations?: EventRelations;
    jsonLd?: {
        [key: string]: unknown;
    } | null;
    ogImageUrl?: (string) | null;
};
type publishState = 'DRAFT' | 'REQUEST' | 'PUBLISHED' | 'CANCELLED';
type EventChildOrderInput = {
    upperNeighbor?: (string) | null;
};
type EventDates = {
    /**
     * Array of unique event dates. Format depends on interval: day (YYYY-MM-DD), month (YYYY-MM), or year (YYYY)
     */
    dates: Array<(string)>;
    /**
     * Array of unique years that have events
     */
    years: Array<(number)>;
};
type EventMediaItemUpload = {
    fileName: string;
    mimeType: string;
    size: number;
    contentHash?: string;
    metadata?: {
        width: number;
        height: number;
    };
    isMainImage?: boolean;
};
type EventNote = {
    id: string;
};
type EventNoteOk = {
    success: boolean;
};
type EventNoteOrderOk = {
    success: boolean;
};
type EventNotesResponse = {
    records: Array<EventNote>;
};
type EventProfiles = {
    artists: Array<unknown>;
};
type EventRecord = {
    id: string;
    siteId: string;
};
type EventReference = {
    id: string;
    slug: string;
    publishState?: string;
    startDate?: (string) | null;
    endDate?: (string) | null;
    localizedContent: Array<LocalizedContent>;
    image?: (MediaItem & unknown);
};
type EventRelationInput = {
    relationType: 'CHILD_OF';
    sourceId?: string;
    targetId?: string;
};
type relationType = 'CHILD_OF';
type EventRelations = {
    parents?: Array<EventReference>;
    children?: Array<EventReference>;
};
type EventTagsResponse = {
    records: Array<{
        [key: string]: unknown;
    }>;
};
type GoogleOauthDisconnectResponse = {
    success: boolean;
};
type GoogleOauthStartResponse = {
    authorizeUrl: string;
};
type GoogleOauthStatusResponse = {
    connected: boolean;
    channelId: (string) | null;
    channelTitle: (string) | null;
    needsReauth: boolean;
};
type ImageDescription = {
    description: (string) | null;
};
type ImageDescriptionInput = {
    imageUrl: string;
};
type ImportUsersInput = {
    entries: Array<{
        email: string;
        name?: string;
    }>;
    tagIds?: Array<(string)>;
    roleIds?: Array<(string)>;
    marketingEmailOptIn?: boolean;
};
type ImportUsersResult = {
    created: Array<{
        id: string;
        email: string;
    }>;
    skipped: Array<{
        email: string;
        reason: 'exists' | 'duplicate';
    }>;
    incomplete?: boolean;
};
type LinkPreview = {
    url: string;
    meta?: {
        title?: string;
        description?: string;
        author?: string;
        site?: string;
    };
    html?: string;
    thumbnail_url?: string;
    provider_name?: string;
    provider_url?: string;
    error?: string;
};
type LivestreamResponse = {
    mediaItem?: unknown;
    streamKey: string;
    rtmpUrl: string;
    playbackPolicy: 'public' | 'signed';
    muxLiveStreamId: string;
    muxPlaybackId: string;
    liveStatus?: 'idle' | 'active' | 'disabled';
};
type playbackPolicy = 'public' | 'signed';
type liveStatus = 'idle' | 'active' | 'disabled';
type LocalizedContent = {
    siteId: string;
    locale: string;
    title?: (string) | null;
    content?: (string) | null;
    shortContent?: (string) | null;
    extraContent?: (string) | null;
    excerpt?: (string) | null;
    metaTitle?: (string) | null;
    metaDescription?: (string) | null;
    keywords?: (string) | null;
    contentJSON?: {
        [key: string]: unknown;
    } | null;
};
type Location = {
    id: string;
    siteId: string;
};
type LocationMediaItemUpload = {
    fileName: string;
    mimeType: string;
    size: number;
    contentHash?: string;
    metadata?: {
        width: number;
        height: number;
    };
    isMainImage?: boolean;
};
type LocationNotesResponse = {
    records: Array<{
        id: string;
    }>;
};
type LocationSlim = {
    siteId: string;
    image?: MediaItem;
    address?: (string) | null;
    address2?: (string) | null;
    state?: (string) | null;
    region?: (string) | null;
    city?: (string) | null;
    zipCode?: (string) | null;
    country?: (string) | null;
    externalLink?: (string) | null;
    mapLink?: (string) | null;
    lat?: (number) | null;
    lng?: (number) | null;
    tags?: Array<Tag>;
    localizedContent: Array<LocalizedContent>;
    isDefault?: boolean;
};
type LocationsListResponse = {
    records: Array<Location>;
    count: number;
};
type LocationTagsResponse = {
    records: Array<{
        [key: string]: unknown;
    }>;
};
type MailingList = {
    id: string;
    name: string;
    description: (string) | null;
    color: (string) | null;
    image: MailingListImage;
    filter: MailingListFilter;
    createdAt: string;
    updatedAt: string;
};
type MailingListFilter = {
    tagIds?: Array<(string)>;
    roleIds?: Array<(string)>;
    marketingOptIn?: boolean;
    createdAfter?: string;
    createdBefore?: string;
};
type MailingListImage = {
    id: string;
    url: (string) | null;
    mimeType: (string) | null;
    altText: (string) | null;
    width: (number) | null;
    height: (number) | null;
    metadata?: unknown;
} | null;
type MailingListMediaItemUpload = {
    fileName: string;
    mimeType: string;
    size: number;
    contentHash?: string;
    metadata?: {
        width: number;
        height: number;
    };
    isMainImage?: boolean;
};
type MailingListsResponse = {
    mailingLists: Array<MailingList>;
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
};
type MediaCollection = {
    id: string;
    siteId: string;
    name: string;
    description: (string) | null;
    entityType: (string) | null;
    entityId: (string) | null;
    createdAt: string;
    updatedAt: string;
    items?: Array<{
        mediaItemId: string;
        collectionId: string;
        order: number;
        mediaItem?: unknown;
    }>;
    roles?: Array<MediaCollectionRole>;
};
type MediaCollectionRole = {
    mediaCollectionId: string;
    accessRoleId: string;
    accessRole: {
        id: string;
        name: (string) | null;
    };
};
type MediaDownload = {
    id: string;
    label: string;
    kind: 'rendition' | 'original';
    ext: string;
    status: 'ready' | 'preparing' | 'errored' | 'unavailable';
    url: (string) | null;
    width?: number;
    height?: number;
    filesize?: number;
};
type kind = 'rendition' | 'original';
type status5 = 'ready' | 'preparing' | 'errored' | 'unavailable';
type MediaDownloads = {
    downloads: Array<MediaDownload>;
};
type MediaEmbed = {
    html: string;
    src: string;
    playbackId: string;
    kind: 'audio' | 'video';
    aspectRatio?: number;
    height?: number;
};
type kind2 = 'audio' | 'video';
type MediaItem = {
    id: string;
    siteId: string;
    uploaded: boolean;
    inline: boolean;
    url?: (string) | null;
    mimeType?: (string) | null;
    size: string;
    width?: (number) | null;
    height?: (number) | null;
    duration?: (number) | null;
    metadata?: {
        [key: string]: unknown;
    } | null;
    title?: (string) | null;
    caption?: (string) | null;
    credit?: (string) | null;
    altText?: (string) | null;
};
type MediaItemRole = {
    mediaItemId: string;
    accessRoleId: string;
    accessRole: {
        id: string;
        name: (string) | null;
    };
};
type MediaItemUpload = {
    fileName?: string;
    mimeType?: string;
    size?: number;
    isMainImage?: boolean;
};
type MediaOriginalDownload = {
    original: MediaDownload;
};
type MediaShare = {
    url: string;
    embedHtml: string;
    kind: 'video' | 'audio' | 'image' | 'file';
};
type kind3 = 'video' | 'audio' | 'image' | 'file';
type MembershipSubscriber = {
    id: string;
    siteId: string;
};
type MembershipTier = {
    id: string;
    siteId: string;
};
type MetaOauthDisconnectResponse = {
    success: boolean;
};
type MetaOauthStartResponse = {
    authorizeUrl: string;
};
type MetaOauthStatusResponse = {
    connected: boolean;
    pageId: (string) | null;
    pageName: (string) | null;
    needsReauth: boolean;
};
type MfaEnroll = {
    factorId: string;
    qrCode: string;
    secret: string;
    uri: string;
};
type MfaEnrollInput = {
    friendlyName?: string;
};
type MfaFactorsList = {
    records: Array<{
        id: string;
        friendlyName: (string) | null;
        factorType: string;
        status: string;
    }>;
    count: number;
};
type MfaOk = {
    success: boolean;
};
type MfaUnenrollInput = {
    factorId: string;
};
type MfaVerifyInput = {
    factorId: string;
    code: string;
};
type NewsDates = {
    /**
     * Array of unique news dates. Format depends on interval: day (YYYY-MM-DD), month (YYYY-MM), or year (YYYY)
     */
    dates: Array<(string)>;
    /**
     * Array of unique years that have news articles
     */
    years: Array<(number)>;
};
type Note = {
    id: string;
};
type Ok = {
    success: boolean;
};
type OkRecord = {
    ok: boolean;
};
type Page = {
    id: string;
    order: number;
    slug: string;
    featured: boolean;
    featuredExpiration?: (string | unknown);
    date?: (string | unknown);
    type: 'CONTENT' | 'NEWS' | 'NEWSLIST' | 'EVENTLIST' | 'PROFILELIST' | 'PRODUCTLIST' | 'EMAIL' | 'LINK';
    linkUrl?: (string) | null;
    openInNewTab: boolean;
    parentId?: (string) | null;
    siteId: string;
    image?: MediaItem;
    parent?: {
        id: string;
        siteId: string;
        createdAt: string;
        updatedAt: string;
        recordType: 'SOURCE' | 'PUBLISHED' | 'REVISION';
        revisionId?: (number) | null;
        publishState: 'DRAFT' | 'REQUEST' | 'PUBLISHED' | 'CANCELLED';
        source?: (string) | null;
        publishedId?: (string) | null;
        dirty: boolean;
        order: number;
        visible: boolean;
        slug: string;
        featured: boolean;
        featuredExpiration?: (string) | null;
        date?: (string) | null;
        type: 'CONTENT' | 'NEWS' | 'NEWSLIST' | 'EVENTLIST' | 'PROFILELIST' | 'PRODUCTLIST' | 'EMAIL' | 'LINK';
        linkUrl?: (string) | null;
        openInNewTab: boolean;
        imageId?: (string) | null;
        userId?: (string) | null;
        parentId?: (string) | null;
    };
    fullPath?: (string) | null;
    roles: Array<{
        pageId: string;
        accessRoleId: string;
    }>;
    custom?: Array<CustomSchemaData>;
    tags?: Array<Tag>;
    localizedContent: Array<LocalizedContent>;
    artists?: Array<{
        profile: ProfileSlim;
    }>;
};
type recordType = 'SOURCE' | 'PUBLISHED' | 'REVISION';
type PageMediaItemUpload = {
    fileName: string;
    mimeType: string;
    size: number;
    contentHash?: string;
    metadata?: {
        width: number;
        height: number;
    };
    isMainImage?: boolean;
};
type PagesListResponse = {
    records: Array<(Page & {
        id: string;
        siteId: string;
    })>;
    count: number;
};
type PageTagsResponse = {
    records: Array<{
        [key: string]: unknown;
    }>;
};
type Pagination = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};
type PlaybackToken = {
    token: (string) | null;
};
type Product = {
    siteId: string;
    slug: string;
    order: number;
    featured: boolean;
    featuredExpiration?: (string | unknown);
    author: string;
    tags?: Array<Tag>;
    image?: MediaItem;
    localizedContent: Array<LocalizedContent>;
    artists: Array<{
        profile: ProfileSlim;
    }>;
    variants?: Array<ProductVariant>;
    custom?: Array<CustomSchemaData>;
};
type ProductMediaItemUpload = {
    fileName: string;
    mimeType: string;
    size: number;
    isMainImage?: boolean;
    contentHash?: string;
    metadata?: {
        width: number;
        height: number;
    };
};
type ProductsListResponse = {
    records: Array<(Product & {
        id: string;
        siteId: string;
    })>;
    count: number;
};
type ProductTagsResponse = {
    records: Array<{
        [key: string]: unknown;
    }>;
};
type ProductVariant = {
    id: string;
    siteId: string;
    order: number;
    price: number;
    currency?: (string) | null;
    quantity: number;
    externalLink?: (string) | null;
    catalogID?: (string) | null;
    publicationDate?: (string | unknown);
    productTypeId?: (string) | null;
    productId?: (string) | null;
    image?: (MediaItem & unknown);
    productType?: {
        id: string;
        type: string;
    } | null;
};
type Profile = {
    siteId: string;
    slug: string;
    tags?: Array<Tag>;
    image?: MediaItem;
    localizedContent: Array<LocalizedContent>;
    custom?: Array<CustomSchemaData>;
};
type ProfileConnectedRecords = {
    records: Array<{
        [key: string]: unknown;
    }>;
};
type ProfileMediaItemUpload = {
    fileName: string;
    mimeType: string;
    size: number;
    contentHash?: string;
    metadata?: {
        width: number;
        height: number;
    };
    isMainImage?: boolean;
};
type ProfilePreview = {
    siteId: string;
    slug: string;
    tags?: Array<Tag>;
    image?: MediaItem;
    localizedContent: Array<LocalizedContent>;
    custom?: Array<CustomSchemaData>;
};
type ProfileSlim = {
    siteId: string;
    slug: string;
    tags?: Array<Tag>;
    image?: MediaItem;
    localizedContent: Array<LocalizedContent>;
    custom?: Array<CustomSchemaData>;
};
type ProfilesListResponse = {
    records: Array<(Profile & {
        id: string;
        siteId: string;
    })>;
    count: number;
};
type ProfileTagsResponse = {
    records: Array<{
        [key: string]: unknown;
    }>;
};
type PublicAuthRefusal = {
    error: string;
    reason: 'no_session' | 'not_on_site';
};
type reason = 'no_session' | 'not_on_site';
type PublicLinkPreview = {
    url: string;
    meta?: {
        title?: string;
        description?: string;
        author?: string;
        site?: string;
    };
    html?: string;
    thumbnail_url?: string;
    provider_name?: string;
    provider_url?: string;
    error?: string;
};
type PublicSession = {
    name: (string) | null;
    roles: Array<{
        id: string;
        name: string;
        access: {
            [key: string]: (number);
        };
    }>;
};
type PublishState = {
    publishState?: unknown;
};
type PublishStateResponse = {
    publishState: 'DRAFT' | 'REQUEST' | 'PUBLISHED' | 'CANCELLED';
};
type QueuedBatchResult = {
    batchId: string;
    status: 'QUEUED';
    totalCount: number;
};
type status6 = 'QUEUED';
type Recipient = {
    email: string;
    subject?: string;
    locale?: string;
    variables?: {
        [key: string]: unknown;
    };
    metadata?: {
        [key: string]: unknown;
    };
};
type RemoveEventImageInput = {
    isMainImage?: boolean;
    id?: string;
};
type RemoveLocationImageInput = {
    isMainImage?: boolean;
};
type RemovePageImageInput = {
    isMainImage?: boolean;
};
type RemoveProductImageInput = {
    isMainImage?: boolean;
};
type RemoveProfileImageInput = {
    isMainImage?: boolean;
};
type RemoveRoleFromPageResponse = {
    ok: boolean;
    updatedAt: string;
};
type ReorderMediaCollectionItemInput = {
    mediaItemId: string;
    upperNeighbor: (string) | null;
};
type ReorderProductInput = {
    upperNeighbor: (string) | null;
};
type ReorderVariantInput = {
    variantId: string;
    upperNeighbor?: string;
};
type RoleAccessInput = {
    [key: string]: (number);
};
type RoleMember = {
    id: string;
    name: (string) | null;
    email: (string) | null;
    image: {
        url: (string) | null;
    } | null;
};
type RoleMembersListResponse = {
    records: Array<RoleMember>;
    count: number;
};
type RolesListResponse = {
    records: Array<AccessRole>;
    count: number;
};
type RoleVocabularyResponse = {
    records: Array<{
        id: string;
        name: string;
        description: (string) | null;
    }>;
    count: number;
};
type SaveEmailRecordAudienceInput = {
    audience: EmailRecordAudience;
};
type SearchAllSiteResults = {
    records: Array<{
        id: string;
        type: 'event' | 'page' | 'profile' | 'product';
        slug: string;
        siteId: string;
        image?: (MediaItem & unknown);
        localizedContent: Array<{
            locale: string;
            title?: (string) | null;
            shortContent?: (string) | null;
            content?: (string) | null;
        }>;
        startDate?: (string) | null;
        endDate?: (string) | null;
        similarity: number;
    }>;
};
type SearchSiteResults = {
    events: Array<{
        id: string;
        image?: (MediaItem & unknown);
        localizedContent: Array<{
            locale: string;
            title?: (string) | null;
            shortContent?: (string) | null;
            content?: (string) | null;
        }>;
        siteId: string;
        slug: string;
    }>;
    pages: Array<{
        id: string;
        image?: (MediaItem & unknown);
        localizedContent: Array<{
            locale: string;
            title?: (string) | null;
            shortContent?: (string) | null;
            content?: (string) | null;
        }>;
        siteId: string;
        slug: string;
    }>;
    profiles: Array<{
        id: string;
        image?: (MediaItem & unknown);
        localizedContent: Array<{
            locale: string;
            title?: (string) | null;
            shortContent?: (string) | null;
            content?: (string) | null;
        }>;
        siteId: string;
        slug: string;
    }>;
    products: Array<{
        id: string;
        image?: (MediaItem & unknown);
        localizedContent: Array<{
            locale: string;
            title?: (string) | null;
            shortContent?: (string) | null;
            content?: (string) | null;
        }>;
        siteId: string;
        slug: string;
    }>;
};
type SetOwnerForProfileInput = {
    userId: string;
};
type SimulcastTarget = {
    id: string;
    mediaItemId: string;
    label: string;
    rtmpUrl: string;
    ephemeral: boolean;
    muxSimulcastTargetId: (string) | null;
    createdAt: string;
    updatedAt: string;
};
type SimulcastTargetList = {
    records: Array<SimulcastTarget>;
};
type Site = {
    id: string;
    name?: (string) | null;
    description?: (string) | null;
    defaultLocale?: (string) | null;
    timeZone?: (string) | null;
    image?: MediaItem;
    settings: SiteSettings;
    webSites?: Array<WebSite>;
};
type SiteApiKey = {
    id: string;
    name: string;
    keyPrefix: string;
    createdAt: string;
    lastUsedAt: (string) | null;
};
type SiteApiKeysListResponse = {
    records: Array<SiteApiKey>;
    count: number;
};
type SiteApiKeySuccess = {
    success: boolean;
};
type SiteMediaItemUpload = {
    fileName: string;
    mimeType: string;
    size: number;
    contentHash?: string;
    metadata?: {
        width: number;
        height: number;
    };
    isMainImage?: boolean;
};
type SiteSettings = {
    locale?: {
        default: string;
        supported: Array<(string)>;
    };
    defaults?: {
        currency?: string;
        event?: {
            location?: string;
        };
    };
    publicSite?: {
        baseUrl?: string;
        template?: {
            id?: string;
            config?: {
                [key: string]: unknown;
            };
            schema?: {
                [key: string]: unknown;
            };
        };
    };
};
type StopLivestreamResponse = {
    mediaItem?: unknown;
    liveStatus: 'idle' | 'active' | 'disabled' | 'completed';
};
type liveStatus2 = 'idle' | 'active' | 'disabled' | 'completed';
type StripeConnectDisconnectSuccess = {
    success: boolean;
};
type Tag = {
    tagId: string;
    tag: {
        id: string;
        siteId: string;
        title: string;
        internal?: boolean;
        parentTags?: Array<{
            tagId: string;
            parentTagId: string;
            createdAt: (string);
            parentTag: {
                id: string;
                siteId: string;
                title: string;
                internal?: boolean;
            };
        }>;
    };
};
type TagGraphListResponse = {
    records: Array<{
        [key: string]: unknown;
    }>;
};
type TagItemResponse = {
    record: (Tag & {
        id: string;
        title: string;
        siteId: string;
        internal: boolean;
    });
};
type TagListItem = {
    id: string;
    siteId: string;
    title: string;
    internal?: boolean;
    parentTags?: Array<{
        tagId: string;
        parentTagId: string;
        createdAt: (string);
        parentTag: {
            id: string;
            siteId: string;
            title: string;
            internal?: boolean;
        };
    }>;
};
type TagRelationsResponse = {
    records: {
        [key: string]: unknown;
    };
};
type TagsListResponse = {
    records: Array<{
        tag: {
            id: string;
            title: string;
            siteId: string;
        };
    }>;
    count: number;
};
type Ticket = {
    id: string;
    siteId: string;
};
type TicketOnEvent = {
    name: string;
    price: number;
    externalLink?: (string) | null;
    currency?: (string) | null;
    roles: Array<unknown>;
    localizedContent?: Array<LocalizedContent>;
    order?: number;
};
type TicketOnEventRecord = {
    ticketId: string;
    eventId: string;
};
type TicketRecordResponse = {
    records: Ticket;
};
type TicketsListResponse = {
    records: Array<Ticket>;
    count: number;
};
type TranslatedContent = {
    content?: unknown;
};
type TranslateInput = {
    id: string;
    from: string;
    to: string;
};
type TranslateWebsiteInput = {
    from: string;
    to: string;
};
type Translation = {
    translatedText: (string) | null;
};
type UnpublishEventInput = {
    publishState?: 'DRAFT' | 'CANCELLED';
};
type publishState2 = 'DRAFT' | 'CANCELLED';
type UnpublishPageInput = {
    publishState?: 'DRAFT' | 'REQUEST' | 'PUBLISHED' | 'CANCELLED';
};
type UnsubscribeResult = {
    email: string;
    siteName: (string) | null;
};
type UpdateChildTagsInput = {
    childTagIds: Array<(string)>;
};
type UpdatedMediaItem = {
    id: string;
    title?: (string) | null;
    caption?: (string) | null;
    credit?: (string) | null;
    altText?: (string) | null;
};
type UpdateDraftBatchInput = {
    name?: string;
    templateKey?: string;
    subject?: string;
    localizedContent?: Array<EmailBatchContent>;
    recipients?: Array<Recipient>;
    audience?: EmailAudience;
};
type UpdateEventInput = {
    [key: string]: unknown;
};
type UpdateEventNoteInput = {
    [key: string]: unknown;
};
type UpdateEventNoteOrderInput = {
    upperNeighbor: (string) | null;
};
type UpdateEventTagsInput = {
    tags: Array<(string)>;
};
type UpdateLocationInput = {
    [key: string]: unknown;
};
type UpdateLocationTagsInput = {
    tags: Array<(string)>;
};
type UpdateMailingListInput = {
    name?: string;
    description?: (string) | null;
    color?: (string) | null;
    filter?: MailingListFilter;
};
type UpdateMediaCollectionInput = {
    name?: string;
    description?: (string) | null;
};
type UpdateMediaItemInput = {
    title?: (string) | null;
    caption?: (string) | null;
    credit?: (string) | null;
    altText?: (string) | null;
    metadata?: {
        [key: string]: unknown;
    } | null;
};
type UpdateMediaItemOrderInput = {
    entityType: 'event' | 'profile' | 'page' | 'location' | 'product';
    entityId: string;
    mediaItemId: string;
    upperNeighbor: (string) | null;
};
type UpdateMediaItemOrderResponse = {
    itemIds: Array<(string)>;
};
type UpdateNoteInput = {
    [key: string]: unknown;
};
type UpdateNoteOrderInput = {
    upperNeighbor: (string) | null;
};
type UpdatePageInput = {
    [key: string]: unknown;
};
type UpdatePageOrderInput = {
    parentId: (string) | null;
    upperNeighbor: (string) | null;
};
type UpdatePageTagsInput = {
    tags: Array<(string)>;
};
type UpdateParentTagsInput = {
    parentTagIds: Array<(string)>;
};
type UpdateProductInput = {
    [key: string]: unknown;
};
type UpdateProductTagsInput = {
    tags: Array<(string)>;
};
type UpdateProfileInput = {
    [key: string]: unknown;
};
type UpdateProfileOrderOnPageInput = {
    upperNeighbor: (string) | null;
};
type UpdateProfileOrderOnProductInput = {
    upperNeighbor: (string) | null;
};
type UpdateProfileTagsInput = {
    tags: Array<(string)>;
};
type UpdateRoleInput = {
    name?: string;
    description?: (string) | null;
    access?: RoleAccessInput;
};
type UpdateSiteInput = {
    [key: string]: unknown;
};
type UpdateTagInput = {
    title?: string;
    internal?: boolean;
};
type UpdateTicketInput = {
    name?: string;
    description?: (string) | null;
    price?: number;
    currency?: (string) | null;
    externalLink?: (string) | null;
    localizedContent?: Array<{
        locale: string;
        title?: (string) | null;
        content?: (string) | null;
    }>;
    roleIds?: Array<(string)>;
};
type UpdateTicketOnEventInput = {
    price?: (number) | null;
    capacity?: (number) | null;
    externalLink?: (string) | null;
};
type UpdateUserInput = {
    name?: string;
    marketingEmailOptIn?: boolean;
};
type UpdateUserOnEventInput = {
    permission: string;
};
type UpdateUserOnProfileInput = {
    permission: string;
};
type UpdateUserTagsInput = {
    tags: Array<(string)>;
};
type UpdateVariantInput = {
    [key: string]: unknown;
};
type UpdateWebsiteInput = {
    [key: string]: unknown;
};
type UpdateWebsiteSettingsInput = {
    template: {
        id?: string;
        config?: {
            [key: string]: unknown;
        };
        schema?: {
            [key: string]: unknown;
        };
    };
};
type User = {
    id: string;
    siteId: string;
};
type UsersListResponse = {
    records: Array<User>;
    count: number;
};
type UserTagsResponse = {
    records: Array<{
        [key: string]: unknown;
    }>;
};
type WebSite = {
    id: string;
    siteId: string;
    customDomain?: (string) | null;
    customSchemaId?: (string) | null;
    config?: {
        [key: string]: unknown;
    } | null;
    image?: (MediaItem & unknown);
    logo?: (MediaItem & unknown);
    localizedContent?: Array<LocalizedContent> | null;
};
type Website = {
    id: string;
};
type WebsiteDomainStatus = {
    mode: 'template' | 'api-only';
    domain: string;
    verified: boolean;
    records: Array<{
        type: string;
        name: string;
        value: string;
    }>;
};
type mode = 'template' | 'api-only';
type WebsiteLogoMediaItemUpload = {
    fileName: string;
    mimeType: string;
    size: number;
    contentHash?: string;
    metadata?: {
        width: number;
        height: number;
    };
    isMainImage?: boolean;
};
type WebsiteTemplatesList = {
    records: Array<{
        id: string;
    }>;
    count: number;
};
type UnsubscribeFromSiteEmailsData = {
    body?: {
        token: string;
    };
    path: {
        siteKey: string;
    };
};
type UnsubscribeFromSiteEmailsResponse = (UnsubscribeResult);
type UnsubscribeFromSiteEmailsError = (unknown);
type UnsubscribeOneClickData = {
    path: {
        siteKey: string;
    };
    query: {
        token: string;
    };
};
type UnsubscribeOneClickResponse = (UnsubscribeResult);
type UnsubscribeOneClickError = (unknown);
type UnsubscribeOneClickPageData = {
    path: {
        siteKey: string;
    };
    query: {
        token: string;
    };
};
type PublicSignInData = {
    body?: {
        email: string;
        password: string;
        captchaToken?: string;
    };
    path: {
        siteKey: string;
    };
};
type PublicSignInResponse = ({
    session: {
        access_token: string;
        refresh_token: string;
        expires_in: number;
        token_type: string;
    };
    user: {
        id: string;
        email?: string;
    };
});
type PublicSignInError = ({
    error: string;
});
type PublicSignOutData = {
    path: {
        siteKey: string;
    };
};
type PublicSignOutResponse = ({
    success: boolean;
});
type PublicSignOutError = unknown;
type PublicSignUpData = {
    body?: {
        email: string;
        password: string;
        captchaToken?: string;
        marketingEmailOptIn?: boolean;
    };
    path: {
        siteKey: string;
    };
};
type PublicSignUpResponse = ({
    user: {
        id: string;
        email?: string;
    };
    confirmEmail: boolean;
});
type PublicSignUpError = ({
    error: string;
});
type PublicGetSessionData = {
    path: {
        siteKey: string;
    };
};
type PublicGetSessionResponse = (PublicSession);
type PublicGetSessionError = (PublicAuthRefusal | unknown | {
    error: string;
});
type PublicRequestOtpData = {
    body?: {
        email: string;
        captchaToken?: string;
    };
    path: {
        siteKey: string;
    };
};
type PublicRequestOtpResponse = ({
    success: boolean;
});
type PublicRequestOtpError = ({
    error: string;
} | unknown | {
    error: string;
    retryAfter: number;
});
type PublicVerifyOtpData = {
    body?: {
        email: string;
        token: string;
        captchaToken?: string;
        marketingEmailOptIn?: boolean;
    };
    path: {
        siteKey: string;
    };
};
type PublicVerifyOtpResponse = ({
    session: {
        access_token: string;
        refresh_token: string;
        expires_in: number;
        token_type: string;
    };
    user: {
        id: string;
        email?: string;
    };
});
type PublicVerifyOtpError = ({
    error: string;
} | unknown | {
    error: string;
    retryAfter: number;
});
type GetSiteData = {
    path: {
        siteKey: string;
    };
};
type GetSiteResponse = (Site);
type GetSiteError = (unknown);
type GetEventsData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        featured?: boolean;
        gt?: (number) | null;
        legacyId?: string;
        limit?: (number) | null;
        lt?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: (string) | null;
        rootOnly?: boolean;
        tags?: (string | Array<(string)>);
        upcoming?: boolean;
    };
};
type GetEventsResponse = ({
    records: Array<Event>;
    count: number;
});
type GetEventsError = unknown;
type GetEventDatesData = {
    path: {
        siteKey: string;
    };
    query?: {
        gt?: (number) | null;
        interval?: 'day' | 'month' | 'year';
        lt?: (number) | null;
        upcoming?: boolean;
    };
};
type GetEventDatesResponse = (EventDates);
type GetEventDatesError = unknown;
type GetEventData = {
    path: {
        siteKey: string;
        slug: string;
    };
};
type GetEventResponse = (Event);
type GetEventError = (unknown);
type GetNewsData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        featured?: boolean;
        gt?: (number) | null;
        limit?: (number) | null;
        lt?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: (string) | null;
        tags?: (string | Array<(string)>);
        upcoming?: boolean;
    };
};
type GetNewsResponse = ({
    records: Array<(Page & {
        parent?: {
            [key: string]: unknown;
        };
    })>;
    count: number;
});
type GetNewsError = unknown;
type GetNewsDatesData = {
    path: {
        siteKey: string;
    };
    query?: {
        gt?: (number) | null;
        interval?: 'day' | 'month' | 'year';
        lt?: (number) | null;
    };
};
type GetNewsDatesResponse = (NewsDates);
type GetNewsDatesError = unknown;
type GetNewsArticleData = {
    path: {
        siteKey: string;
        slug: string;
    };
};
type GetNewsArticleResponse = ((Page & {
    parent?: {
        [key: string]: unknown;
    };
}));
type GetNewsArticleError = (unknown);
type GetPagesData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        featured?: boolean;
        limit?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: (string) | null;
        tags?: (string | Array<(string)>);
    };
};
type GetPagesResponse = ({
    records: Array<(Page & {
        parent?: {
            [key: string]: unknown;
        };
    })>;
    count: number;
});
type GetPagesError = unknown;
type GetPageData = {
    path: {
        siteKey: string;
        slug: string;
    };
};
type GetPageResponse = ((Page & {
    parent?: {
        [key: string]: unknown;
    };
}));
type GetPageError = (unknown);
type GetProfilesData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        limit?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: (string) | null;
        tags?: (string | Array<(string)>);
        type?: 'member';
    };
};
type GetProfilesResponse = ({
    records: Array<Profile>;
    count?: number;
});
type GetProfilesError = unknown;
type GetProfileData = {
    path: {
        siteKey: string;
        slug: string;
    };
};
type GetProfileResponse = (Profile);
type GetProfileError = (unknown);
type GetProfileEventsData = {
    path: {
        siteKey: string;
        slug: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        featured?: boolean;
        gt?: (number) | null;
        legacyId?: string;
        limit?: (number) | null;
        lt?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: (string) | null;
        rootOnly?: boolean;
        tags?: (string | Array<(string)>);
        upcoming?: boolean;
    };
};
type GetProfileEventsResponse = ({
    records: Array<Event>;
    count?: number;
});
type GetProfileEventsError = (unknown);
type GetProfileProductsData = {
    path: {
        siteKey: string;
        slug: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        featured?: 'true' | 'false';
        limit?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
    };
};
type GetProfileProductsResponse = ({
    records: Array<Product>;
    count: number;
});
type GetProfileProductsError = (unknown);
type GetProductsData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        limit?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: (string) | null;
        tags?: (string | Array<(string)>);
        type?: 'member';
    };
};
type GetProductsResponse = ({
    records: Array<Product>;
    count?: number;
});
type GetProductsError = unknown;
type GetProductData = {
    path: {
        siteKey: string;
        slug: string;
    };
};
type GetProductResponse = (Product);
type GetProductError = (unknown);
type SearchSiteData = {
    path: {
        siteKey: string;
    };
    query?: {
        debug?: 'true' | 'false' | '1' | '0';
        dir?: 'asc' | 'desc';
        disableVector?: 'true' | 'false' | '1' | '0';
        limit?: (number) | null;
        minResultSimilarity?: (number) | null;
        noCache?: 'true' | 'false' | '1' | '0';
        orderBy?: string;
        page?: (number) | null;
        query?: (string) | null;
        searchProvider?: ('algolia' | 'trigram' | 'hybrid') | null;
        trigramThreshold?: (number) | null;
        vectorThreshold?: (number) | null;
    };
};
type SearchSiteResponse = (SearchSiteResults);
type SearchSiteError = (unknown);
type SearchAllData = {
    path: {
        siteKey: string;
    };
    query?: {
        debug?: 'true' | 'false' | '1' | '0';
        dir?: 'asc' | 'desc';
        disableVector?: 'true' | 'false' | '1' | '0';
        limit?: (number) | null;
        minResultSimilarity?: (number) | null;
        noCache?: 'true' | 'false' | '1' | '0';
        orderBy?: string;
        page?: (number) | null;
        query?: (string) | null;
        searchProvider?: ('algolia' | 'trigram' | 'hybrid') | null;
        trigramThreshold?: (number) | null;
        vectorThreshold?: (number) | null;
    };
};
type SearchAllResponse = (SearchAllSiteResults);
type SearchAllError = (unknown);
type GetTagsData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        limit?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        parentId?: string;
        query?: string;
    };
};
type GetTagsResponse = ({
    records: Array<TagListItem>;
    count?: number;
});
type GetTagsError = unknown;
type GetPublicLinkPreviewData = {
    path: {
        siteKey: string;
    };
    query: {
        url: string;
    };
};
type GetPublicLinkPreviewResponse = (PublicLinkPreview);
type GetPublicLinkPreviewError = (unknown);
type PublicMailingListSignupData = {
    body?: {
        email: string;
        tags?: Array<(string)>;
    };
    path: {
        siteKey: string;
    };
};
type PublicMailingListSignupResponse = ({
    success: boolean;
});
type PublicMailingListSignupError = ({
    error: string;
} | {
    error: string;
    retryAfter: number;
});
type GetPlaybackTokenData = {
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type GetPlaybackTokenResponse = (PlaybackToken);
type GetPlaybackTokenError = (unknown);
type GetMediaEmbedData = {
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type GetMediaEmbedResponse = (MediaEmbed);
type GetMediaEmbedError = (unknown);
type ListSiteDomainsData = {
    path: {
        siteKey: string;
    };
};
type ListSiteDomainsResponse = ({
    records: Array<{
        siteKey: string;
        customDomain: string;
    }>;
});
type ListSiteDomainsError = unknown;
type GetSiteByDomainData = {
    path: {
        domain: string;
        siteKey: string;
    };
};
type GetSiteByDomainResponse = ({
    id: string;
    siteKey: string;
});
type GetSiteByDomainError = (unknown);
type GetImageDescriptionData = {
    body?: ImageDescriptionInput;
    path: {
        siteKey: string;
    };
};
type GetImageDescriptionResponse = (ImageDescription);
type GetImageDescriptionError = (unknown);
type TranslateEventData = {
    body?: TranslateInput;
    path: {
        siteKey: string;
    };
};
type TranslateEventResponse = (Translation);
type TranslateEventError = (unknown);
type TranslateProfileData = {
    body?: TranslateInput;
    path: {
        siteKey: string;
    };
};
type TranslateProfileResponse = (Translation);
type TranslateProfileError = (unknown);
type TranslatePageData = {
    body?: TranslateInput;
    path: {
        siteKey: string;
    };
};
type TranslatePageResponse = (Translation);
type TranslatePageError = (unknown);
type TranslateLocationData = {
    body?: TranslateInput;
    path: {
        siteKey: string;
    };
};
type TranslateLocationResponse = (Translation);
type TranslateLocationError = (unknown);
type TranslateProductData = {
    body?: TranslateInput;
    path: {
        siteKey: string;
    };
};
type TranslateProductResponse = (Translation);
type TranslateProductError = (unknown);
type TranslateEmailData = {
    body?: TranslateInput;
    path: {
        siteKey: string;
    };
};
type TranslateEmailResponse = (Translation);
type TranslateEmailError = (unknown);
type ListSiteApiKeysData = {
    path: {
        siteKey: string;
    };
};
type ListSiteApiKeysResponse = (SiteApiKeysListResponse);
type ListSiteApiKeysError = (unknown);
type CreateSiteApiKeyData = {
    body?: CreateSiteApiKeyInput;
    path: {
        siteKey: string;
    };
};
type CreateSiteApiKeyResponse2 = (CreateSiteApiKeyResponse);
type CreateSiteApiKeyError = (unknown);
type RevokeSiteApiKeyData = {
    path: {
        keyId: string;
        siteKey: string;
    };
};
type RevokeSiteApiKeyResponse = (SiteApiKeySuccess);
type RevokeSiteApiKeyError = (unknown);
type GetEmailConfigData = {
    path: {
        siteKey: string;
    };
};
type GetEmailConfigResponse = (EmailConfig);
type GetEmailConfigError = (unknown);
type UpdateEmailConfigData = {
    body?: EmailConfigInput;
    path: {
        siteKey: string;
    };
};
type UpdateEmailConfigResponse = (EmailConfig);
type UpdateEmailConfigError = (unknown);
type GetDomainStatusData = {
    path: {
        siteKey: string;
    };
};
type GetDomainStatusResponse = (DomainStatus);
type GetDomainStatusError = (unknown);
type AddCustomDomainData = {
    body?: AddDomainInput;
    path: {
        siteKey: string;
    };
};
type AddCustomDomainResponse = (AddDomainResponse);
type AddCustomDomainError = (unknown);
type RemoveCustomDomainData = {
    path: {
        siteKey: string;
    };
};
type RemoveCustomDomainResponse = ({
    success: boolean;
});
type RemoveCustomDomainError = (unknown);
type VerifyDomainData = {
    path: {
        siteKey: string;
    };
};
type VerifyDomainResponse = (DomainStatus);
type VerifyDomainError = (unknown);
type GetEmailsData = {
    path: {
        siteKey: string;
    };
    query?: {
        batchId?: string;
        endDate?: string;
        limit?: string;
        page?: string;
        startDate?: string;
        status?: 'PENDING' | 'SENT' | 'DELIVERED' | 'BOUNCED' | 'FAILED';
        templateKey?: string;
    };
};
type GetEmailsResponse = (EmailsResponse);
type GetEmailsError = (unknown);
type GetEmailStatsData = {
    path: {
        siteKey: string;
    };
    query?: {
        days?: string;
    };
};
type GetEmailStatsResponse = (EmailStats);
type GetEmailStatsError = (unknown);
type GetEmailByIdData = {
    path: {
        emailId: string;
        siteKey: string;
    };
};
type GetEmailByIdResponse = (Email);
type GetEmailByIdError = (unknown);
type GetEmailSendHistoryData = {
    path: {
        siteKey: string;
    };
    query?: {
        pageId?: string;
        range?: 'month' | 'year' | 'all';
    };
};
type GetEmailSendHistoryResponse = (EmailSendHistory);
type GetEmailSendHistoryError = (unknown);
type GetEmailUsageData = {
    path: {
        siteKey: string;
    };
};
type GetEmailUsageResponse = (EmailUsage);
type GetEmailUsageError = (unknown);
type GetEmailBatchesData = {
    path: {
        siteKey: string;
    };
    query?: {
        endDate?: string;
        limit?: string;
        page?: string;
        pageId?: string;
        startDate?: string;
        status?: 'DRAFT' | 'SENDING' | 'COMPLETED' | 'FAILED';
        templateKey?: string;
    };
};
type GetEmailBatchesResponse = (EmailBatchesResponse);
type GetEmailBatchesError = (unknown);
type CreateDraftBatchData = {
    body?: CreateDraftBatchInput;
    path: {
        siteKey: string;
    };
};
type CreateDraftBatchResponse = (DraftBatchResult);
type CreateDraftBatchError = (unknown);
type GetEmailAudienceCountData = {
    path: {
        siteKey: string;
    };
    query?: {
        createdAfter?: string;
        createdBefore?: string;
        mailingListIds?: string;
        marketingOptIn?: boolean;
        roleIds?: string;
        tagIds?: string;
        userIds?: string;
    };
};
type GetEmailAudienceCountResponse = (EmailAudienceCount);
type GetEmailAudienceCountError = (unknown);
type GetEmailMailingListCountsData = {
    path: {
        siteKey: string;
    };
    query: {
        mailingListIds: string;
    };
};
type GetEmailMailingListCountsResponse = (EmailMailingListCounts);
type GetEmailMailingListCountsError = (unknown);
type GetEmailAudiencePreviewData = {
    path: {
        siteKey: string;
    };
    query?: {
        createdAfter?: string;
        createdBefore?: string;
        mailingListIds?: string;
        marketingOptIn?: boolean;
        page?: (number) | null;
        pageSize?: (number) | null;
        roleIds?: string;
        search?: string;
        tagIds?: string;
        userIds?: string;
    };
};
type GetEmailAudiencePreviewResponse = (EmailAudiencePreview);
type GetEmailAudiencePreviewError = (unknown);
type GetEmailAudiencePeopleData = {
    path: {
        siteKey: string;
    };
    query?: {
        ids?: string;
        search?: string;
    };
};
type GetEmailAudiencePeopleResponse = (EmailAudiencePeople);
type GetEmailAudiencePeopleError = (unknown);
type GetEmailBatchData = {
    path: {
        batchId: string;
        siteKey: string;
    };
};
type GetEmailBatchResponse = (EmailBatchDetail);
type GetEmailBatchError = (unknown);
type UpdateDraftBatchData = {
    body?: UpdateDraftBatchInput;
    path: {
        batchId: string;
        siteKey: string;
    };
};
type UpdateDraftBatchResponse = ({
    updated: boolean;
});
type UpdateDraftBatchError = (unknown);
type DeleteBatchData = {
    path: {
        batchId: string;
        siteKey: string;
    };
};
type DeleteBatchResponse = ({
    deleted: boolean;
});
type DeleteBatchError = (unknown);
type CreateAndSendBatchData = {
    body?: CreateDraftBatchInput;
    path: {
        siteKey: string;
    };
};
type CreateAndSendBatchResponse = (BatchSendOutcome);
type CreateAndSendBatchError = (unknown);
type PreviewEmailBatchData = {
    path: {
        batchId: string;
        siteKey: string;
    };
    query?: {
        locale?: string;
    };
};
type PreviewEmailBatchResponse = (EmailBatchPreview);
type PreviewEmailBatchError = (unknown);
type SendBatchData = {
    path: {
        batchId: string;
        siteKey: string;
    };
};
type SendBatchResponse = (BatchSendResult);
type SendBatchError = (unknown);
type GetMailingListsData = {
    path: {
        siteKey: string;
    };
    query?: {
        limit?: string;
        page?: string;
    };
};
type GetMailingListsResponse = (MailingListsResponse);
type GetMailingListsError = (unknown);
type CreateMailingListData = {
    body: CreateMailingListInput;
    path: {
        siteKey: string;
    };
};
type CreateMailingListResponse = (MailingList);
type CreateMailingListError = (unknown);
type GetMailingListData = {
    path: {
        mailingListId: string;
        siteKey: string;
    };
};
type GetMailingListResponse = (MailingList);
type GetMailingListError = (unknown);
type UpdateMailingListData = {
    body: UpdateMailingListInput;
    path: {
        mailingListId: string;
        siteKey: string;
    };
};
type UpdateMailingListResponse = (MailingList);
type UpdateMailingListError = (unknown);
type DeleteMailingListData = {
    path: {
        mailingListId: string;
        siteKey: string;
    };
};
type DeleteMailingListResponse = ({
    deleted: boolean;
});
type DeleteMailingListError = (unknown);
type ExportMailingListData = {
    path: {
        mailingListId: string;
        siteKey: string;
    };
};
type ExportMailingListResponse = (string);
type ExportMailingListError = (unknown);
type AddImageToMailingListData = {
    body: MailingListMediaItemUpload;
    path: {
        mailingListId: string;
        siteKey: string;
    };
};
type AddImageToMailingListResponse = (AddMailingListImageResponse);
type AddImageToMailingListError = (unknown);
type RemoveImageFromMailingListData = {
    path: {
        mailingListId: string;
        siteKey: string;
    };
};
type RemoveImageFromMailingListResponse = ({
    removed: boolean;
});
type RemoveImageFromMailingListError = (unknown);
type GetEmailRecordAudienceData = {
    path: {
        pageId: string;
        siteKey: string;
    };
};
type GetEmailRecordAudienceResponse = (EmailRecordAudienceResponse);
type GetEmailRecordAudienceError = (unknown);
type SaveEmailRecordAudienceData = {
    body: SaveEmailRecordAudienceInput;
    path: {
        pageId: string;
        siteKey: string;
    };
};
type SaveEmailRecordAudienceResponse = (EmailRecordAudienceResponse);
type SaveEmailRecordAudienceError = (unknown);
type SendEmailRecordTestData = {
    body: EmailRecordTestSendInput;
    path: {
        pageId: string;
        siteKey: string;
    };
};
type SendEmailRecordTestResponse = (BatchSendResult);
type SendEmailRecordTestError = (unknown);
type UpdateMediaItemOrderData = {
    body?: UpdateMediaItemOrderInput;
    path: {
        siteKey: string;
    };
};
type UpdateMediaItemOrderResponse2 = (UpdateMediaItemOrderResponse);
type UpdateMediaItemOrderError = (unknown);
type DetachMediaItemFromEntityData = {
    body?: DetachMediaItemInput;
    path: {
        siteKey: string;
    };
};
type DetachMediaItemFromEntityResponse = (DetachMediaItemResponse);
type DetachMediaItemFromEntityError = (unknown);
type ListMediaItemDownloadsData = {
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type ListMediaItemDownloadsResponse = (MediaDownloads);
type ListMediaItemDownloadsError = (unknown);
type RequestMediaItemOriginalDownloadData = {
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type RequestMediaItemOriginalDownloadResponse = (MediaOriginalDownload);
type RequestMediaItemOriginalDownloadError = (unknown);
type ListMediaItemRolesData = {
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type ListMediaItemRolesResponse = (Array<MediaItemRole>);
type ListMediaItemRolesError = (unknown);
type AddRoleToMediaItemData = {
    body?: AddRoleToMediaItemInput;
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type AddRoleToMediaItemResponse = (Array<MediaItemRole>);
type AddRoleToMediaItemError = (unknown);
type RemoveRoleFromMediaItemData = {
    path: {
        mediaItemId: string;
        roleId: string;
        siteKey: string;
    };
};
type RemoveRoleFromMediaItemResponse = (Array<MediaItemRole>);
type RemoveRoleFromMediaItemError = (unknown);
type GetMediaShareData = {
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type GetMediaShareResponse = (MediaShare);
type GetMediaShareError = (unknown);
type UpdateMediaItemData = {
    body?: UpdateMediaItemInput;
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type UpdateMediaItemResponse = (UpdatedMediaItem);
type UpdateMediaItemError = (unknown);
type DeleteMediaItemData = {
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type DeleteMediaItemResponse = ({
    success: boolean;
});
type DeleteMediaItemError = (unknown);
type ListMfaFactorsData = {
    path: {
        siteKey: string;
    };
};
type ListMfaFactorsResponse = (MfaFactorsList);
type ListMfaFactorsError = (unknown);
type EnrollMfaFactorData = {
    body?: MfaEnrollInput;
    path: {
        siteKey: string;
    };
};
type EnrollMfaFactorResponse = (MfaEnroll);
type EnrollMfaFactorError = (unknown);
type VerifyMfaFactorData = {
    body?: MfaVerifyInput;
    path: {
        siteKey: string;
    };
};
type VerifyMfaFactorResponse = (MfaOk);
type VerifyMfaFactorError = (unknown);
type UnenrollMfaFactorData = {
    body?: MfaUnenrollInput;
    path: {
        siteKey: string;
    };
};
type UnenrollMfaFactorResponse = (MfaOk);
type UnenrollMfaFactorError = (unknown);
type ListMediaCollectionsData = {
    path: {
        siteKey: string;
    };
    query?: {
        entityId?: string;
        entityType?: 'event' | 'profile' | 'page' | 'location' | 'product';
    };
};
type ListMediaCollectionsResponse = (Array<MediaCollection>);
type ListMediaCollectionsError = unknown;
type CreateMediaCollectionData = {
    body?: CreateMediaCollectionInput;
    path: {
        siteKey: string;
    };
};
type CreateMediaCollectionResponse = (MediaCollection);
type CreateMediaCollectionError = (unknown);
type GetMediaCollectionData = {
    path: {
        collectionId: string;
        siteKey: string;
    };
};
type GetMediaCollectionResponse = (MediaCollection);
type GetMediaCollectionError = (unknown);
type UpdateMediaCollectionData = {
    body?: UpdateMediaCollectionInput;
    path: {
        collectionId: string;
        siteKey: string;
    };
};
type UpdateMediaCollectionResponse = (MediaCollection);
type UpdateMediaCollectionError = (unknown);
type DeleteMediaCollectionData = {
    path: {
        collectionId: string;
        siteKey: string;
    };
};
type DeleteMediaCollectionResponse = ({
    ok: boolean;
});
type DeleteMediaCollectionError = (unknown);
type AddItemToMediaCollectionData = {
    body?: AddMediaItemToCollectionInput;
    path: {
        collectionId: string;
        siteKey: string;
    };
};
type AddItemToMediaCollectionResponse = (MediaCollection);
type AddItemToMediaCollectionError = (unknown);
type ReorderMediaCollectionItemData = {
    body?: ReorderMediaCollectionItemInput;
    path: {
        collectionId: string;
        siteKey: string;
    };
};
type ReorderMediaCollectionItemResponse = (MediaCollection);
type ReorderMediaCollectionItemError = (unknown);
type RemoveItemFromMediaCollectionData = {
    path: {
        collectionId: string;
        mediaItemId: string;
        siteKey: string;
    };
    query?: {
        ensureEntityId?: string;
        ensureEntityType?: 'event' | 'profile' | 'page' | 'location' | 'product';
    };
};
type RemoveItemFromMediaCollectionResponse = (MediaCollection);
type RemoveItemFromMediaCollectionError = (unknown);
type ListMediaCollectionRolesData = {
    path: {
        collectionId: string;
        siteKey: string;
    };
};
type ListMediaCollectionRolesResponse = (Array<MediaCollectionRole>);
type ListMediaCollectionRolesError = (unknown);
type AddRoleToMediaCollectionData = {
    body?: AddRoleToMediaCollectionInput;
    path: {
        collectionId: string;
        siteKey: string;
    };
};
type AddRoleToMediaCollectionResponse = (Array<MediaCollectionRole>);
type AddRoleToMediaCollectionError = (unknown);
type RemoveRoleFromMediaCollectionData = {
    path: {
        collectionId: string;
        roleId: string;
        siteKey: string;
    };
};
type RemoveRoleFromMediaCollectionResponse = (Array<MediaCollectionRole>);
type RemoveRoleFromMediaCollectionError = (unknown);
type GetEntityMediaCountData = {
    path: {
        entityId: string;
        entityType: 'event' | 'profile' | 'page' | 'location' | 'product';
        siteKey: string;
    };
};
type GetEntityMediaCountResponse = (EntityMediaCount);
type GetEntityMediaCountError = (unknown);
type ListEntityMediaItemsData = {
    path: {
        entityId: string;
        entityType: 'event' | 'profile' | 'page' | 'location' | 'product';
        siteKey: string;
    };
};
type ListEntityMediaItemsResponse = (EntityMediaItems);
type ListEntityMediaItemsError = (unknown);
type GetNewsPublicPreviewData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        featured?: boolean;
        gt?: (number) | null;
        limit?: (number) | null;
        lt?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: (string) | null;
        tags?: (string | Array<(string)>);
        upcoming?: boolean;
    };
};
type GetNewsPublicPreviewResponse = ({
    records: Array<(Page & {
        parent?: {
            [key: string]: unknown;
        };
    })>;
    count: number;
});
type GetNewsPublicPreviewError = (unknown);
type AddImageToNoteData = {
    body?: AddImageToNoteInput;
    path: {
        noteId: string;
        siteKey: string;
    };
};
type AddImageToNoteResponse2 = (AddImageToNoteResponse);
type AddImageToNoteError = (unknown);
type ListPagesData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        limit?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        publishState?: 'DRAFT' | 'REQUEST' | 'PUBLISHED' | 'CANCELLED';
        query?: string;
        type?: 'CONTENT' | 'NEWS' | 'NEWSLIST' | 'EVENTLIST' | 'PROFILELIST' | 'PRODUCTLIST' | 'EMAIL' | 'LINK';
    };
};
type ListPagesResponse = (PagesListResponse);
type ListPagesError = (unknown);
type CreatePageData = {
    body?: CreatePageInput;
    path: {
        siteKey: string;
    };
};
type CreatePageResponse = ((Page & {
    id: string;
    siteId: string;
}));
type CreatePageError = (unknown);
type GetPagesPublicPreviewData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        featured?: boolean;
        limit?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: (string) | null;
        tags?: (string | Array<(string)>);
    };
};
type GetPagesPublicPreviewResponse = ({
    records: Array<(Page & {
        parent?: {
            [key: string]: unknown;
        };
    })>;
    count: number;
});
type GetPagesPublicPreviewError = (unknown);
type GetBackendPageData = {
    path: {
        pageId: string;
        siteKey: string;
    };
};
type GetBackendPageResponse = ((Page & {
    id: string;
    siteId: string;
}));
type GetBackendPageError = (unknown);
type DeletePageData = {
    path: {
        pageId: string;
        siteKey: string;
    };
};
type DeletePageResponse = (DeleteResponse);
type DeletePageError = (unknown);
type UpdatePageData = {
    body?: UpdatePageInput;
    path: {
        pageId: string;
        siteKey: string;
    };
};
type UpdatePageResponse = ((Page & {
    id: string;
    siteId: string;
}));
type UpdatePageError = (unknown);
type DuplicatePageData = {
    path: {
        pageId: string;
        siteKey: string;
    };
};
type DuplicatePageResponse = ((Page & {
    id: string;
    siteId: string;
}));
type DuplicatePageError = (unknown);
type PublishPageData = {
    path: {
        pageId: string;
        siteKey: string;
    };
};
type PublishPageResponse = (PublishStateResponse);
type PublishPageError = (unknown);
type UnpublishPageData = {
    body?: UnpublishPageInput;
    path: {
        pageId: string;
        siteKey: string;
    };
};
type UnpublishPageResponse = ((Page & {
    id: string;
    siteId: string;
}));
type UnpublishPageError = (unknown);
type AddLocaleToPageData = {
    body?: AddLocaleToPageInput;
    path: {
        pageId: string;
        siteKey: string;
    };
};
type AddLocaleToPageResponse = ((Page & {
    id: string;
    siteId: string;
}));
type AddLocaleToPageError = (unknown);
type AddRoleToPageData = {
    body?: AddRoleToPageInput;
    path: {
        pageId: string;
        siteKey: string;
    };
};
type AddRoleToPageResponse = ((Page & {
    id: string;
    siteId: string;
}));
type AddRoleToPageError = (unknown);
type RemoveRoleFromPageData = {
    path: {
        pageId: string;
        roleId: string;
        siteKey: string;
    };
};
type RemoveRoleFromPageResponse2 = (RemoveRoleFromPageResponse);
type RemoveRoleFromPageError = (unknown);
type AddParentToPageData = {
    body?: AddParentToPageInput;
    path: {
        pageId: string;
        siteKey: string;
    };
};
type AddParentToPageResponse = ((Page & {
    id: string;
    siteId: string;
}));
type AddParentToPageError = (unknown);
type UpdatePageOrderData = {
    body?: UpdatePageOrderInput;
    path: {
        pageId: string;
        siteKey: string;
    };
};
type UpdatePageOrderResponse = (unknown);
type UpdatePageOrderError = (unknown);
type AddProfileToPageData = {
    body?: AddProfileToPageInput;
    path: {
        pageId: string;
        siteKey: string;
    };
};
type AddProfileToPageResponse = ((Page & {
    id: string;
    siteId: string;
}));
type AddProfileToPageError = (unknown);
type RemoveProfileFromPageData = {
    path: {
        pageId: string;
        profileId: string;
        siteKey: string;
    };
};
type RemoveProfileFromPageResponse = (DeleteResponse);
type RemoveProfileFromPageError = (unknown);
type ToggleProfileVisibilityOnPageData = {
    path: {
        pageId: string;
        profileId: string;
        siteKey: string;
    };
};
type ToggleProfileVisibilityOnPageResponse = ((Page & {
    id: string;
    siteId: string;
}));
type ToggleProfileVisibilityOnPageError = (unknown);
type UpdateProfileOrderOnPageData = {
    body?: UpdateProfileOrderOnPageInput;
    path: {
        pageId: string;
        profileId: string;
        siteKey: string;
    };
};
type UpdateProfileOrderOnPageResponse = (unknown);
type UpdateProfileOrderOnPageError = (unknown);
type AddImageToPageData = {
    body?: PageMediaItemUpload;
    path: {
        pageId: string;
        siteKey: string;
    };
};
type AddImageToPageResponse = (AddPageImageResponse);
type AddImageToPageError = (unknown);
type RemoveImageFromPageData = {
    body?: RemovePageImageInput;
    path: {
        pageId: string;
        siteKey: string;
    };
};
type RemoveImageFromPageResponse = (DeleteResponse);
type RemoveImageFromPageError = (unknown);
type BustPageCacheData = {
    path: {
        pageId: string;
        siteKey: string;
    };
};
type BustPageCacheResponse = (BustCacheResponse);
type BustPageCacheError = (unknown);
type ListPageTagsData = {
    path: {
        pageId: string;
        siteKey: string;
    };
};
type ListPageTagsResponse = (PageTagsResponse);
type ListPageTagsError = (unknown);
type UpdatePageTagsData = {
    body?: UpdatePageTagsInput;
    path: {
        pageId: string;
        siteKey: string;
    };
};
type UpdatePageTagsResponse = (PageTagsResponse);
type UpdatePageTagsError = (unknown);
type CreateProfileData = {
    body?: CreateProfileInput;
    path: {
        siteKey: string;
    };
};
type CreateProfileResponse = ((Profile & {
    id: string;
    siteId: string;
}));
type CreateProfileError = (unknown);
type ListProfilesData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        limit?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: string;
    };
};
type ListProfilesResponse = (ProfilesListResponse);
type ListProfilesError = (unknown);
type GetProfilesPublicPreviewData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        limit?: number;
        orderBy?: 'slug' | 'createdAt' | 'updatedAt';
        page?: (number) | null;
        query?: (string) | null;
        tags?: (string | Array<(string)>);
        type?: 'member';
    };
};
type GetProfilesPublicPreviewResponse = ({
    records: Array<ProfilePreview>;
    count: number;
});
type GetProfilesPublicPreviewError = (unknown);
type GetBackendProfileData = {
    path: {
        profileId: string;
        siteKey: string;
    };
};
type GetBackendProfileResponse = ((Profile & {
    id: string;
    siteId: string;
}));
type GetBackendProfileError = (unknown);
type UpdateProfileData = {
    body?: UpdateProfileInput;
    path: {
        profileId: string;
        siteKey: string;
    };
};
type UpdateProfileResponse = ((Profile & {
    id: string;
    siteId: string;
}));
type UpdateProfileError = (unknown);
type RemoveProfileData = {
    path: {
        profileId: string;
        siteKey: string;
    };
};
type RemoveProfileResponse = (Ok);
type RemoveProfileError = (unknown);
type GetBackendProfileEventsData = {
    path: {
        profileId: string;
        siteKey: string;
    };
};
type GetBackendProfileEventsResponse = (ProfileConnectedRecords);
type GetBackendProfileEventsError = (unknown);
type GetBackendProfileProductsData = {
    path: {
        profileId: string;
        siteKey: string;
    };
};
type GetBackendProfileProductsResponse = (ProfileConnectedRecords);
type GetBackendProfileProductsError = (unknown);
type GetProfilePagesData = {
    path: {
        profileId: string;
        siteKey: string;
    };
};
type GetProfilePagesResponse = (ProfileConnectedRecords);
type GetProfilePagesError = (unknown);
type PublishProfileData = {
    path: {
        profileId: string;
        siteKey: string;
    };
};
type PublishProfileResponse = (PublishState);
type PublishProfileError = (unknown);
type AddLocaleToProfileData = {
    body?: AddLocaleToProfileInput;
    path: {
        profileId: string;
        siteKey: string;
    };
};
type AddLocaleToProfileResponse = ((Profile & {
    id: string;
    siteId: string;
}));
type AddLocaleToProfileError = (unknown);
type AddImageToProfileData = {
    body?: ProfileMediaItemUpload;
    path: {
        profileId: string;
        siteKey: string;
    };
};
type AddImageToProfileResponse = (AddImageResponse);
type AddImageToProfileError = (unknown);
type RemoveImageFromProfileData = {
    body?: RemoveProfileImageInput;
    path: {
        profileId: string;
        siteKey: string;
    };
};
type RemoveImageFromProfileResponse = (Ok);
type RemoveImageFromProfileError = (unknown);
type AddUserToProfileData = {
    body?: AddUserToProfileInput;
    path: {
        profileId: string;
        siteKey: string;
    };
};
type AddUserToProfileResponse = ((Profile & {
    id: string;
    siteId: string;
}));
type AddUserToProfileError = (unknown);
type UpdateUserOnProfileData = {
    body?: UpdateUserOnProfileInput;
    path: {
        profileId: string;
        siteKey: string;
        userId: string;
    };
};
type UpdateUserOnProfileResponse = ((Profile & {
    id: string;
    siteId: string;
}));
type UpdateUserOnProfileError = (unknown);
type RemoveUserFromProfileData = {
    path: {
        profileId: string;
        siteKey: string;
        userId: string;
    };
};
type RemoveUserFromProfileResponse = ((Profile & {
    id: string;
    siteId: string;
}));
type RemoveUserFromProfileError = (unknown);
type SetOwnerForProfileData = {
    body?: SetOwnerForProfileInput;
    path: {
        profileId: string;
        siteKey: string;
    };
};
type SetOwnerForProfileResponse = ((Profile & {
    id: string;
    siteId: string;
}));
type SetOwnerForProfileError = (unknown);
type GetProfileNotesData = {
    path: {
        profileId: string;
        siteKey: string;
    };
};
type GetProfileNotesResponse = (ProfileConnectedRecords);
type GetProfileNotesError = (unknown);
type AddNoteToProfileData = {
    path: {
        profileId: string;
        siteKey: string;
    };
};
type AddNoteToProfileResponse = (Note);
type AddNoteToProfileError = (unknown);
type UpdateNoteOnProfileData = {
    body?: UpdateNoteInput;
    path: {
        noteId: string;
        profileId: string;
        siteKey: string;
    };
};
type UpdateNoteOnProfileResponse = (Note);
type UpdateNoteOnProfileError = (unknown);
type RemoveNoteOnProfileData = {
    path: {
        noteId: string;
        profileId: string;
        siteKey: string;
    };
};
type RemoveNoteOnProfileResponse = (Ok);
type RemoveNoteOnProfileError = (unknown);
type UpdateNoteOrderOnProfileData = {
    body?: UpdateNoteOrderInput;
    path: {
        noteId: string;
        profileId: string;
        siteKey: string;
    };
};
type UpdateNoteOrderOnProfileResponse = (Ok);
type UpdateNoteOrderOnProfileError = (unknown);
type ListProfileTagsData = {
    path: {
        profileId: string;
        siteKey: string;
    };
};
type ListProfileTagsResponse = (ProfileTagsResponse);
type ListProfileTagsError = (unknown);
type UpdateProfileTagsData = {
    body?: UpdateProfileTagsInput;
    path: {
        profileId: string;
        siteKey: string;
    };
};
type UpdateProfileTagsResponse = (ProfileTagsResponse);
type UpdateProfileTagsError = (unknown);
type ListTagsData = {
    path: {
        siteKey: string;
    };
    query?: {
        limit?: (number) | null;
        page?: (number) | null;
        query?: string;
    };
};
type ListTagsResponse = (TagsListResponse);
type ListTagsError = (unknown);
type CreateTagData = {
    body?: CreateTagInput;
    path: {
        siteKey: string;
    };
};
type CreateTagResponse = ((Tag & {
    id: string;
    title: string;
    siteId: string;
    internal: boolean;
}));
type CreateTagError = (unknown);
type ListParentTagsData = {
    path: {
        siteKey: string;
        tagId: string;
    };
};
type ListParentTagsResponse = (TagGraphListResponse);
type ListParentTagsError = (unknown);
type UpdateParentTagsData = {
    body?: UpdateParentTagsInput;
    path: {
        siteKey: string;
        tagId: string;
    };
};
type UpdateParentTagsResponse = (TagGraphListResponse);
type UpdateParentTagsError = (unknown);
type ListChildTagsData = {
    path: {
        siteKey: string;
        tagId: string;
    };
};
type ListChildTagsResponse = (TagGraphListResponse);
type ListChildTagsError = (unknown);
type UpdateChildTagsData = {
    body?: UpdateChildTagsInput;
    path: {
        siteKey: string;
        tagId: string;
    };
};
type UpdateChildTagsResponse = (TagGraphListResponse);
type UpdateChildTagsError = (unknown);
type ListTagRelationsData = {
    path: {
        siteKey: string;
        tagId: string;
    };
};
type ListTagRelationsResponse = (TagRelationsResponse);
type ListTagRelationsError = (unknown);
type AttachEventToTagData = {
    body?: AttacheventsToTagInput;
    path: {
        siteKey: string;
        tagId: string;
    };
};
type AttachEventToTagResponse = (AttachTagRelationResponse);
type AttachEventToTagError = (unknown);
type AttachProfileToTagData = {
    body?: AttachprofilesToTagInput;
    path: {
        siteKey: string;
        tagId: string;
    };
};
type AttachProfileToTagResponse = (AttachTagRelationResponse);
type AttachProfileToTagError = (unknown);
type AttachProductToTagData = {
    body?: AttachproductsToTagInput;
    path: {
        siteKey: string;
        tagId: string;
    };
};
type AttachProductToTagResponse = (AttachTagRelationResponse);
type AttachProductToTagError = (unknown);
type AttachPageToTagData = {
    body?: AttachpagesToTagInput;
    path: {
        siteKey: string;
        tagId: string;
    };
};
type AttachPageToTagResponse = (AttachTagRelationResponse);
type AttachPageToTagError = (unknown);
type GetTagData = {
    path: {
        siteKey: string;
        tagId: string;
    };
};
type GetTagResponse = (TagItemResponse);
type GetTagError = (unknown);
type UpdateTagData = {
    body?: UpdateTagInput;
    path: {
        siteKey: string;
        tagId: string;
    };
};
type UpdateTagResponse = (TagItemResponse);
type UpdateTagError = (unknown);
type DisconnectStripeConnectData = {
    path: {
        siteKey: string;
    };
};
type DisconnectStripeConnectResponse = (StripeConnectDisconnectSuccess);
type DisconnectStripeConnectError = (unknown);
type ListTicketsData = {
    path: {
        siteKey: string;
    };
    query?: {
        limit?: (number) | null;
        page?: (number) | null;
    };
};
type ListTicketsResponse = (TicketsListResponse);
type ListTicketsError = (unknown);
type CreateTicketData = {
    body?: CreateTicketInput;
    path: {
        siteKey: string;
    };
};
type CreateTicketResponse = (TicketRecordResponse);
type CreateTicketError = (unknown);
type UpdateTicketData = {
    body?: UpdateTicketInput;
    path: {
        siteKey: string;
        ticketId: string;
    };
};
type UpdateTicketResponse = (TicketRecordResponse);
type UpdateTicketError = (unknown);
type DeleteTicketData = {
    path: {
        siteKey: string;
        ticketId: string;
    };
};
type DeleteTicketResponse = (TicketRecordResponse);
type DeleteTicketError = (unknown);
type ListRolesData = {
    path: {
        siteKey: string;
    };
    query?: {
        limit?: number;
        page?: (number) | null;
    };
};
type ListRolesResponse = (RolesListResponse);
type ListRolesError = (unknown);
type CreateRoleData = {
    body?: CreateRoleInput;
    path: {
        siteKey: string;
    };
};
type CreateRoleResponse = (AccessRole);
type CreateRoleError = (unknown);
type ListAccessZonesData = {
    path: {
        siteKey: string;
    };
};
type ListAccessZonesResponse = (AccessZonesResponse);
type ListAccessZonesError = (unknown);
type ListRoleVocabularyData = {
    path: {
        siteKey: string;
    };
    query?: {
        limit?: number;
        page?: (number) | null;
    };
};
type ListRoleVocabularyResponse = (RoleVocabularyResponse);
type ListRoleVocabularyError = (unknown);
type GetRoleData = {
    path: {
        roleId: string;
        siteKey: string;
    };
};
type GetRoleResponse = (AccessRole);
type GetRoleError = (unknown);
type UpdateRoleData = {
    body?: UpdateRoleInput;
    path: {
        roleId: string;
        siteKey: string;
    };
};
type UpdateRoleResponse = (AccessRole);
type UpdateRoleError = (unknown);
type DeleteRoleData = {
    path: {
        roleId: string;
        siteKey: string;
    };
};
type DeleteRoleResponse = ({
    ok: boolean;
});
type DeleteRoleError = (unknown);
type ListRoleUsersData = {
    path: {
        roleId: string;
        siteKey: string;
    };
    query?: {
        limit?: number;
        page?: (number) | null;
    };
};
type ListRoleUsersResponse = (RoleMembersListResponse);
type ListRoleUsersError = (unknown);
type ListLocationsData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        limit?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: string;
    };
};
type ListLocationsResponse = (LocationsListResponse);
type ListLocationsError = (unknown);
type CreateLocationData = {
    body?: CreateLocationInput;
    path: {
        siteKey: string;
    };
};
type CreateLocationResponse = (Location);
type CreateLocationError = (unknown);
type GetLocationData = {
    path: {
        locationId: string;
        siteKey: string;
    };
};
type GetLocationResponse = (Location);
type GetLocationError = (unknown);
type UpdateLocationData = {
    body?: UpdateLocationInput;
    path: {
        locationId: string;
        siteKey: string;
    };
};
type UpdateLocationResponse = (Location);
type UpdateLocationError = (unknown);
type PublishLocationData = {
    path: {
        locationId: string;
        siteKey: string;
    };
};
type PublishLocationResponse = (PublishState);
type PublishLocationError = (unknown);
type AddImageToLocationData = {
    body?: LocationMediaItemUpload;
    path: {
        locationId: string;
        siteKey: string;
    };
};
type AddImageToLocationResponse = (AddImageResponse);
type AddImageToLocationError = (unknown);
type RemoveImageFromLocationData = {
    body?: RemoveLocationImageInput;
    path: {
        locationId: string;
        siteKey: string;
    };
};
type RemoveImageFromLocationResponse = (Ok);
type RemoveImageFromLocationError = (unknown);
type AddLocaleToLocationData = {
    body?: AddLocaleToLocationInput;
    path: {
        locationId: string;
        siteKey: string;
    };
};
type AddLocaleToLocationResponse = (Location);
type AddLocaleToLocationError = (unknown);
type GetLocationNotesData = {
    path: {
        locationId: string;
        siteKey: string;
    };
};
type GetLocationNotesResponse = (LocationNotesResponse);
type GetLocationNotesError = (unknown);
type AddNoteToLocationData = {
    path: {
        locationId: string;
        siteKey: string;
    };
};
type AddNoteToLocationResponse = (Note);
type AddNoteToLocationError = (unknown);
type UpdateNoteOnLocationData = {
    body?: UpdateNoteInput;
    path: {
        locationId: string;
        noteId: string;
        siteKey: string;
    };
};
type UpdateNoteOnLocationResponse = (Note);
type UpdateNoteOnLocationError = (unknown);
type RemoveNoteOnLocationData = {
    path: {
        locationId: string;
        noteId: string;
        siteKey: string;
    };
};
type RemoveNoteOnLocationResponse = (Ok);
type RemoveNoteOnLocationError = (unknown);
type UpdateNoteOrderOnLocationData = {
    body?: UpdateNoteOrderInput;
    path: {
        locationId: string;
        noteId: string;
        siteKey: string;
    };
};
type UpdateNoteOrderOnLocationResponse = (Ok);
type UpdateNoteOrderOnLocationError = (unknown);
type ListLocationTagsData = {
    path: {
        locationId: string;
        siteKey: string;
    };
};
type ListLocationTagsResponse = (LocationTagsResponse);
type ListLocationTagsError = (unknown);
type UpdateLocationTagsData = {
    body?: UpdateLocationTagsInput;
    path: {
        locationId: string;
        siteKey: string;
    };
};
type UpdateLocationTagsResponse = (LocationTagsResponse);
type UpdateLocationTagsError = (unknown);
type ListProductsData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        limit?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: string;
    };
};
type ListProductsResponse = (ProductsListResponse);
type ListProductsError = (unknown);
type CreateProductData = {
    path: {
        siteKey: string;
    };
};
type CreateProductResponse = ((Product & {
    id: string;
    siteId: string;
}));
type CreateProductError = (unknown);
type UpdateProductOrderData = {
    body?: ReorderProductInput;
    path: {
        productId: string;
        siteKey: string;
    };
};
type UpdateProductOrderResponse = ({
    order: Array<(string)>;
});
type UpdateProductOrderError = (unknown);
type GetProductsPublicPreviewData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        limit?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: (string) | null;
        tags?: (string | Array<(string)>);
        type?: 'member';
    };
};
type GetProductsPublicPreviewResponse = ({
    records: Array<Product>;
    count: number;
});
type GetProductsPublicPreviewError = (unknown);
type GetBackendProductData = {
    path: {
        productId: string;
        siteKey: string;
    };
};
type GetBackendProductResponse = ((Product & {
    id: string;
    siteId: string;
}));
type GetBackendProductError = (unknown);
type UpdateProductData = {
    body?: UpdateProductInput;
    path: {
        productId: string;
        siteKey: string;
    };
};
type UpdateProductResponse = ((Product & {
    id: string;
    siteId: string;
}));
type UpdateProductError = (unknown);
type DeleteProductData = {
    path: {
        productId: string;
        siteKey: string;
    };
};
type DeleteProductResponse = ({
    success: boolean;
});
type DeleteProductError = (unknown);
type PublishProductData = {
    path: {
        productId: string;
        siteKey: string;
    };
};
type PublishProductResponse = ({
    publishState: string;
});
type PublishProductError = (unknown);
type AddProductVariantData = {
    path: {
        productId: string;
        siteKey: string;
    };
};
type AddProductVariantResponse = ((ProductVariant & {
    id: string;
}));
type AddProductVariantError = (unknown);
type UpdateVariantOrderOnProductData = {
    body?: ReorderVariantInput;
    path: {
        productId: string;
        siteKey: string;
    };
};
type UpdateVariantOrderOnProductResponse = ({
    order: Array<(string)>;
});
type UpdateVariantOrderOnProductError = (unknown);
type UpdateProductVariantData = {
    body?: UpdateVariantInput;
    path: {
        productId: string;
        siteKey: string;
        variantId: string;
    };
};
type UpdateProductVariantResponse = ((ProductVariant & {
    id: string;
}));
type UpdateProductVariantError = (unknown);
type RemoveProductVariantData = {
    path: {
        productId: string;
        siteKey: string;
        variantId: string;
    };
};
type RemoveProductVariantResponse = ({
    success: boolean;
});
type RemoveProductVariantError = (unknown);
type AddImageToProductData = {
    body?: ProductMediaItemUpload;
    path: {
        productId: string;
        siteKey: string;
    };
};
type AddImageToProductResponse = (AddProductImageResponse);
type AddImageToProductError = (unknown);
type RemoveImageFromProductData = {
    body?: RemoveProductImageInput;
    path: {
        productId: string;
        siteKey: string;
    };
};
type RemoveImageFromProductResponse = ({
    success: boolean;
});
type RemoveImageFromProductError = (unknown);
type AddLocaleToProductData = {
    body?: AddLocaleToProductInput;
    path: {
        productId: string;
        siteKey: string;
    };
};
type AddLocaleToProductResponse = ((Product & {
    id: string;
    siteId: string;
}));
type AddLocaleToProductError = (unknown);
type AddProfileToProductData = {
    body?: AddProfileToProductInput;
    path: {
        productId: string;
        siteKey: string;
    };
};
type AddProfileToProductResponse = ((Product & {
    id: string;
    siteId: string;
}));
type AddProfileToProductError = (unknown);
type RemoveProfileFromProductData = {
    path: {
        productId: string;
        profileId: string;
        siteKey: string;
    };
};
type RemoveProfileFromProductResponse = ({
    ok: boolean;
});
type RemoveProfileFromProductError = (unknown);
type ToggleProfileVisibilityOnProductData = {
    path: {
        productId: string;
        profileId: string;
        siteKey: string;
    };
};
type ToggleProfileVisibilityOnProductResponse = ((Product & {
    id: string;
    siteId: string;
}));
type ToggleProfileVisibilityOnProductError = (unknown);
type UpdateProfileOrderOnProductData = {
    body?: UpdateProfileOrderOnProductInput;
    path: {
        productId: string;
        profileId: string;
        siteKey: string;
    };
};
type UpdateProfileOrderOnProductResponse = (unknown);
type UpdateProfileOrderOnProductError = (unknown);
type ListProductTagsData = {
    path: {
        productId: string;
        siteKey: string;
    };
};
type ListProductTagsResponse = (ProductTagsResponse);
type ListProductTagsError = (unknown);
type UpdateProductTagsData = {
    body?: UpdateProductTagsInput;
    path: {
        productId: string;
        siteKey: string;
    };
};
type UpdateProductTagsResponse = (ProductTagsResponse);
type UpdateProductTagsError = (unknown);
type GetUserData = {
    path: {
        siteKey: string;
        userId: string;
    };
};
type GetUserResponse = (User);
type GetUserError = (unknown);
type UpdateUserData = {
    body?: UpdateUserInput;
    path: {
        siteKey: string;
        userId: string;
    };
};
type UpdateUserResponse = (User);
type UpdateUserError = (unknown);
type DeleteUserData = {
    path: {
        siteKey: string;
        userId: string;
    };
};
type DeleteUserResponse = ({
    ok: boolean;
});
type DeleteUserError = (unknown);
type ListUsersData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        limit?: (number) | null;
        orderBy?: string;
        page?: (number) | null;
        query?: string;
        subscribed?: boolean;
        tags?: (string | Array<(string)>);
    };
};
type ListUsersResponse = (UsersListResponse);
type ListUsersError = (unknown);
type CreateUserData = {
    body?: CreateUserInput;
    path: {
        siteKey: string;
    };
};
type CreateUserResponse = (User);
type CreateUserError = (unknown);
type ImportUsersData = {
    body?: ImportUsersInput;
    path: {
        siteKey: string;
    };
};
type ImportUsersResponse = (ImportUsersResult);
type ImportUsersError = (unknown);
type ListUserTagsData = {
    path: {
        siteKey: string;
        userId: string;
    };
};
type ListUserTagsResponse = (UserTagsResponse);
type ListUserTagsError = (unknown);
type UpdateUserTagsData = {
    body?: UpdateUserTagsInput;
    path: {
        siteKey: string;
        userId: string;
    };
};
type UpdateUserTagsResponse = (UserTagsResponse);
type UpdateUserTagsError = (unknown);
type AddImageToUserData = {
    body?: AddImageToUserInput;
    path: {
        siteKey: string;
        userId: string;
    };
};
type AddImageToUserResponse = (unknown);
type AddImageToUserError = (unknown);
type AddRoleToUserData = {
    body?: AddRoleToUserInput;
    path: {
        siteKey: string;
        userId: string;
    };
};
type AddRoleToUserResponse = (User);
type AddRoleToUserError = (unknown);
type RemoveRoleFromUserData = {
    path: {
        roleId: string;
        siteKey: string;
        userId: string;
    };
};
type RemoveRoleFromUserResponse = ({
    ok: boolean;
    updatedAt: string;
});
type RemoveRoleFromUserError = (unknown);
type GetBackendLinkPreviewData = {
    path: {
        siteKey: string;
    };
    query: {
        url: string;
    };
};
type GetBackendLinkPreviewResponse = (LinkPreview);
type GetBackendLinkPreviewError = (unknown);
type AtprotoOauthStartData = {
    body?: AtprotoOauthStartInput;
    path: {
        siteKey: string;
    };
};
type AtprotoOauthStartResponse2 = (AtprotoOauthStartResponse);
type AtprotoOauthStartError = (unknown);
type AtprotoOauthDisconnectData = {
    path: {
        siteKey: string;
    };
};
type AtprotoOauthDisconnectResponse2 = (AtprotoOauthDisconnectResponse);
type AtprotoOauthDisconnectError = (unknown);
type AtprotoOauthStatusData = {
    path: {
        siteKey: string;
    };
};
type AtprotoOauthStatusResponse2 = (AtprotoOauthStatusResponse);
type AtprotoOauthStatusError = (unknown);
type AtprotoSettingsGetData = {
    path: {
        siteKey: string;
    };
};
type AtprotoSettingsGetResponse = (AtprotoSettingsResponse);
type AtprotoSettingsGetError = (unknown);
type AtprotoSettingsUpdateData = {
    body?: AtprotoSettingsInput;
    path: {
        siteKey: string;
    };
};
type AtprotoSettingsUpdateResponse = (AtprotoSettingsResponse);
type AtprotoSettingsUpdateError = (unknown);
type MetaOauthStartData = {
    path: {
        siteKey: string;
    };
};
type MetaOauthStartResponse2 = (MetaOauthStartResponse);
type MetaOauthStartError = (unknown);
type MetaOauthDisconnectData = {
    path: {
        siteKey: string;
    };
};
type MetaOauthDisconnectResponse2 = (MetaOauthDisconnectResponse);
type MetaOauthDisconnectError = (unknown);
type MetaOauthStatusData = {
    path: {
        siteKey: string;
    };
};
type MetaOauthStatusResponse2 = (MetaOauthStatusResponse);
type MetaOauthStatusError = (unknown);
type GoogleOauthStartData = {
    path: {
        siteKey: string;
    };
};
type GoogleOauthStartResponse2 = (GoogleOauthStartResponse);
type GoogleOauthStartError = (unknown);
type GoogleOauthDisconnectData = {
    path: {
        siteKey: string;
    };
};
type GoogleOauthDisconnectResponse2 = (GoogleOauthDisconnectResponse);
type GoogleOauthDisconnectError = (unknown);
type GoogleOauthStatusData = {
    path: {
        siteKey: string;
    };
};
type GoogleOauthStatusResponse2 = (GoogleOauthStatusResponse);
type GoogleOauthStatusError = (unknown);
type ListMembershipTiersData = {
    path: {
        siteKey: string;
    };
    query?: {
        limit?: number;
        page?: (number) | null;
    };
};
type ListMembershipTiersResponse = ({
    records: Array<MembershipTier>;
});
type ListMembershipTiersError = (unknown);
type GetMembershipTierData = {
    path: {
        id: string;
        siteKey: string;
    };
};
type GetMembershipTierResponse = ({
    records: Array<MembershipTier>;
});
type GetMembershipTierError = (unknown);
type ListMembershipSubscribersData = {
    path: {
        id: string;
        siteKey: string;
    };
    query?: {
        limit?: number;
        page?: (number) | null;
    };
};
type ListMembershipSubscribersResponse = ({
    records: Array<MembershipSubscriber>;
    count: number;
});
type ListMembershipSubscribersError = (unknown);
type GetBackendSiteData = {
    path: {
        siteKey: string;
    };
};
type GetBackendSiteResponse = ((Site & {
    id: string;
}));
type GetBackendSiteError = (unknown);
type UpdateSiteData = {
    body?: UpdateSiteInput;
    path: {
        siteKey: string;
    };
};
type UpdateSiteResponse = ((Site & {
    id: string;
}));
type UpdateSiteError = (unknown);
type ListWebsiteTemplatesData = {
    path: {
        siteKey: string;
    };
};
type ListWebsiteTemplatesResponse = (WebsiteTemplatesList);
type ListWebsiteTemplatesError = (unknown);
type AddLocaleToSiteData = {
    body?: AddSiteLocaleInput;
    path: {
        siteKey: string;
    };
};
type AddLocaleToSiteResponse = ((Site & {
    id: string;
}));
type AddLocaleToSiteError = (unknown);
type RemoveLocaleFromSiteData = {
    path: {
        locale: string;
        siteKey: string;
    };
};
type RemoveLocaleFromSiteResponse = ((Site & {
    id: string;
}));
type RemoveLocaleFromSiteError = (unknown);
type UpdateWebsiteSettingsData = {
    body?: UpdateWebsiteSettingsInput;
    path: {
        siteKey: string;
    };
};
type UpdateWebsiteSettingsResponse = ((Site & {
    id: string;
}));
type UpdateWebsiteSettingsError = (unknown);
type AddImageToSiteData = {
    body?: SiteMediaItemUpload;
    path: {
        siteKey: string;
    };
};
type AddImageToSiteResponse = (AddSiteImageResponse);
type AddImageToSiteError = (unknown);
type RemoveImageFromSiteData = {
    body?: MediaItemUpload;
    path: {
        siteKey: string;
    };
};
type RemoveImageFromSiteResponse = (Ok);
type RemoveImageFromSiteError = (unknown);
type CreateWebsiteData = {
    path: {
        siteKey: string;
    };
};
type CreateWebsiteResponse = (Website);
type CreateWebsiteError = (unknown);
type UpdateWebsiteData = {
    body?: UpdateWebsiteInput;
    path: {
        siteKey: string;
        websiteId: string;
    };
};
type UpdateWebsiteResponse = (Website);
type UpdateWebsiteError = (unknown);
type VerifyWebsiteDomainData = {
    path: {
        siteKey: string;
        websiteId: string;
    };
};
type VerifyWebsiteDomainResponse = (WebsiteDomainStatus);
type VerifyWebsiteDomainError = (unknown);
type AddImageToWebsiteData = {
    body?: MediaItemUpload;
    path: {
        siteKey: string;
        websiteId: string;
    };
};
type AddImageToWebsiteResponse = (AddImageResponse);
type AddImageToWebsiteError = (unknown);
type RemoveImageFromWebsiteData = {
    body?: MediaItemUpload;
    path: {
        siteKey: string;
        websiteId: string;
    };
};
type RemoveImageFromWebsiteResponse = (Ok);
type RemoveImageFromWebsiteError = (unknown);
type AddLogoToWebsiteData = {
    body?: WebsiteLogoMediaItemUpload;
    path: {
        siteKey: string;
        websiteId: string;
    };
};
type AddLogoToWebsiteResponse = (AddWebsiteLogoResponse);
type AddLogoToWebsiteError = (unknown);
type RemoveLogoFromWebsiteData = {
    path: {
        siteKey: string;
        websiteId: string;
    };
};
type RemoveLogoFromWebsiteResponse = (Ok);
type RemoveLogoFromWebsiteError = (unknown);
type AddLocaleToWebsiteData = {
    body?: AddLocaleInput;
    path: {
        siteKey: string;
        websiteId: string;
    };
};
type AddLocaleToWebsiteResponse = (Website);
type AddLocaleToWebsiteError = (unknown);
type TranslateWebsiteContentData = {
    body?: TranslateWebsiteInput;
    path: {
        siteKey: string;
        websiteId: string;
    };
};
type TranslateWebsiteContentResponse = (TranslatedContent);
type TranslateWebsiteContentError = (unknown);
type CreateEventLivestreamData = {
    body?: CreateLivestreamInput;
    path: {
        eventId: string;
        siteKey: string;
    };
};
type CreateEventLivestreamResponse = (LivestreamResponse);
type CreateEventLivestreamError = (unknown);
type GetEventLivestreamData = {
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type GetEventLivestreamResponse = (LivestreamResponse);
type GetEventLivestreamError = (unknown);
type DeleteEventLivestreamData = {
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type DeleteEventLivestreamResponse = ({
    success: boolean;
});
type DeleteEventLivestreamError = (unknown);
type StopEventLivestreamData = {
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type StopEventLivestreamResponse = (StopLivestreamResponse);
type StopEventLivestreamError = (unknown);
type ListSimulcastTargetsData = {
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type ListSimulcastTargetsResponse = (SimulcastTargetList);
type ListSimulcastTargetsError = (unknown);
type CreateSimulcastTargetData = {
    body?: CreateSimulcastTargetInput;
    path: {
        mediaItemId: string;
        siteKey: string;
    };
};
type CreateSimulcastTargetResponse = (SimulcastTarget);
type CreateSimulcastTargetError = (unknown);
type DeleteSimulcastTargetData = {
    path: {
        mediaItemId: string;
        siteKey: string;
        targetId: string;
    };
};
type DeleteSimulcastTargetResponse = ({
    success: boolean;
});
type DeleteSimulcastTargetError = (unknown);
type ListEventsData = {
    path: {
        siteKey: string;
    };
    query?: {
        includeSubEvents?: 'true' | 'false';
        query?: string;
    };
};
type ListEventsResponse = ({
    records: Array<EventRecord>;
});
type ListEventsError = (unknown);
type CreateEventData = {
    body?: CreateEventInput;
    path: {
        siteKey: string;
    };
};
type CreateEventResponse = ((Event & {
    id: string;
    siteId: string;
    slug: string;
}));
type CreateEventError = (unknown);
type GetEventsPublicPreviewData = {
    path: {
        siteKey: string;
    };
    query?: {
        dir?: 'asc' | 'desc';
        featured?: boolean;
        gt?: (number) | null;
        legacyId?: string;
        limit?: number;
        lt?: (number) | null;
        orderBy?: 'startDate' | 'createdAt' | 'updatedAt';
        page?: (number) | null;
        query?: (string) | null;
        rootOnly?: boolean;
        tags?: (string | Array<(string)>);
        upcoming?: boolean;
    };
};
type GetEventsPublicPreviewResponse = ({
    records: Array<Event>;
    count: number;
});
type GetEventsPublicPreviewError = (unknown);
type GetBackendEventData = {
    path: {
        id: string;
        siteKey: string;
    };
};
type GetBackendEventResponse = (EventRecord);
type GetBackendEventError = (unknown);
type UpdateEventData = {
    body?: UpdateEventInput;
    path: {
        id: string;
        siteKey: string;
    };
};
type UpdateEventResponse = (EventRecord);
type UpdateEventError = (unknown);
type DeleteEventData = {
    path: {
        id: string;
        siteKey: string;
    };
};
type DeleteEventResponse = (unknown);
type DeleteEventError = (unknown);
type DuplicateEventData = {
    path: {
        id: string;
        siteKey: string;
    };
};
type DuplicateEventResponse = (EventRecord);
type DuplicateEventError = (unknown);
type GetEventProfilesData = {
    path: {
        eventId: string;
        siteKey: string;
    };
};
type GetEventProfilesResponse = (EventProfiles);
type GetEventProfilesError = (unknown);
type AddProfileToEventData = {
    body?: AddProfileToEventInput;
    path: {
        eventId: string;
        siteKey: string;
    };
};
type AddProfileToEventResponse = ((Event & {
    id: string;
    siteId: string;
    slug: string;
}));
type AddProfileToEventError = (unknown);
type RemoveProfileFromEventData = {
    path: {
        eventId: string;
        profileId: string;
        siteKey: string;
    };
};
type RemoveProfileFromEventResponse = (unknown);
type RemoveProfileFromEventError = (unknown);
type GetEventRelationsData = {
    path: {
        id: string;
        siteKey: string;
    };
};
type GetEventRelationsResponse = ((EventRelations & {
    hasParent?: boolean;
    hasChildren?: boolean;
    parents?: Array<unknown>;
    subEvents?: Array<unknown>;
}));
type GetEventRelationsError = (unknown);
type AddEventRelationData = {
    body?: EventRelationInput;
    path: {
        id: string;
        siteKey: string;
    };
};
type AddEventRelationResponse = ((EventRelations & {
    hasParent?: boolean;
    hasChildren?: boolean;
    parents?: Array<unknown>;
    subEvents?: Array<unknown>;
}));
type AddEventRelationError = (unknown);
type RemoveEventRelationData = {
    body?: EventRelationInput;
    path: {
        id: string;
        siteKey: string;
    };
};
type RemoveEventRelationResponse = ((EventRelations & {
    hasParent?: boolean;
    hasChildren?: boolean;
    parents?: Array<unknown>;
    subEvents?: Array<unknown>;
}));
type RemoveEventRelationError = (unknown);
type AddImageToEventData = {
    body?: EventMediaItemUpload;
    path: {
        id: string;
        siteKey: string;
    };
};
type AddImageToEventResponse = (AddEventImageResponse);
type AddImageToEventError = (unknown);
type RemoveImageFromEventData = {
    body?: RemoveEventImageInput;
    path: {
        id: string;
        siteKey: string;
    };
};
type RemoveImageFromEventResponse = (unknown);
type RemoveImageFromEventError = (unknown);
type ListEventTagsData = {
    path: {
        id: string;
        siteKey: string;
    };
};
type ListEventTagsResponse = (EventTagsResponse);
type ListEventTagsError = (unknown);
type UpdateEventTagsData = {
    body?: UpdateEventTagsInput;
    path: {
        id: string;
        siteKey: string;
    };
};
type UpdateEventTagsResponse = (EventTagsResponse);
type UpdateEventTagsError = (unknown);
type ListEventNotesData = {
    path: {
        eventId: string;
        siteKey: string;
    };
};
type ListEventNotesResponse = (EventNotesResponse);
type ListEventNotesError = (unknown);
type AddNoteToEventData = {
    path: {
        eventId: string;
        siteKey: string;
    };
};
type AddNoteToEventResponse = (EventNote);
type AddNoteToEventError = (unknown);
type UpdateNoteOnEventData = {
    body?: UpdateEventNoteInput;
    path: {
        eventId: string;
        noteId: string;
        siteKey: string;
    };
};
type UpdateNoteOnEventResponse = (EventNote);
type UpdateNoteOnEventError = (unknown);
type RemoveNoteOnEventData = {
    path: {
        eventId: string;
        noteId: string;
        siteKey: string;
    };
};
type RemoveNoteOnEventResponse = (EventNoteOk);
type RemoveNoteOnEventError = (unknown);
type UpdateNoteOrderOnEventData = {
    body?: UpdateEventNoteOrderInput;
    path: {
        eventId: string;
        noteId: string;
        siteKey: string;
    };
};
type UpdateNoteOrderOnEventResponse = (EventNoteOrderOk);
type UpdateNoteOrderOnEventError = (unknown);
type PublishEventData = {
    path: {
        eventId: string;
        siteKey: string;
    };
};
type PublishEventResponse = (EventRecord);
type PublishEventError = (unknown);
type UnpublishEventData = {
    body?: UnpublishEventInput;
    path: {
        eventId: string;
        siteKey: string;
    };
};
type UnpublishEventResponse = (EventRecord);
type UnpublishEventError = (unknown);
type ToggleProfileVisibilityOnEventData = {
    path: {
        eventId: string;
        profileId: string;
        siteKey: string;
    };
};
type ToggleProfileVisibilityOnEventResponse = (EventRecord);
type ToggleProfileVisibilityOnEventError = (unknown);
type UpdateProfileOrderOnEventData = {
    body?: EventChildOrderInput;
    path: {
        eventId: string;
        profileId: string;
        siteKey: string;
    };
};
type UpdateProfileOrderOnEventResponse = (unknown);
type UpdateProfileOrderOnEventError = (unknown);
type UpdateTicketOrderOnEventData = {
    body?: EventChildOrderInput;
    path: {
        eventId: string;
        siteKey: string;
        ticketId: string;
    };
};
type UpdateTicketOrderOnEventResponse = (unknown);
type UpdateTicketOrderOnEventError = (unknown);
type AddTicketToEventData = {
    body?: AttachTicketToEventInput;
    path: {
        eventId: string;
        siteKey: string;
    };
};
type AddTicketToEventResponse = (EventRecord);
type AddTicketToEventError = (unknown);
type UpdateTicketOnEventData = {
    body?: UpdateTicketOnEventInput;
    path: {
        eventId: string;
        siteKey: string;
        ticketId: string;
    };
};
type UpdateTicketOnEventResponse = (TicketOnEventRecord);
type UpdateTicketOnEventError = (unknown);
type RemoveTicketFromEventData = {
    path: {
        eventId: string;
        siteKey: string;
        ticketId: string;
    };
};
type RemoveTicketFromEventResponse = (OkRecord);
type RemoveTicketFromEventError = (unknown);
type AddLocationToEventData = {
    body?: AttachLocationToEventInput;
    path: {
        eventId: string;
        siteKey: string;
    };
};
type AddLocationToEventResponse = (EventRecord);
type AddLocationToEventError = (unknown);
type AddUserToEventData = {
    body?: AddUserToEventInput;
    path: {
        eventId: string;
        siteKey: string;
    };
};
type AddUserToEventResponse = ((Event & {
    id: string;
    siteId: string;
    slug: string;
}));
type AddUserToEventError = (unknown);
type AddLocaleToEventData = {
    body?: AddLocaleToEventInput;
    path: {
        id: string;
        siteKey: string;
    };
};
type AddLocaleToEventResponse = (EventRecord);
type AddLocaleToEventError = (unknown);
type UpdateUserOnEventData = {
    body?: UpdateUserOnEventInput;
    path: {
        eventId: string;
        siteKey: string;
        userId: string;
    };
};
type UpdateUserOnEventResponse = ((Event & {
    id: string;
    siteId: string;
    slug: string;
}));
type UpdateUserOnEventError = (unknown);
type RemoveUserFromEventData = {
    path: {
        eventId: string;
        siteKey: string;
        userId: string;
    };
};
type RemoveUserFromEventResponse = ((Event & {
    id: string;
    siteId: string;
    slug: string;
}));
type RemoveUserFromEventError = (unknown);

export type { AddImageResponse as $, GetProfileEventsResponse as A, GetProfileProductsData as B, GetProfileProductsResponse as C, GetProfilesData as D, Event as E, GetProfilesResponse as F, GetEventData as G, GetTagsData as H, GetTagsResponse as I, ListSiteDomainsResponse as J, SearchSiteData as K, LocalizedContent as L, SearchSiteResults as M, NewsDates as N, AccessRole as O, PublicSignInResponse as P, AccessZonesResponse as Q, AddCustomDomainData as R, Site as S, AddCustomDomainError as T, AddCustomDomainResponse as U, AddDomainInput as V, AddDomainResponse as W, AddEventImageResponse as X, AddEventRelationData as Y, AddEventRelationError as Z, AddEventRelationResponse as _, PublicSignUpResponse as a, AddLocationToEventData as a$, AddImageToEventData as a0, AddImageToEventError as a1, AddImageToEventResponse as a2, AddImageToLocationData as a3, AddImageToLocationError as a4, AddImageToLocationResponse as a5, AddImageToMailingListData as a6, AddImageToMailingListError as a7, AddImageToMailingListResponse as a8, AddImageToNoteData as a9, AddLocaleInput as aA, AddLocaleToEventData as aB, AddLocaleToEventError as aC, AddLocaleToEventInput as aD, AddLocaleToEventResponse as aE, AddLocaleToLocationData as aF, AddLocaleToLocationError as aG, AddLocaleToLocationInput as aH, AddLocaleToLocationResponse as aI, AddLocaleToPageData as aJ, AddLocaleToPageError as aK, AddLocaleToPageInput as aL, AddLocaleToPageResponse as aM, AddLocaleToProductData as aN, AddLocaleToProductError as aO, AddLocaleToProductInput as aP, AddLocaleToProductResponse as aQ, AddLocaleToProfileData as aR, AddLocaleToProfileError as aS, AddLocaleToProfileInput as aT, AddLocaleToProfileResponse as aU, AddLocaleToSiteData as aV, AddLocaleToSiteError as aW, AddLocaleToSiteResponse as aX, AddLocaleToWebsiteData as aY, AddLocaleToWebsiteError as aZ, AddLocaleToWebsiteResponse as a_, AddImageToNoteError as aa, AddImageToNoteInput as ab, AddImageToNoteResponse as ac, AddImageToNoteResponse2 as ad, AddImageToPageData as ae, AddImageToPageError as af, AddImageToPageResponse as ag, AddImageToProductData as ah, AddImageToProductError as ai, AddImageToProductResponse as aj, AddImageToProfileData as ak, AddImageToProfileError as al, AddImageToProfileResponse as am, AddImageToSiteData as an, AddImageToSiteError as ao, AddImageToSiteResponse as ap, AddImageToUserData as aq, AddImageToUserError as ar, AddImageToUserInput as as, AddImageToUserResponse as at, AddImageToWebsiteData as au, AddImageToWebsiteError as av, AddImageToWebsiteResponse as aw, AddItemToMediaCollectionData as ax, AddItemToMediaCollectionError as ay, AddItemToMediaCollectionResponse as az, PublicSignOutResponse as b, AddUserToProfileError as b$, AddLocationToEventError as b0, AddLocationToEventResponse as b1, AddLogoToWebsiteData as b2, AddLogoToWebsiteError as b3, AddLogoToWebsiteResponse as b4, AddMailingListImageResponse as b5, AddMediaItemToCollectionInput as b6, AddNoteToEventData as b7, AddNoteToEventError as b8, AddNoteToEventResponse as b9, AddProfileToProductResponse as bA, AddRoleToMediaCollectionData as bB, AddRoleToMediaCollectionError as bC, AddRoleToMediaCollectionInput as bD, AddRoleToMediaCollectionResponse as bE, AddRoleToMediaItemData as bF, AddRoleToMediaItemError as bG, AddRoleToMediaItemInput as bH, AddRoleToMediaItemResponse as bI, AddRoleToPageData as bJ, AddRoleToPageError as bK, AddRoleToPageInput as bL, AddRoleToPageResponse as bM, AddRoleToUserData as bN, AddRoleToUserError as bO, AddRoleToUserInput as bP, AddRoleToUserResponse as bQ, AddSiteImageResponse as bR, AddSiteLocaleInput as bS, AddTicketToEventData as bT, AddTicketToEventError as bU, AddTicketToEventResponse as bV, AddUserToEventData as bW, AddUserToEventError as bX, AddUserToEventInput as bY, AddUserToEventResponse as bZ, AddUserToProfileData as b_, AddNoteToLocationData as ba, AddNoteToLocationError as bb, AddNoteToLocationResponse as bc, AddNoteToProfileData as bd, AddNoteToProfileError as be, AddNoteToProfileResponse as bf, AddPageImageResponse as bg, AddParentToPageData as bh, AddParentToPageError as bi, AddParentToPageInput as bj, AddParentToPageResponse as bk, AddProductImageResponse as bl, AddProductVariantData as bm, AddProductVariantError as bn, AddProductVariantResponse as bo, AddProfileToEventData as bp, AddProfileToEventError as bq, AddProfileToEventInput as br, AddProfileToEventResponse as bs, AddProfileToPageData as bt, AddProfileToPageError as bu, AddProfileToPageInput as bv, AddProfileToPageResponse as bw, AddProfileToProductData as bx, AddProfileToProductError as by, AddProfileToProductInput as bz, PublicRequestOtpResponse as c, CreateEventLivestreamResponse as c$, AddUserToProfileInput as c0, AddUserToProfileResponse as c1, AddWebsiteLogoResponse as c2, AtprotoOauthDisconnectData as c3, AtprotoOauthDisconnectError as c4, AtprotoOauthDisconnectResponse as c5, AtprotoOauthDisconnectResponse2 as c6, AtprotoOauthStartData as c7, AtprotoOauthStartError as c8, AtprotoOauthStartInput as c9, AttachProfileToTagResponse as cA, AttachTagRelationResponse as cB, AttachTicketToEventInput as cC, AttacheventsToTagInput as cD, AttachpagesToTagInput as cE, AttachproductsToTagInput as cF, AttachprofilesToTagInput as cG, BatchEmail as cH, BatchPagination as cI, BatchSendOutcome as cJ, BatchSendResult as cK, BustCacheResponse as cL, BustPageCacheData as cM, BustPageCacheError as cN, BustPageCacheResponse as cO, CreateAndSendBatchData as cP, CreateAndSendBatchError as cQ, CreateAndSendBatchResponse as cR, CreateDraftBatchData as cS, CreateDraftBatchError as cT, CreateDraftBatchInput as cU, CreateDraftBatchResponse as cV, CreateEventData as cW, CreateEventError as cX, CreateEventInput as cY, CreateEventLivestreamData as cZ, CreateEventLivestreamError as c_, AtprotoOauthStartResponse as ca, AtprotoOauthStartResponse2 as cb, AtprotoOauthStatusData as cc, AtprotoOauthStatusError as cd, AtprotoOauthStatusResponse as ce, AtprotoOauthStatusResponse2 as cf, AtprotoSettingsGetData as cg, AtprotoSettingsGetError as ch, AtprotoSettingsGetResponse as ci, AtprotoSettingsInput as cj, AtprotoSettingsResponse as ck, AtprotoSettingsUpdateData as cl, AtprotoSettingsUpdateError as cm, AtprotoSettingsUpdateResponse as cn, AttachEventToTagData as co, AttachEventToTagError as cp, AttachEventToTagResponse as cq, AttachLocationToEventInput as cr, AttachPageToTagData as cs, AttachPageToTagError as ct, AttachPageToTagResponse as cu, AttachProductToTagData as cv, AttachProductToTagError as cw, AttachProductToTagResponse as cx, AttachProfileToTagData as cy, AttachProfileToTagError as cz, PublicVerifyOtpResponse as d, DeleteEventResponse as d$, CreateEventResponse as d0, CreateLivestreamInput as d1, CreateLocationData as d2, CreateLocationError as d3, CreateLocationInput as d4, CreateLocationResponse as d5, CreateMailingListData as d6, CreateMailingListError as d7, CreateMailingListInput as d8, CreateMailingListResponse as d9, CreateSiteApiKeyInput as dA, CreateSiteApiKeyResponse as dB, CreateSiteApiKeyResponse2 as dC, CreateTagData as dD, CreateTagError as dE, CreateTagInput as dF, CreateTagResponse as dG, CreateTicketData as dH, CreateTicketError as dI, CreateTicketInput as dJ, CreateTicketResponse as dK, CreateUserData as dL, CreateUserError as dM, CreateUserInput as dN, CreateUserResponse as dO, CreateWebsiteData as dP, CreateWebsiteError as dQ, CreateWebsiteResponse as dR, CustomSchemaData as dS, DeleteBatchData as dT, DeleteBatchError as dU, DeleteBatchResponse as dV, DeleteEventData as dW, DeleteEventError as dX, DeleteEventLivestreamData as dY, DeleteEventLivestreamError as dZ, DeleteEventLivestreamResponse as d_, CreateMediaCollectionData as da, CreateMediaCollectionError as db, CreateMediaCollectionInput as dc, CreateMediaCollectionResponse as dd, CreatePageData as de, CreatePageError as df, CreatePageInput as dg, CreatePageResponse as dh, CreateProductData as di, CreateProductError as dj, CreateProductResponse as dk, CreateProfileData as dl, CreateProfileError as dm, CreateProfileInput as dn, CreateProfileResponse as dp, CreateRoleData as dq, CreateRoleError as dr, CreateRoleInput as ds, CreateRoleResponse as dt, CreateSimulcastTargetData as du, CreateSimulcastTargetError as dv, CreateSimulcastTargetInput as dw, CreateSimulcastTargetResponse as dx, CreateSiteApiKeyData as dy, CreateSiteApiKeyError as dz, PublicSession as e, EmailSendHistory as e$, DeleteMailingListData as e0, DeleteMailingListError as e1, DeleteMailingListResponse as e2, DeleteMediaCollectionData as e3, DeleteMediaCollectionError as e4, DeleteMediaCollectionResponse as e5, DeleteMediaItemData as e6, DeleteMediaItemError as e7, DeleteMediaItemResponse as e8, DeletePageData as e9, DnsRecord as eA, DomainStatus as eB, DraftBatchResult as eC, DuplicateEventData as eD, DuplicateEventError as eE, DuplicateEventResponse as eF, DuplicatePageData as eG, DuplicatePageError as eH, DuplicatePageResponse as eI, Email as eJ, EmailAudience as eK, EmailAudienceCount as eL, EmailAudienceMember as eM, EmailAudiencePeople as eN, EmailAudiencePreview as eO, EmailBatch as eP, EmailBatchContent as eQ, EmailBatchDetail as eR, EmailBatchPreview as eS, EmailBatchesResponse as eT, EmailConfig as eU, EmailConfigInput as eV, EmailMailingListCount as eW, EmailMailingListCounts as eX, EmailRecordAudience as eY, EmailRecordAudienceResponse as eZ, EmailRecordTestSendInput as e_, DeletePageError as ea, DeletePageResponse as eb, DeleteProductData as ec, DeleteProductError as ed, DeleteProductResponse as ee, DeleteResponse as ef, DeleteRoleData as eg, DeleteRoleError as eh, DeleteRoleResponse as ei, DeleteSimulcastTargetData as ej, DeleteSimulcastTargetError as ek, DeleteSimulcastTargetResponse as el, DeleteTicketData as em, DeleteTicketError as en, DeleteTicketResponse as eo, DeleteUserData as ep, DeleteUserError as eq, DeleteUserResponse as er, DetachMediaItemFromEntityData as es, DetachMediaItemFromEntityError as et, DetachMediaItemFromEntityResponse as eu, DetachMediaItemInput as ev, DetachMediaItemResponse as ew, DisconnectStripeConnectData as ex, DisconnectStripeConnectError as ey, DisconnectStripeConnectResponse as ez, PublicGetSessionResponse as f, GetEmailBatchesData as f$, EmailSendHistoryPoint as f0, EmailStats as f1, EmailUsage as f2, EmailsResponse as f3, EnrollMfaFactorData as f4, EnrollMfaFactorError as f5, EnrollMfaFactorResponse as f6, EntityMediaCount as f7, EntityMediaItems as f8, EventChildOrderInput as f9, GetBackendProfileData as fA, GetBackendProfileError as fB, GetBackendProfileEventsData as fC, GetBackendProfileEventsError as fD, GetBackendProfileEventsResponse as fE, GetBackendProfileProductsData as fF, GetBackendProfileProductsError as fG, GetBackendProfileProductsResponse as fH, GetBackendProfileResponse as fI, GetBackendSiteData as fJ, GetBackendSiteError as fK, GetBackendSiteResponse as fL, GetDomainStatusData as fM, GetDomainStatusError as fN, GetDomainStatusResponse as fO, GetEmailAudienceCountData as fP, GetEmailAudienceCountError as fQ, GetEmailAudienceCountResponse as fR, GetEmailAudiencePeopleData as fS, GetEmailAudiencePeopleError as fT, GetEmailAudiencePeopleResponse as fU, GetEmailAudiencePreviewData as fV, GetEmailAudiencePreviewError as fW, GetEmailAudiencePreviewResponse as fX, GetEmailBatchData as fY, GetEmailBatchError as fZ, GetEmailBatchResponse as f_, EventMediaItemUpload as fa, EventNote as fb, EventNoteOk as fc, EventNoteOrderOk as fd, EventNotesResponse as fe, EventProfiles as ff, EventRecord as fg, EventReference as fh, EventRelationInput as fi, EventRelations as fj, EventTagsResponse as fk, ExportMailingListData as fl, ExportMailingListError as fm, ExportMailingListResponse as fn, GetBackendEventData as fo, GetBackendEventError as fp, GetBackendEventResponse as fq, GetBackendLinkPreviewData as fr, GetBackendLinkPreviewError as fs, GetBackendLinkPreviewResponse as ft, GetBackendPageData as fu, GetBackendPageError as fv, GetBackendPageResponse as fw, GetBackendProductData as fx, GetBackendProductError as fy, GetBackendProductResponse as fz, GetEventDatesData as g, GetMediaCollectionResponse as g$, GetEmailBatchesError as g0, GetEmailBatchesResponse as g1, GetEmailByIdData as g2, GetEmailByIdError as g3, GetEmailByIdResponse as g4, GetEmailConfigData as g5, GetEmailConfigError as g6, GetEmailConfigResponse as g7, GetEmailMailingListCountsData as g8, GetEmailMailingListCountsError as g9, GetEventProfilesError as gA, GetEventProfilesResponse as gB, GetEventRelationsData as gC, GetEventRelationsError as gD, GetEventRelationsResponse as gE, GetEventResponse as gF, GetEventsError as gG, GetEventsPublicPreviewData as gH, GetEventsPublicPreviewError as gI, GetEventsPublicPreviewResponse as gJ, GetImageDescriptionData as gK, GetImageDescriptionError as gL, GetImageDescriptionResponse as gM, GetLocationData as gN, GetLocationError as gO, GetLocationNotesData as gP, GetLocationNotesError as gQ, GetLocationNotesResponse as gR, GetLocationResponse as gS, GetMailingListData as gT, GetMailingListError as gU, GetMailingListResponse as gV, GetMailingListsData as gW, GetMailingListsError as gX, GetMailingListsResponse as gY, GetMediaCollectionData as gZ, GetMediaCollectionError as g_, GetEmailMailingListCountsResponse as ga, GetEmailRecordAudienceData as gb, GetEmailRecordAudienceError as gc, GetEmailRecordAudienceResponse as gd, GetEmailSendHistoryData as ge, GetEmailSendHistoryError as gf, GetEmailSendHistoryResponse as gg, GetEmailStatsData as gh, GetEmailStatsError as gi, GetEmailStatsResponse as gj, GetEmailUsageData as gk, GetEmailUsageError as gl, GetEmailUsageResponse as gm, GetEmailsData as gn, GetEmailsError as go, GetEmailsResponse as gp, GetEntityMediaCountData as gq, GetEntityMediaCountError as gr, GetEntityMediaCountResponse as gs, GetEventDatesError as gt, GetEventDatesResponse as gu, GetEventError as gv, GetEventLivestreamData as gw, GetEventLivestreamError as gx, GetEventLivestreamResponse as gy, GetEventProfilesData as gz, EventDates as h, GoogleOauthDisconnectData as h$, GetMediaEmbedData as h0, GetMediaEmbedError as h1, GetMediaEmbedResponse as h2, GetMediaShareData as h3, GetMediaShareError as h4, GetMediaShareResponse as h5, GetMembershipTierData as h6, GetMembershipTierError as h7, GetMembershipTierResponse as h8, GetNewsArticleError as h9, GetProfilePagesError as hA, GetProfilePagesResponse as hB, GetProfileProductsError as hC, GetProfileResponse as hD, GetProfilesError as hE, GetProfilesPublicPreviewData as hF, GetProfilesPublicPreviewError as hG, GetProfilesPublicPreviewResponse as hH, GetPublicLinkPreviewData as hI, GetPublicLinkPreviewError as hJ, GetPublicLinkPreviewResponse as hK, GetRoleData as hL, GetRoleError as hM, GetRoleResponse as hN, GetSiteByDomainData as hO, GetSiteByDomainError as hP, GetSiteByDomainResponse as hQ, GetSiteData as hR, GetSiteError as hS, GetSiteResponse as hT, GetTagData as hU, GetTagError as hV, GetTagResponse as hW, GetTagsError as hX, GetUserData as hY, GetUserError as hZ, GetUserResponse as h_, GetNewsDatesError as ha, GetNewsDatesResponse as hb, GetNewsError as hc, GetNewsPublicPreviewData as hd, GetNewsPublicPreviewError as he, GetNewsPublicPreviewResponse as hf, GetPageError as hg, GetPagesError as hh, GetPagesPublicPreviewData as hi, GetPagesPublicPreviewError as hj, GetPagesPublicPreviewResponse as hk, GetPlaybackTokenData as hl, GetPlaybackTokenError as hm, GetPlaybackTokenResponse as hn, GetProductError as ho, GetProductResponse as hp, GetProductsError as hq, GetProductsPublicPreviewData as hr, GetProductsPublicPreviewError as hs, GetProductsPublicPreviewResponse as ht, GetProfileError as hu, GetProfileEventsError as hv, GetProfileNotesData as hw, GetProfileNotesError as hx, GetProfileNotesResponse as hy, GetProfilePagesData as hz, GetEventsData as i, ListMfaFactorsData as i$, GoogleOauthDisconnectError as i0, GoogleOauthDisconnectResponse as i1, GoogleOauthDisconnectResponse2 as i2, GoogleOauthStartData as i3, GoogleOauthStartError as i4, GoogleOauthStartResponse as i5, GoogleOauthStartResponse2 as i6, GoogleOauthStatusData as i7, GoogleOauthStatusError as i8, GoogleOauthStatusResponse as i9, ListEventsData as iA, ListEventsError as iB, ListEventsResponse as iC, ListLocationTagsData as iD, ListLocationTagsError as iE, ListLocationTagsResponse as iF, ListLocationsData as iG, ListLocationsError as iH, ListLocationsResponse as iI, ListMediaCollectionRolesData as iJ, ListMediaCollectionRolesError as iK, ListMediaCollectionRolesResponse as iL, ListMediaCollectionsData as iM, ListMediaCollectionsError as iN, ListMediaCollectionsResponse as iO, ListMediaItemDownloadsData as iP, ListMediaItemDownloadsError as iQ, ListMediaItemDownloadsResponse as iR, ListMediaItemRolesData as iS, ListMediaItemRolesError as iT, ListMediaItemRolesResponse as iU, ListMembershipSubscribersData as iV, ListMembershipSubscribersError as iW, ListMembershipSubscribersResponse as iX, ListMembershipTiersData as iY, ListMembershipTiersError as iZ, ListMembershipTiersResponse as i_, GoogleOauthStatusResponse2 as ia, ImageDescription as ib, ImageDescriptionInput as ic, ImportUsersData as id, ImportUsersError as ie, ImportUsersInput as ig, ImportUsersResponse as ih, ImportUsersResult as ii, LinkPreview as ij, ListAccessZonesData as ik, ListAccessZonesError as il, ListAccessZonesResponse as im, ListChildTagsData as io, ListChildTagsError as ip, ListChildTagsResponse as iq, ListEntityMediaItemsData as ir, ListEntityMediaItemsError as is, ListEntityMediaItemsResponse as it, ListEventNotesData as iu, ListEventNotesError as iv, ListEventNotesResponse as iw, ListEventTagsData as ix, ListEventTagsError as iy, ListEventTagsResponse as iz, GetEventsResponse as j, LocationTagsResponse as j$, ListMfaFactorsError as j0, ListMfaFactorsResponse as j1, ListPageTagsData as j2, ListPageTagsError as j3, ListPageTagsResponse as j4, ListPagesData as j5, ListPagesError as j6, ListPagesResponse as j7, ListParentTagsData as j8, ListParentTagsError as j9, ListSiteApiKeysError as jA, ListSiteApiKeysResponse as jB, ListSiteDomainsData as jC, ListSiteDomainsError as jD, ListTagRelationsData as jE, ListTagRelationsError as jF, ListTagRelationsResponse as jG, ListTagsData as jH, ListTagsError as jI, ListTagsResponse as jJ, ListTicketsData as jK, ListTicketsError as jL, ListTicketsResponse as jM, ListUserTagsData as jN, ListUserTagsError as jO, ListUserTagsResponse as jP, ListUsersData as jQ, ListUsersError as jR, ListUsersResponse as jS, ListWebsiteTemplatesData as jT, ListWebsiteTemplatesError as jU, ListWebsiteTemplatesResponse as jV, LivestreamResponse as jW, Location as jX, LocationMediaItemUpload as jY, LocationNotesResponse as jZ, LocationSlim as j_, ListParentTagsResponse as ja, ListProductTagsData as jb, ListProductTagsError as jc, ListProductTagsResponse as jd, ListProductsData as je, ListProductsError as jf, ListProductsResponse as jg, ListProfileTagsData as jh, ListProfileTagsError as ji, ListProfileTagsResponse as jj, ListProfilesData as jk, ListProfilesError as jl, ListProfilesResponse as jm, ListRoleUsersData as jn, ListRoleUsersError as jo, ListRoleUsersResponse as jp, ListRoleVocabularyData as jq, ListRoleVocabularyError as jr, ListRoleVocabularyResponse as js, ListRolesData as jt, ListRolesError as ju, ListRolesResponse as jv, ListSimulcastTargetsData as jw, ListSimulcastTargetsError as jx, ListSimulcastTargetsResponse as jy, ListSiteApiKeysData as jz, GetNewsData as k, PublicMailingListSignupError as k$, LocationsListResponse as k0, MailingList as k1, MailingListFilter as k2, MailingListImage as k3, MailingListMediaItemUpload as k4, MailingListsResponse as k5, MediaCollection as k6, MediaCollectionRole as k7, MediaDownload as k8, MediaDownloads as k9, Note as kA, Ok as kB, OkRecord as kC, Page as kD, PageMediaItemUpload as kE, PageTagsResponse as kF, PagesListResponse as kG, Pagination as kH, PlaybackToken as kI, PreviewEmailBatchData as kJ, PreviewEmailBatchError as kK, PreviewEmailBatchResponse as kL, ProductMediaItemUpload as kM, ProductTagsResponse as kN, ProductVariant as kO, ProductsListResponse as kP, ProfileConnectedRecords as kQ, ProfileMediaItemUpload as kR, ProfilePreview as kS, ProfileSlim as kT, ProfileTagsResponse as kU, ProfilesListResponse as kV, PublicAuthRefusal as kW, PublicGetSessionData as kX, PublicGetSessionError as kY, PublicLinkPreview as kZ, PublicMailingListSignupData as k_, MediaEmbed as ka, MediaItem as kb, MediaItemRole as kc, MediaItemUpload as kd, MediaOriginalDownload as ke, MediaShare as kf, MembershipSubscriber as kg, MembershipTier as kh, MetaOauthDisconnectData as ki, MetaOauthDisconnectError as kj, MetaOauthDisconnectResponse as kk, MetaOauthDisconnectResponse2 as kl, MetaOauthStartData as km, MetaOauthStartError as kn, MetaOauthStartResponse as ko, MetaOauthStartResponse2 as kp, MetaOauthStatusData as kq, MetaOauthStatusError as kr, MetaOauthStatusResponse as ks, MetaOauthStatusResponse2 as kt, MfaEnroll as ku, MfaEnrollInput as kv, MfaFactorsList as kw, MfaOk as kx, MfaUnenrollInput as ky, MfaVerifyInput as kz, GetNewsResponse as l, RemoveItemFromMediaCollectionResponse as l$, PublicMailingListSignupResponse as l0, PublicRequestOtpData as l1, PublicRequestOtpError as l2, PublicSignInData as l3, PublicSignInError as l4, PublicSignOutData as l5, PublicSignOutError as l6, PublicSignUpData as l7, PublicSignUpError as l8, PublicVerifyOtpData as l9, RemoveEventRelationResponse as lA, RemoveImageFromEventData as lB, RemoveImageFromEventError as lC, RemoveImageFromEventResponse as lD, RemoveImageFromLocationData as lE, RemoveImageFromLocationError as lF, RemoveImageFromLocationResponse as lG, RemoveImageFromMailingListData as lH, RemoveImageFromMailingListError as lI, RemoveImageFromMailingListResponse as lJ, RemoveImageFromPageData as lK, RemoveImageFromPageError as lL, RemoveImageFromPageResponse as lM, RemoveImageFromProductData as lN, RemoveImageFromProductError as lO, RemoveImageFromProductResponse as lP, RemoveImageFromProfileData as lQ, RemoveImageFromProfileError as lR, RemoveImageFromProfileResponse as lS, RemoveImageFromSiteData as lT, RemoveImageFromSiteError as lU, RemoveImageFromSiteResponse as lV, RemoveImageFromWebsiteData as lW, RemoveImageFromWebsiteError as lX, RemoveImageFromWebsiteResponse as lY, RemoveItemFromMediaCollectionData as lZ, RemoveItemFromMediaCollectionError as l_, PublicVerifyOtpError as la, PublishEventData as lb, PublishEventError as lc, PublishEventResponse as ld, PublishLocationData as le, PublishLocationError as lf, PublishLocationResponse as lg, PublishPageData as lh, PublishPageError as li, PublishPageResponse as lj, PublishProductData as lk, PublishProductError as ll, PublishProductResponse as lm, PublishProfileData as ln, PublishProfileError as lo, PublishProfileResponse as lp, PublishState as lq, PublishStateResponse as lr, QueuedBatchResult as ls, Recipient as lt, RemoveCustomDomainData as lu, RemoveCustomDomainError as lv, RemoveCustomDomainResponse as lw, RemoveEventImageInput as lx, RemoveEventRelationData as ly, RemoveEventRelationError as lz, GetNewsArticleData as m, RequestMediaItemOriginalDownloadError as m$, RemoveLocaleFromSiteData as m0, RemoveLocaleFromSiteError as m1, RemoveLocaleFromSiteResponse as m2, RemoveLocationImageInput as m3, RemoveLogoFromWebsiteData as m4, RemoveLogoFromWebsiteError as m5, RemoveLogoFromWebsiteResponse as m6, RemoveNoteOnEventData as m7, RemoveNoteOnEventError as m8, RemoveNoteOnEventResponse as m9, RemoveRoleFromMediaCollectionResponse as mA, RemoveRoleFromMediaItemData as mB, RemoveRoleFromMediaItemError as mC, RemoveRoleFromMediaItemResponse as mD, RemoveRoleFromPageData as mE, RemoveRoleFromPageError as mF, RemoveRoleFromPageResponse as mG, RemoveRoleFromPageResponse2 as mH, RemoveRoleFromUserData as mI, RemoveRoleFromUserError as mJ, RemoveRoleFromUserResponse as mK, RemoveTicketFromEventData as mL, RemoveTicketFromEventError as mM, RemoveTicketFromEventResponse as mN, RemoveUserFromEventData as mO, RemoveUserFromEventError as mP, RemoveUserFromEventResponse as mQ, RemoveUserFromProfileData as mR, RemoveUserFromProfileError as mS, RemoveUserFromProfileResponse as mT, ReorderMediaCollectionItemData as mU, ReorderMediaCollectionItemError as mV, ReorderMediaCollectionItemInput as mW, ReorderMediaCollectionItemResponse as mX, ReorderProductInput as mY, ReorderVariantInput as mZ, RequestMediaItemOriginalDownloadData as m_, RemoveNoteOnLocationData as ma, RemoveNoteOnLocationError as mb, RemoveNoteOnLocationResponse as mc, RemoveNoteOnProfileData as md, RemoveNoteOnProfileError as me, RemoveNoteOnProfileResponse as mf, RemovePageImageInput as mg, RemoveProductImageInput as mh, RemoveProductVariantData as mi, RemoveProductVariantError as mj, RemoveProductVariantResponse as mk, RemoveProfileData as ml, RemoveProfileError as mm, RemoveProfileFromEventData as mn, RemoveProfileFromEventError as mo, RemoveProfileFromEventResponse as mp, RemoveProfileFromPageData as mq, RemoveProfileFromPageError as mr, RemoveProfileFromPageResponse as ms, RemoveProfileFromProductData as mt, RemoveProfileFromProductError as mu, RemoveProfileFromProductResponse as mv, RemoveProfileImageInput as mw, RemoveProfileResponse as mx, RemoveRoleFromMediaCollectionData as my, RemoveRoleFromMediaCollectionError as mz, GetNewsArticleResponse as n, TranslateEmailResponse as n$, RequestMediaItemOriginalDownloadResponse as n0, RevokeSiteApiKeyData as n1, RevokeSiteApiKeyError as n2, RevokeSiteApiKeyResponse as n3, RoleAccessInput as n4, RoleMember as n5, RoleMembersListResponse as n6, RoleVocabularyResponse as n7, RolesListResponse as n8, SaveEmailRecordAudienceData as n9, StopEventLivestreamData as nA, StopEventLivestreamError as nB, StopEventLivestreamResponse as nC, StopLivestreamResponse as nD, StripeConnectDisconnectSuccess as nE, Tag as nF, TagGraphListResponse as nG, TagItemResponse as nH, TagListItem as nI, TagRelationsResponse as nJ, TagsListResponse as nK, Ticket as nL, TicketOnEvent as nM, TicketOnEventRecord as nN, TicketRecordResponse as nO, TicketsListResponse as nP, ToggleProfileVisibilityOnEventData as nQ, ToggleProfileVisibilityOnEventError as nR, ToggleProfileVisibilityOnEventResponse as nS, ToggleProfileVisibilityOnPageData as nT, ToggleProfileVisibilityOnPageError as nU, ToggleProfileVisibilityOnPageResponse as nV, ToggleProfileVisibilityOnProductData as nW, ToggleProfileVisibilityOnProductError as nX, ToggleProfileVisibilityOnProductResponse as nY, TranslateEmailData as nZ, TranslateEmailError as n_, SaveEmailRecordAudienceError as na, SaveEmailRecordAudienceInput as nb, SaveEmailRecordAudienceResponse as nc, SearchAllData as nd, SearchAllError as ne, SearchAllResponse as nf, SearchAllSiteResults as ng, SearchSiteError as nh, SearchSiteResponse as ni, SendBatchData as nj, SendBatchError as nk, SendBatchResponse as nl, SendEmailRecordTestData as nm, SendEmailRecordTestError as nn, SendEmailRecordTestResponse as no, SetOwnerForProfileData as np, SetOwnerForProfileError as nq, SetOwnerForProfileInput as nr, SetOwnerForProfileResponse as ns, SimulcastTarget as nt, SimulcastTargetList as nu, SiteApiKey as nv, SiteApiKeySuccess as nw, SiteApiKeysListResponse as nx, SiteMediaItemUpload as ny, SiteSettings as nz, GetNewsDatesData as o, UpdateLocationError as o$, TranslateEventData as o0, TranslateEventError as o1, TranslateEventResponse as o2, TranslateInput as o3, TranslateLocationData as o4, TranslateLocationError as o5, TranslateLocationResponse as o6, TranslatePageData as o7, TranslatePageError as o8, TranslatePageResponse as o9, UnsubscribeOneClickData as oA, UnsubscribeOneClickError as oB, UnsubscribeOneClickPageData as oC, UnsubscribeOneClickResponse as oD, UnsubscribeResult as oE, UpdateChildTagsData as oF, UpdateChildTagsError as oG, UpdateChildTagsInput as oH, UpdateChildTagsResponse as oI, UpdateDraftBatchData as oJ, UpdateDraftBatchError as oK, UpdateDraftBatchInput as oL, UpdateDraftBatchResponse as oM, UpdateEmailConfigData as oN, UpdateEmailConfigError as oO, UpdateEmailConfigResponse as oP, UpdateEventData as oQ, UpdateEventError as oR, UpdateEventInput as oS, UpdateEventNoteInput as oT, UpdateEventNoteOrderInput as oU, UpdateEventResponse as oV, UpdateEventTagsData as oW, UpdateEventTagsError as oX, UpdateEventTagsInput as oY, UpdateEventTagsResponse as oZ, UpdateLocationData as o_, TranslateProductData as oa, TranslateProductError as ob, TranslateProductResponse as oc, TranslateProfileData as od, TranslateProfileError as oe, TranslateProfileResponse as of, TranslateWebsiteContentData as og, TranslateWebsiteContentError as oh, TranslateWebsiteContentResponse as oi, TranslateWebsiteInput as oj, TranslatedContent as ok, Translation as ol, UnenrollMfaFactorData as om, UnenrollMfaFactorError as on, UnenrollMfaFactorResponse as oo, UnpublishEventData as op, UnpublishEventError as oq, UnpublishEventInput as or, UnpublishEventResponse as os, UnpublishPageData as ot, UnpublishPageError as ou, UnpublishPageInput as ov, UnpublishPageResponse as ow, UnsubscribeFromSiteEmailsData as ox, UnsubscribeFromSiteEmailsError as oy, UnsubscribeFromSiteEmailsResponse as oz, GetPageData as p, UpdateProductOrderError as p$, UpdateLocationInput as p0, UpdateLocationResponse as p1, UpdateLocationTagsData as p2, UpdateLocationTagsError as p3, UpdateLocationTagsInput as p4, UpdateLocationTagsResponse as p5, UpdateMailingListData as p6, UpdateMailingListError as p7, UpdateMailingListInput as p8, UpdateMailingListResponse as p9, UpdateNoteOrderOnEventResponse as pA, UpdateNoteOrderOnLocationData as pB, UpdateNoteOrderOnLocationError as pC, UpdateNoteOrderOnLocationResponse as pD, UpdateNoteOrderOnProfileData as pE, UpdateNoteOrderOnProfileError as pF, UpdateNoteOrderOnProfileResponse as pG, UpdatePageData as pH, UpdatePageError as pI, UpdatePageInput as pJ, UpdatePageOrderData as pK, UpdatePageOrderError as pL, UpdatePageOrderInput as pM, UpdatePageOrderResponse as pN, UpdatePageResponse as pO, UpdatePageTagsData as pP, UpdatePageTagsError as pQ, UpdatePageTagsInput as pR, UpdatePageTagsResponse as pS, UpdateParentTagsData as pT, UpdateParentTagsError as pU, UpdateParentTagsInput as pV, UpdateParentTagsResponse as pW, UpdateProductData as pX, UpdateProductError as pY, UpdateProductInput as pZ, UpdateProductOrderData as p_, UpdateMediaCollectionData as pa, UpdateMediaCollectionError as pb, UpdateMediaCollectionInput as pc, UpdateMediaCollectionResponse as pd, UpdateMediaItemData as pe, UpdateMediaItemError as pf, UpdateMediaItemInput as pg, UpdateMediaItemOrderData as ph, UpdateMediaItemOrderError as pi, UpdateMediaItemOrderInput as pj, UpdateMediaItemOrderResponse as pk, UpdateMediaItemOrderResponse2 as pl, UpdateMediaItemResponse as pm, UpdateNoteInput as pn, UpdateNoteOnEventData as po, UpdateNoteOnEventError as pp, UpdateNoteOnEventResponse as pq, UpdateNoteOnLocationData as pr, UpdateNoteOnLocationError as ps, UpdateNoteOnLocationResponse as pt, UpdateNoteOnProfileData as pu, UpdateNoteOnProfileError as pv, UpdateNoteOnProfileResponse as pw, UpdateNoteOrderInput as px, UpdateNoteOrderOnEventData as py, UpdateNoteOrderOnEventError as pz, GetPageResponse as q, UpdateUserTagsData as q$, UpdateProductOrderResponse as q0, UpdateProductResponse as q1, UpdateProductTagsData as q2, UpdateProductTagsError as q3, UpdateProductTagsInput as q4, UpdateProductTagsResponse as q5, UpdateProductVariantData as q6, UpdateProductVariantError as q7, UpdateProductVariantResponse as q8, UpdateProfileData as q9, UpdateTagData as qA, UpdateTagError as qB, UpdateTagInput as qC, UpdateTagResponse as qD, UpdateTicketData as qE, UpdateTicketError as qF, UpdateTicketInput as qG, UpdateTicketOnEventData as qH, UpdateTicketOnEventError as qI, UpdateTicketOnEventInput as qJ, UpdateTicketOnEventResponse as qK, UpdateTicketOrderOnEventData as qL, UpdateTicketOrderOnEventError as qM, UpdateTicketOrderOnEventResponse as qN, UpdateTicketResponse as qO, UpdateUserData as qP, UpdateUserError as qQ, UpdateUserInput as qR, UpdateUserOnEventData as qS, UpdateUserOnEventError as qT, UpdateUserOnEventInput as qU, UpdateUserOnEventResponse as qV, UpdateUserOnProfileData as qW, UpdateUserOnProfileError as qX, UpdateUserOnProfileInput as qY, UpdateUserOnProfileResponse as qZ, UpdateUserResponse as q_, UpdateProfileError as qa, UpdateProfileInput as qb, UpdateProfileOrderOnEventData as qc, UpdateProfileOrderOnEventError as qd, UpdateProfileOrderOnEventResponse as qe, UpdateProfileOrderOnPageData as qf, UpdateProfileOrderOnPageError as qg, UpdateProfileOrderOnPageInput as qh, UpdateProfileOrderOnPageResponse as qi, UpdateProfileOrderOnProductData as qj, UpdateProfileOrderOnProductError as qk, UpdateProfileOrderOnProductInput as ql, UpdateProfileOrderOnProductResponse as qm, UpdateProfileResponse as qn, UpdateProfileTagsData as qo, UpdateProfileTagsError as qp, UpdateProfileTagsInput as qq, UpdateProfileTagsResponse as qr, UpdateRoleData as qs, UpdateRoleError as qt, UpdateRoleInput as qu, UpdateRoleResponse as qv, UpdateSiteData as qw, UpdateSiteError as qx, UpdateSiteInput as qy, UpdateSiteResponse as qz, GetPagesData as r, UpdateUserTagsError as r0, UpdateUserTagsInput as r1, UpdateUserTagsResponse as r2, UpdateVariantInput as r3, UpdateVariantOrderOnProductData as r4, UpdateVariantOrderOnProductError as r5, UpdateVariantOrderOnProductResponse as r6, UpdateWebsiteData as r7, UpdateWebsiteError as r8, UpdateWebsiteInput as r9, kind2 as rA, kind3 as rB, liveStatus as rC, liveStatus2 as rD, mode as rE, playbackPolicy as rF, publishState as rG, publishState2 as rH, reason as rI, recordType as rJ, relationType as rK, status as rL, status2 as rM, status3 as rN, status4 as rO, status5 as rP, status6 as rQ, type as rR, UpdateWebsiteResponse as ra, UpdateWebsiteSettingsData as rb, UpdateWebsiteSettingsError as rc, UpdateWebsiteSettingsInput as rd, UpdateWebsiteSettingsResponse as re, UpdatedMediaItem as rf, User as rg, UserTagsResponse as rh, UsersListResponse as ri, VerifyDomainData as rj, VerifyDomainError as rk, VerifyDomainResponse as rl, VerifyMfaFactorData as rm, VerifyMfaFactorError as rn, VerifyMfaFactorResponse as ro, VerifyWebsiteDomainData as rp, VerifyWebsiteDomainError as rq, VerifyWebsiteDomainResponse as rr, WebSite as rs, Website as rt, WebsiteDomainStatus as ru, WebsiteLogoMediaItemUpload as rv, WebsiteTemplatesList as rw, bucket as rx, entityType as ry, kind as rz, GetPagesResponse as s, GetProductData as t, Product as u, GetProductsData as v, GetProductsResponse as w, GetProfileData as x, Profile as y, GetProfileEventsData as z };
