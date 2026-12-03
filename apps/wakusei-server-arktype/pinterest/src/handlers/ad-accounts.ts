import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AbTestSchema,
  AccountTemplateSchema,
  AdAccountAnalyticsItemsSchema,
  AdAccountCreateSchema,
  AdAccountSchema,
  AdAccountToAdAccountSharedAudienceSchema,
  AdAccountToBusinessSharedAudienceSchema,
  AdAccountsAudienceRuleSchema,
  AdAccountsAudienceSchema,
  AdAdsAnalyticsAsyncTargetingTypesSchema,
  AdBatchWriteResponseModelSchema,
  AdGroupAudienceSizingCreativeTypesSchema,
  AdGroupAudienceSizingKeywordSchema,
  AdGroupAudienceSizingProductGroupIdSchema,
  AdGroupAudienceSizingSchema,
  AdGroupBatchResponseDataSchema,
  AdGroupIdTypeSchema,
  AdGroupSchema,
  AdGroupSummaryStatusSchema,
  AdGroupsAnalyticsMetricsSchema,
  AdPinAnalyticsSchema,
  AdPreviewURLResponseSchema,
  AdSchema,
  AdgroupPlacementGroupTypeSchema,
  AdsAnalyticsAccountTargetingTypeSchema,
  AdsAnalyticsAdGroupTargetingTypeSchema,
  AdsAnalyticsAdTargetingTypeSchema,
  AdsAnalyticsCampaignTargetingTypeSchema,
  AdsAnalyticsCreateAsyncResponseSchema,
  AdsAnalyticsGetAsyncResponseSchema,
  AdsAnalyticsMetricsFilterSchema,
  AdsAnalyticsSchema,
  AdsCreditDiscountsResponseSchema,
  AdsCreditRedeemSchema,
  AdvertiserDefinedEventInputSchema,
  AdvertiserDefinedEventProcessingRecordSchema,
  AdvertiserDefinedEventSchema,
  AllowedDomainsSchema,
  AttributionModelSchema,
  AttributionScopeSchema,
  AudienceAccountTypeSchema,
  AudienceDefinitionSchema,
  AudienceInsightTypeSchema,
  AudienceInsightsSchema,
  AudienceOwnershipTypeSchema,
  AudienceTypeSchema,
  AudienceUpdateOperationTypeSchema,
  BidFloorSchema,
  BidFloorSpecSchema,
  BillingInvoiceDocumentTypeSchema,
  BillingInvoiceDownloadResponseSchema,
  BillingInvoiceSchema,
  BillingInvoiceSortFieldSchema,
  BillingInvoiceStatusSchema,
  BillingProfilesResponseSchema,
  BulkDownloadCampaignFilterSchema,
  BulkDownloadEntityIdsItemsSchema,
  BulkDownloadSchema,
  BulkEntityTypeSchema,
  BulkJobDataSchema,
  BulkOutputFormatSchema,
  BulkUpsertRequestCreateSchema,
  BulkUpsertRequestUpdateSchema,
  BulkUpsertSchema,
  CampaignAdPreviewSchema,
  CampaignBatchWriteResponseModelSchema,
  CampaignDeliveryEstimatesResponseSchema,
  CampaignIdRequiredTypeSchema,
  CampaignIdTypeSchema,
  CampaignObjectiveTypeSchema,
  CampaignSchema,
  CampaignSummaryStatusSchema,
  CampaignsAnalyticsMetricsSchema,
  ConversionAttributionWindowDaysSchema,
  ConversionDeletionRequestSchema,
  ConversionDeletionRequestTargetsSchema,
  ConversionEventResponseSchema,
  ConversionEventsDataItemsSchema,
  ConversionEventsSchema,
  ConversionObjectiveTypeSchema,
  ConversionProductAttributionTypeSchema,
  ConversionProductReportBreakdownTypeSchema,
  ConversionProductReportGranularitySchema,
  ConversionProductReportLevelSchema,
  ConversionProductReportSchema,
  ConversionProductReportingColumnSchema,
  ConversionReportAttributionTypeSchema,
  ConversionReportTimeTypeSchema,
  ConversionSegmentConversionTypeSchema,
  ConversionSegmentFiltersSchema,
  ConversionSegmentFiltersUpdateSchema,
  ConversionSegmentSchema,
  ConversionTagSchema,
  ConversionTagsOcpmEligibleResponseSchema,
  CountrySchema,
  CurrencySchema,
  CustomConversionEventMetricsSchema,
  CustomerListRecordRowSchema,
  CustomerListSchema,
  CustomerListUploadCreateResponseSchema,
  CustomerListUploadSchema,
  CustomerSegmentSchema,
  DataOutputFormatSchema,
  DeliveryEstimateObjectiveTypeSchema,
  DynamicTitlesDownloadCSVSchema,
  DynamicTitlesGetStatusSchema,
  DynamicTitlesProcessCSVSchema,
  DynamicTitlesUploadURLSchema,
  EntityHistorySchema,
  EntityIdSchema,
  EntityStatusSchema,
  EventQualityScoreSchema,
  GranularitySchema,
  IngestionSourceOptionsSchema,
  IntendedPromotionTypeSchema,
  KeywordCreateItemSchema,
  KeywordSchema,
  KeywordUpdateItemSchema,
  KeywordsMetricsArrayResponseSchema,
  KeywordsSchema,
  LabelCreateArraySchema,
  LabelSchema,
  LabelUpdateItemSchema,
  LabeledEntitiesSchema,
  LabelsResponseSchema,
  LeadFormSchema,
  LeadFormTestSchema,
  LeadSubscriptionSchema,
  LeadsExportResponseDataSchema,
  LeadsExportsSchema,
  LookbackPeriodOptionsSchema,
  MMMReportGranularitySchema,
  MMMReportLevelSchema,
  MMMReportSchema,
  MMMReportingColumnSchema,
  MMMReportingTargetingTypeSchema,
  MatchTypeSchema,
  MetricsReportingLevelSchema,
  MetricsResponseSchema,
  MsotEventNameSchema,
  OperationTypeSchema,
  OrderLineSchema,
  OrderSchema,
  PartnerMetadataSchema,
  PinPromotionSummaryStatusSchema,
  PinnerListDataSourceSchema,
  PinnerListRefreshCadenceSchema,
  PinnerListVerticalSchema,
  PinterestLibAlphaNumericFormatTypeSchema,
  PinterestLibBatchItemExceptionSchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
  PinterestLibPaginationOrderSchema,
  PinterestLibStatus204Schema,
  PlacementGroupTypeSchema,
  PlanningTargetingSpecSchema,
  PrimarySortSchema,
  ProductGroupAnalyticsItemsSchema,
  ProductGroupIdTypeSchema,
  ProductGroupPromotionSchema,
  ProductGroupPromotionsSchema,
  ProductGroupSummaryStatusSchema,
  PromotionSchema,
  PromotionsResponseSchema,
  PublisherBlocklistFieldsSchema,
  QueryLabelEntityStatusesItemsSchema,
  QueryLabelIdsItemsSchema,
  QueryLabelTypesItemsSchema,
  ReportingColumnAsyncSchema,
  ReportingColumnSyncSchema,
  ReportingTimeZoneSchema,
  SSIOAccountSchema,
  SSIOInsertionOrderSchema,
  SSIOInsertionOrderStatusResponseSchema,
  SSIOInsertionOrderStatusSchema,
  SSIOOrderLineSchema,
  SSIOOrderLineTypeSchema,
  ScheduleSchema,
  ScheduleStatusSchema,
  ScheduleTypeSchema,
  SharedAudienceAccountSchema,
  SourcePlatformOptionsSchema,
  TargetingAdvertiserCountrySchema,
  TargetingSpecOptimalSchema,
  TargetingTemplateKeywordSchema,
  TargetingTemplateSchema,
  TemplateBasedReportSchema,
  TermsOfServiceSchema,
  TrackingUrlsSchema,
  UserListOperationTypeSchema,
  UserListTypeSchema,
} from '../components'

export const getAdAccounts = os
  .route({
    method: 'GET',
    path: '/ad_accounts',
    tags: ['ad_accounts'],
    summary: 'List ad accounts',
    description:
      'Get a list of the ad_accounts that the "operation user_account" has access to.\n        - This includes ad_accounts they own and ad_accounts that are owned by others who have granted them [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'include_shared_accounts?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(AdAccountSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccounts = os
  .route({
    method: 'POST',
    path: '/ad_accounts',
    tags: ['ad_accounts'],
    summary: 'Create ad account',
    description:
      'Create a new ad account. Different ad accounts can support different currencies, payment methods, etc.\nAn ad account is needed to create campaigns, ad groups, and ads; other accounts (your employees or partners) can be assigned business access and appropriate roles to access an ad account.\n\nYou can set up up to 50 ad accounts per user. (The user must have a business account to create an ad account.)\nFor more, see [Create an advertiser account](https://help.pinterest.com/en/business/article/create-an-advertiser-account).',
    successDescription: 'The request has succeeded.',
  })
  .input(AdAccountCreateSchema)
  .output(AdAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsEntityHistory = os
  .route({
    method: 'GET',
    path: '/ad_accounts/entity_history',
    tags: ['entity_history'],
    summary: 'Get ad entities change history',
    description:
      '**[Closed beta](/docs/key-concepts/using-beta-and-restricted-features/)**\n\nGet ad entities change history',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      entity_id: type('string'),
      'entity_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      start_time: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      end_time: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'user_id_filter?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'field_filters?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'advertiser_id?': type('string'),
      'order?': OrderSchema,
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(EntityHistorySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}',
    tags: ['ad_accounts'],
    summary: 'Get ad account',
    description: 'Get an ad account',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(AdAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAbTests = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ab_tests',
    tags: ['ab_tests'],
    summary: 'List AB tests for an ad account',
    description:
      'Get all AB tests for the given ad account ID.\n\nReused for external partner integrations too -- gatedFeature dropped at the operation\nlevel. The handler force-excludes draft rows for an external caller regardless of the\nrequested status filter.\n\n**Rate limit**: [READ](/docs/redoc/#tag/Rate-Limits).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(AbTestSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdAbTests = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/ab_tests',
    tags: ['ab_tests'],
    summary: 'Create AB test and associate experiment campaigns',
    description:
      'Create a new ab test and an experiment according to the test version configuration.\nAssociate the given campaigns on version groups.\n\nAccepts an array and returns per-item `{ data, exceptions }` results, matching V4: a request\ncan partially succeed, and callers rely on the per-item `error_code` to distinguish blocking\nvalidation failures from non-blocking warnings.\n\nReused for external partner integrations too, keeping the batch\n`{items: [{data, exceptions}]}` envelope as-is for every caller.\n\n`validate_only=true` validates without persisting anything, returning the same envelope\nwith a placeholder item (`id`/`created_time`/`updated_time` are placeholders, not a real\nrecord) on success, or the normal `exceptions` on failure.\n\n**Rate limit**: [WRITE](/docs/redoc/#tag/Rate-Limits).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(
    type({
      items: type(
        type({
          'data?': AbTestSchema,
          'exceptions?': type(PinterestLibBatchItemExceptionSchema).array(),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdAbTests = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/ab_tests',
    tags: ['ab_tests'],
    summary: 'Update AB test',
    description:
      "Update an existing ab test and, when versions change, its experiment cell / campaign associations.\nSetting the status to COMPLETED or CANCELLED schedules the associated experiment for deletion.\nSetting the status of a DRAFT test to ACTIVE publishes it: the experiment is provisioned and the\nfull create validation runs.\n\nAccepts an array and returns per-item `{ data, exceptions }` results, matching V4: a request\ncan partially succeed, and callers rely on the per-item `error_code` to distinguish blocking\nvalidation failures from non-blocking warnings.\n\nReused for external partner integrations too -- gatedFeature dropped at the operation\nlevel. Keeps the batch envelope as-is; not attempting to also replicate the TDD's\nsingle-object external design here (a shape change, not a field-visibility one).\n\n**Rate limit**: [WRITE](/docs/redoc/#tag/Rate-Limits).",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(
    type({
      items: type(
        type({
          'data?': AbTestSchema,
          'exceptions?': type(PinterestLibBatchItemExceptionSchema).array(),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAbTestsAbTestId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ab_tests/{ab_test_id}',
    tags: ['ab_tests'],
    summary: 'Get AB test data and experiment campaign association data',
    description:
      "Get a specific ab test given the ab test ID.\n\nReused for external partner integrations too, rather than a dedicated endpoint --\ngatedFeature dropped at the operation level so a partner's OAuth token can reach it.\nThe handler still verifies ownership and filters drafts itself for an external caller.\n\n**Rate limit**: [READ](/docs/redoc/#tag/Rate-Limits).",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ab_test_id: type('string').and(/^\d+$/),
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(AbTestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdGroups = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ad_groups',
    tags: ['ad_groups'],
    summary: 'List ad groups',
    description:
      'List ad groups based on provided campaign IDs or ad group IDs.(campaign_ids or ad_group_ids).\n**Note:** Provide only campaign_id or ad_group_id. Do not provide both.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
      'campaign_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(CampaignIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      'ad_group_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PinterestLibIntegerFormatTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      'entity_statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EntityStatusSchema).array(),
      ),
      'translate_interests_to_names?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(AdGroupSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdAdGroups = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/ad_groups',
    tags: ['ad_groups'],
    summary: 'Create ad groups',
    description:
      "Create multiple new ad groups. All ads in a given ad group will have the same budget, bid, run dates, targeting, and placement (search, browse, other).\n\nFor more information, [click here](https://help.pinterest.com/en/business/article/campaign-structure).\n\n**Notes:**\n- `bid_in_micro_currency` and `budget_in_micro_currency` should be expressed in microcurrency amounts based on the currency field set in the advertiser's profile.\n\nMicrocurrency is used to track very small transactions, based on the currency set in the advertiser's profile. A microcurrency unit is 10^(-6) of the standard unit of currency selected in the advertiser's profile.\n\n**Equivalency equations**, using dollars as an example currency:\n- $1 = 1,000,000 microdollars\n- 1 microdollar = $0.000001\n\n**To convert between currency and microcurrency**, using dollars as an example currency:\n- To convert dollars to microdollars, multiply dollars by 1,000,000\n- To convert microdollars to dollars, divide microdollars by 1,000,000\n\n- Ad groups belong to ad campaigns. Some types of campaigns (e.g. budget optimization) have limits on the number of ad groups they can hold. If you exceed those limits, you will get an error message.\n- Certain organizations with [closed beta](/docs/getting-started/using-beta-and-restricted-features/) access can set `start_time` and `end_time` at the ad group level for campaigns with Campaign Budget Optimization (CBO) objectives: `TRAFFIC`, `AWARENESS`, `WEB_CONVERSIONS`, and `CATALOG_SALES`. All other organizations can set these scheduling parameters for non-CBO campaigns only.\n- If the parent ad campaign has start and end times set, ad group start and end times must occur within the parent campaign schedule.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(
    type({
      items: type(
        type({
          'data?': AdGroupBatchResponseDataSchema,
          'exceptions?': type(PinterestLibBatchItemExceptionSchema).array(),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdAdGroups = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/ad_groups',
    tags: ['ad_groups'],
    summary: 'Update ad groups',
    description: 'Update multiple existing ad groups.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(
    type({
      items: type(
        type({
          'data?': AdGroupBatchResponseDataSchema,
          'exceptions?': type(PinterestLibBatchItemExceptionSchema).array(),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdGroupsAnalytics = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ad_groups/analytics',
    tags: ['ad_groups'],
    summary: 'Get ad group analytics',
    description:
      "Get analytics for the specified ad groups in the specified `ad_account_id`, filtered by the specified options.\n\n- The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n- If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n- If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      ad_group_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AdGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      columns: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
      ),
      granularity: GranularitySchema,
      'click_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'engagement_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'view_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'conversion_report_time?': type("'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'"),
      'aggregate_report_rows?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'reporting_timezone?': ReportingTimeZoneSchema,
    }),
  )
  .output(type(AdGroupsAnalyticsMetricsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdAdGroupsAudienceSizing = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/ad_groups/audience_sizing',
    tags: ['ad_groups'],
    summary: 'Get audience sizing',
    description:
      'Get potential audience size for an ad group with given targeting criteria.\nPotential audience size estimates the number of people you may be able to reach per month with your campaign.\nIt is based on historical advertising data and the targeting criteria you select.\nIt does not guarantee results or take into account factors such as bid, budget, schedule, seasonality or product experiments.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'auto_targeting_enabled?': type('boolean').describe(
        'Enable auto-targeting for ad group. Default value is True. Also known as [Pinterest Performance+ targeting](https://help.pinterest.com/en/business/article/performance-plus-targeting).',
      ),
      'creative_types?': type(type(AdGroupAudienceSizingCreativeTypesSchema).array())
        .or('null')
        .describe(
          'Pin creative types filter. **Note:** SHOP_THE_PIN has been deprecated. Please use COLLECTION instead.',
        ),
      'intended_promotion_type?': IntendedPromotionTypeSchema.describe(
        'The creative source for ads. Required when objective_type is SALES or CONSIDERATION.',
      ),
      'keywords?': type(type(AdGroupAudienceSizingKeywordSchema).array())
        .or('null')
        .describe(
          'Array of keyword objects. If the keywords field is missing, all keywords will be targeted.',
        ),
      'objective_type?': DeliveryEstimateObjectiveTypeSchema.describe(
        'Campaign objective type. Affects how audience size is calculated.',
      ),
      'placement_group?': AdgroupPlacementGroupTypeSchema.describe(
        '[Placement group](/docs/redoc/#section/Placement-group).',
      ),
      'product_group_ids?': type(type(AdGroupAudienceSizingProductGroupIdSchema).array())
        .or('null')
        .describe(
          'Targeted product group IDs. **Note:** This can only be combined with shopping/catalog sales campaigns. For more information, [click here](https://help.pinterest.com/en/business/article/shopping-ads#section-14571). SHOPPING_RETARGETING must be included in targeting_spec object or this field will be ignored.',
        ),
      'targeting_spec?': PlanningTargetingSpecSchema,
    }),
  )
  .output(AdGroupAudienceSizingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdGroupsTargetingAnalytics = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ad_groups/targeting_analytics',
    tags: ['ad_groups'],
    summary: 'Get targeting analytics for ad groups',
    description:
      'Get targeting analytics for one or more ad groups. For the requested ad group(s) and metrics, the response will include the requested metric information (e.g. SPEND_IN_DOLLAR) for the requested target type (e.g. "age_bucket") for applicable values (e.g. "45-49").\n\n- The token\'s user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n- If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n- If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_group_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AdGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      targeting_types: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AdsAnalyticsAdGroupTargetingTypeSchema).array()).and(
            type('1 <= unknown[] <= 14'),
          ),
        ),
      ),
      columns: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
      ),
      granularity: GranularitySchema,
      'click_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'engagement_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'view_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'conversion_report_time?': type("'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'"),
      'attribution_types?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ConversionReportAttributionTypeSchema).array()).and(type('unknown[] <= 2')),
        ),
      ),
      'reporting_timezone?': ReportingTimeZoneSchema,
      'sort_columns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('1 <= unknown[] <= 2')),
      ),
      'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(MetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdGroupsAdGroupId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}',
    tags: ['ad_groups'],
    summary: 'Get ad group',
    description: 'Get a specific ad group given the ad group ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_group_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(AdGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitles = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/dynamic_titles',
    tags: ['ad_groups'],
    summary: 'Process dynamic titles CSV',
    description:
      'Validate and process the uploaded dynamic titles review CSV. Returns validation errors if the CSV is invalid.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_group_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      request_id: type('string').describe('The request_id returned from the GET uploads endpoint.'),
    }),
  )
  .output(DynamicTitlesProcessCSVSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsv = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/dynamic_titles/csv',
    tags: ['ad_groups'],
    summary: 'Get dynamic titles CSV download URL',
    description:
      'Get a presigned S3 download URL for the dynamic titles review CSV. Returns 400 if titles have not been generated yet.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_group_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(DynamicTitlesDownloadCSVSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatus = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/dynamic_titles/status',
    tags: ['ad_groups'],
    summary: 'Get dynamic titles status',
    description:
      'Get dynamic titles generation status for an ad group, including whether titles are ready for review and counts of generated and reviewed titles.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_group_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(DynamicTitlesGetStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploads = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/dynamic_titles/uploads',
    tags: ['ad_groups'],
    summary: 'Get dynamic titles upload URL',
    description:
      'Get a presigned S3 upload URL for the dynamic titles review CSV and a request_id for submission.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_group_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(DynamicTitlesUploadURLSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/publisher_blocklists',
    tags: ['publisher_blocklists'],
    summary: 'Get ad group publisher blocklist',
    description:
      'Get the publisher blocklist for an ad group whose owning ad account is included in the offsite placement advertiser allowlist.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_group_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(PublisherBlocklistFieldsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}/publisher_blocklists',
    tags: ['publisher_blocklists'],
    summary: 'Update ad group publisher blocklist',
    description:
      'Replace the publisher blocklist for an ad group whose owning ad account is included in the offsite placement advertiser allowlist.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_group_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'excluded_app_bundles?': type('string[]')
        .and(type('unknown[] <= 1000'))
        .describe(
          'Mobile app bundle IDs excluded from offsite ad delivery. Omit this field to leave the blocklist unchanged, or send an empty array to clear it.',
        ),
    }),
  )
  .output(PublisherBlocklistFieldsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdAdPreviews = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/ad_previews',
    tags: ['ads'],
    summary: 'Create ad preview with pin or image',
    description:
      'Create an ad preview given an ad account ID and either an existing organic pin ID or the URL for an image to be used to create the Pin and the ad.\n\nIf you are creating a preview from an existing Pin, that Pin must be promotable: that is, it must have a clickthrough link and meet other requirements. (See [Ads Overview](https://help.pinterest.com/en/business/article/promoted-pins-overview).)\n\nYou can view the returned preview URL on a webpage or iframe for 7 days, after which the URL expires. Collection ads are not currently supported ad preview.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(AdPreviewURLResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAds = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ads',
    tags: ['ads'],
    summary: 'List ads',
    description:
      'List ads that meet the filters provided:\n    - Listed campaign ids or ad group ids or ad ids\n    - Listed entity statuses\n\nIf no filter is provided, all ads in the ad account are returned.\n\n**Note:**\nProvide only `campaign_id` or `ad_group_id` or `ad_id`. Do not provide more than one type.\n\nReview status is provided for each ad; if `review_status` is `REJECTED`, the `rejected_reasons` field will contain additional information.\n\nFor more, see [Pinterest advertising standards](https://policy.pinterest.com/en/advertising-guidelines).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
      'campaign_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(CampaignIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      'ad_group_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PinterestLibIntegerFormatTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      'ad_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PinterestLibIntegerFormatTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      'entity_statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EntityStatusSchema).array(),
      ),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(AdSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdAds = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/ads',
    tags: ['ads'],
    summary: 'Create ads',
    description:
      'Create multiple new ads. Request must contain ad_group_id, creative_type, and the source Pin pin_id.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(AdBatchWriteResponseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdAds = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/ads',
    tags: ['ads'],
    summary: 'Update ads',
    description: 'Update multiple existing ads',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(AdBatchWriteResponseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdsAnalytics = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ads/analytics',
    tags: ['ads'],
    summary: 'Get ad analytics',
    description:
      "    Get analytics for the specified ads in the specified `ad_account_id`, filtered by the specified options.\n    - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n    - The request must contain either ad_ids or both campaign_ids and pin_ids.\n    - If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n    - If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'pin_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('1 <= unknown[] <= 100')),
      ),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ad_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PinterestLibIntegerFormatTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      columns: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
      ),
      granularity: GranularitySchema,
      'click_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'engagement_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'view_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'conversion_report_time?': type("'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'"),
      'campaign_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(CampaignIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      'reporting_timezone?': ReportingTimeZoneSchema,
    }),
  )
  .output(type(AdsAnalyticsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdsTargetingAnalytics = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ads/targeting_analytics',
    tags: ['ads'],
    summary: 'Get targeting analytics for ads',
    description:
      'Get targeting analytics for one or more ads. For the requested ad(s) and metrics, the response will include the requested metric information (e.g. SPEND_IN_DOLLAR) for the requested target type (e.g. "age_bucket") for applicable values (e.g. "45-49").\n\n* The token\'s user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n* If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n* If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PinterestLibIntegerFormatTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      targeting_types: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AdsAnalyticsAdTargetingTypeSchema).array()).and(type('1 <= unknown[] <= 14')),
        ),
      ),
      columns: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
      ),
      granularity: GranularitySchema,
      'click_window_days?': ConversionAttributionWindowDaysSchema,
      'engagement_window_days?': ConversionAttributionWindowDaysSchema,
      'view_window_days?': ConversionAttributionWindowDaysSchema,
      'conversion_report_time?': ConversionReportTimeTypeSchema,
      'attribution_types?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ConversionReportAttributionTypeSchema).array()).and(type('unknown[] <= 2')),
        ),
      ),
      'reporting_timezone?': ReportingTimeZoneSchema,
      'sort_columns?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('1 <= unknown[] <= 2')),
      ),
      'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(MetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdsAdId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ads/{ad_id}',
    tags: ['ads'],
    summary: 'Get ad',
    description:
      'Get a specific ad given the ad ID. If your pin is rejected, rejected_reasons will\ncontain additional information from the Ad Review process.\nFor more information about our policies and rejection reasons see the [Pinterest advertising standards](https://www.pinterest.com/_/_/policy/advertising-guidelines/).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(AdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdsCreditDiscounts = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ads_credit/discounts',
    tags: ['billing'],
    summary: 'Get ads credit discounts',
    description:
      'Returns the list of discounts applied to the account.\n\n**This endpoint might not be available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(
    type({ 'bookmark?': 'string | null', items: type(AdsCreditDiscountsResponseSchema).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdAdsCreditRedeem = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/ads_credit/redeem',
    tags: ['billing'],
    summary: 'Redeem ad credits',
    description:
      'Redeem ads credit on behalf of the ad account id and apply it towards billing.\n\n**This endpoint might not be available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      offerCodeHash: type('string')
        .and(/^[a-z0-9]*$/)
        .describe('Takes in a SHA256 hash of the offerCode.'),
      validateOnly: type('boolean').describe(
        'If true, only validate if we can redeem offer code. Otherwise it will actually apply the offer code to the account',
      ),
    }),
  )
  .output(AdsCreditRedeemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAdvertiserDefinedEvents = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/advertiser_defined_events',
    tags: ['conversions'],
    summary: 'Get advertiser defined events',
    description: 'Get advertiser defined events for the given ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(type({ items: type(AdvertiserDefinedEventSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdAdvertiserDefinedEvents = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/advertiser_defined_events',
    tags: ['conversions'],
    summary: 'Create advertiser defined events',
    description: 'Map advertiser defined events to standard events for the given ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      items: type(type(AdvertiserDefinedEventInputSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('List of advertiser defined events to create or update'),
    }),
  )
  .output(type({ items: type(AdvertiserDefinedEventProcessingRecordSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdAccountsAdAccountIdAdvertiserDefinedEvents = os
  .route({
    method: 'DELETE',
    path: '/ad_accounts/{ad_account_id}/advertiser_defined_events',
    tags: ['conversions'],
    summary: 'Delete advertiser defined events',
    description: 'Untrack advertiser defined events for the given ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      event_names: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ items: type(AdvertiserDefinedEventProcessingRecordSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdAdvertiserDefinedEvents = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/advertiser_defined_events',
    tags: ['conversions'],
    summary: 'Update advertiser defined events',
    description: 'Update advertiser defined event names or mappings for the given ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      items: type(type(AdvertiserDefinedEventInputSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('List of advertiser defined events to create or update'),
    }),
  )
  .output(type({ items: type(AdvertiserDefinedEventProcessingRecordSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAllowedDomains = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/allowed_domains',
    tags: ['business_access_misc'],
    summary: 'Get RMN allowed url domains for advertiser',
    description:
      'Get a list of the RMN allowed url domains for ads created by the specified advertiser.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(AllowedDomainsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAnalytics = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/analytics',
    tags: ['ad_accounts'],
    summary: 'Get ad account analytics',
    description:
      "  Get analytics for the specified `ad_account_id`, filtered by the specified options.\n\n  - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n\n  - If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n\n  - If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      columns: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
      ),
      granularity: GranularitySchema,
      'click_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'engagement_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'view_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'conversion_report_time?': type("'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'"),
      'reporting_timezone?': ReportingTimeZoneSchema,
    }),
  )
  .output(type(AdAccountAnalyticsItemsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAudienceInsights = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/audience_insights',
    tags: ['audience_insights'],
    summary: 'Get audience insights',
    description:
      "Get Audience Insights for an ad account. The response will return insights for 3 types of audiences: the ad account's engaged audience on Pinterest, the ad account's total audience on Pinterest and Pinterest's total audience.\n\n[Learn more about Audience Insights](https://help.pinterest.com/en/business/article/audience-insights).",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      audience_insight_type: AudienceInsightTypeSchema,
    }),
  )
  .output(AudienceInsightsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAudiences = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/audiences',
    tags: ['audiences'],
    summary: 'List audiences',
    description: 'Get list of audiences for the ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
      'ownership_type?': AudienceOwnershipTypeSchema,
      'exclude_nca?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(AdAccountsAudienceSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdAudiences = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/audiences',
    tags: ['audiences'],
    summary: 'Create audience',
    description: 'Create a new audience for the ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'audience_type?': AudienceTypeSchema.describe(
        '[Audience types](/docs/reference/glossary/#Audience Types): ACTALIKE, ENGAGEMENT, CUSTOMER_LIST and VISITOR',
      ),
      'description?': type('string | null').describe('Audience description.'),
      'name?': type('string').describe('Audience name.'),
      'rule?': AdAccountsAudienceRuleSchema,
    }),
  )
  .output(AdAccountsAudienceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdAudiencesAdAccountsShared = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/audiences/ad_accounts/shared',
    tags: ['audience_sharing'],
    summary: 'Update audience sharing between ad accounts',
    description:
      'From an ad account, share a specific audience with another ad account, or revoke access to a previously shared audience. Only the audience owner account can share the audience. The recipient ad account(s) must be in the same [Pinterest Business Hierarchy](https://help.pinterest.com/en/business/article/create-and-manage-accounts) as the business owner of the ad account.\n\nThis endpoint is not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      audience_id: PinterestLibIntegerFormatTypeSchema.describe('Unique identifier of an audience'),
      operation_type: OperationTypeSchema,
      recipient_account_ids: type(PinterestLibIntegerFormatTypeSchema)
        .array()
        .describe(
          'Ad account IDs to share with or revoke from (request) / that received the audience (response).',
        ),
    }),
  )
  .output(AdAccountToAdAccountSharedAudienceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdAudiencesBusinessesShared = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/audiences/businesses/shared',
    tags: ['audience_sharing'],
    summary: 'Update audience sharing from an ad account to businesses',
    description:
      'From an ad account, share a specific audience with a business account, or revoke access to a previously shared audience. Only the audience owner account can share the audience. The recipient business account must be in the same business hierarchy as the business owner of the ad account.\n\nThis endpoint is not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      audience_id: PinterestLibIntegerFormatTypeSchema.describe('Unique identifier of an audience'),
      operation_type: OperationTypeSchema,
      recipient_business_ids: type(PinterestLibIntegerFormatTypeSchema)
        .array()
        .describe(
          'Business IDs to share with or revoke from (request) / that received the audience (response).',
        ),
    }),
  )
  .output(AdAccountToBusinessSharedAudienceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAudiencesSharedAccounts = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/audiences/shared/accounts',
    tags: ['audience_sharing'],
    summary: 'List accounts with access to an audience owned by an ad account',
    description:
      'List all ad accounts and/or businesses that have access to a specific audience. The audience must be owned by the requesting ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      audience_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      account_type: AudienceAccountTypeSchema,
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(SharedAudienceAccountSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdAudiencesAudienceId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/audiences/{audience_id}',
    tags: ['audiences'],
    summary: 'Get audience',
    description: 'Get a specific audience given the audience ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      audience_id: type('string').and(/^\d+$/),
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(AdAccountsAudienceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdAudiencesAudienceId = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/audiences/{audience_id}',
    tags: ['audiences'],
    summary: 'Update audience',
    description: 'Update an existing audience for the ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      audience_id: type('string').and(/^\d+$/),
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'audience_type?': AudienceTypeSchema.describe(
        '[Audience types](/docs/reference/glossary/#Audience Types): ACTALIKE, ENGAGEMENT, CUSTOMER_LIST and VISITOR',
      ),
      'category?': type('string').describe('Audience category.'),
      'data_source?': PinnerListDataSourceSchema.describe('Audience data source.'),
      'description?': type('string | null').describe('Audience description.'),
      'geography?': type(CountrySchema)
        .array()
        .describe('Audience geography as ISO 3166-1 alpha-2 country codes.'),
      'name?': type('string').describe('Audience name.'),
      'operation_type?': AudienceUpdateOperationTypeSchema.describe(
        'Audience operation type (update or remove). Only valid in update request body.',
      ),
      'refresh_cadence?': PinnerListRefreshCadenceSchema.describe('Audience refresh cadence.'),
      'rule?': AdAccountsAudienceRuleSchema,
      'vertical?': PinnerListVerticalSchema.describe('Audience vertical.'),
    }),
  )
  .output(AdAccountsAudienceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdBidFloor = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/bid_floor',
    tags: ['ad_groups'],
    summary: 'Get bid floors',
    description:
      "List bid floors for your campaign configuration. Bid floors are given in microcurrency values based on the currency in the bid floor specification.\n\nMicrocurrency is used to track very small transactions, based on the currency set in the advertiser's profile.\n\nA microcurrency unit is 10^(-6) of the standard unit of currency selected in the advertiser's profile.\n\n**Equivalency equations**, using dollars as an example currency:\n\n* $1 = 1,000,000 microdollars\n* 1 microdollar = $0.000001\n\n**To convert between currency and microcurrency**, using dollars as an example currency:\n\n* To convert dollars to microdollars, mutiply dollars by 1,000,000\n* To convert microdollars to dollars, divide microdollars by 1,000,000\n\nFor more on bid floors see [Set your bid](https://help.pinterest.com/en/business/article/set-your-bid).",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      bid_floor_specs: type(BidFloorSpecSchema)
        .array()
        .describe('List of bid floor specifications.'),
      'targeting_spec?': TargetingSpecOptimalSchema.describe(
        'Ad group targeting specification defining the ad group target audience.',
      ),
    }),
  )
  .output(BidFloorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownload = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/billing_invoice/{billing_invoice_id}/download',
    tags: ['billing'],
    summary: 'Get download url for a billing invoice',
    description: 'Get download url for a billing invoice.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      billing_invoice_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(BillingInvoiceDownloadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdBillingInvoices = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/billing_invoices',
    tags: ['billing'],
    summary: 'Get billing invoices',
    description: 'Get billing invoices in the advertiser account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
      'sort?': BillingInvoiceSortFieldSchema,
      'status?': BillingInvoiceStatusSchema,
      'document_type?': BillingInvoiceDocumentTypeSchema,
      'start_due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(BillingInvoiceSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdBillingProfiles = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/billing_profiles',
    tags: ['billing'],
    summary: 'Get billing profiles',
    description:
      'Get billing profiles in the advertiser account.\n\n**This endpoint might not be available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      is_active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(
    type({ 'bookmark?': 'string | null', items: type(BillingProfilesResponseSchema).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdBulkDownload = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/bulk/download',
    tags: ['bulk'],
    summary: 'Get advertiser entities in bulk',
    description:
      'Create an asynchronous report that may include information on campaigns, ad groups, product groups, ads,\nkeywords, schedules, labels, and/or entity change history; can filter by campaigns. Though the entities may be\nactive, archived, or paused, only active entities will return data. When `ENTITY_HISTORY` is requested, the report\nreturns audit-log change events for the ad account regardless of entity status.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'campaign_filter?': BulkDownloadCampaignFilterSchema,
      'entity_ids?': type(BulkDownloadEntityIdsItemsSchema)
        .array()
        .describe(
          'All entities specified by these IDs as well as their children and grandchildren will be downloaded if the entity type is one of the types requested to be downloaded.',
        ),
      'entity_types?': type(type(BulkEntityTypeSchema).array())
        .and(type('1 <= unknown[] <= 6'))
        .describe(
          'All entity types specified will be downloaded. Fewer types result in faster downloads.',
        ),
      'output_format?': BulkOutputFormatSchema,
      'updated_since?': type('string')
        .and(/^\d+$/)
        .describe('Unix UTC timestamp to retrieve all entities that have changed since this time.'),
    }),
  )
  .output(BulkDownloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdBulkUpsert = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/bulk/upsert',
    tags: ['bulk'],
    summary: 'Create/update ad entities in bulk',
    description:
      'Either create or update any combination of campaigns, ad groups, product groups, ads, keywords, schedules, or labels.\nNote that this request will be processed asynchronously; the response will include a `request_id`\nthat can be used to obtain the status of the request.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'create?': BulkUpsertRequestCreateSchema,
      'update?': BulkUpsertRequestUpdateSchema,
    }),
  )
  .output(BulkUpsertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdBulkBulkRequestId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/bulk/{bulk_request_id}',
    tags: ['bulk'],
    summary: 'Download advertiser entities in bulk',
    description:
      'Get the status of a bulk request by `request_id`, along with a download URL that will allow you to download the\nnew or updated entity data (campaigns, ad groups, product groups, ads, schedules, keywords) or entity change history.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      bulk_request_id: type('string'),
      'include_details?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(BulkJobDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdCampaignAdPreview = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/campaign_ad_preview',
    tags: ['ads'],
    summary: 'Fetch ad preview records for one or more ad groups',
    description:
      'Fetch ad preview records for one or more ad groups.\nReturns all active previews associated with the provided ad group IDs.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_group_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AdGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
    }),
  )
  .output(type(CampaignAdPreviewSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdCampaignAdPreview = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/campaign_ad_preview',
    tags: ['ads'],
    summary: 'Create ad preview records for one or more ad groups',
    description:
      'Create ad preview records for one or more ad groups that can be shared.\nEach ad group is processed independently; individual failures do not block other previews.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(
    type(
      type({
        data: type(CampaignAdPreviewSchema)
          .or(type({ exceptions: PinterestLibErrorSchema }))
          .describe('Created/updated resource on success or error details on failure'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdAccountsAdAccountIdCampaignAdPreview = os
  .route({
    method: 'DELETE',
    path: '/ad_accounts/{ad_account_id}/campaign_ad_preview',
    tags: ['ads'],
    summary: 'Delete ad preview records for one or more ad groups',
    description:
      'Delete ad preview records for one or more ad groups.\nAll ad groups are validated before deleting any records.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_group_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AdGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
    }),
  )
  .output(
    type(type({ status: type(PinterestLibStatus204Schema).or(PinterestLibErrorSchema) })).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdCampaigns = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/campaigns',
    tags: ['campaigns'],
    summary: 'List campaigns',
    description:
      "Get a list of the campaigns in the specified `ad_account_id`, filtered by the specified options.\n- The token's user_account must either be the Owner of the specified ad account, or have one of the necessary\nroles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
      'campaign_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(CampaignIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      'entity_statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EntityStatusSchema).array(),
      ),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(CampaignSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdCampaigns = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/campaigns',
    tags: ['campaigns'],
    summary: 'Create campaigns',
    description:
      "\nCreate multiple new campaigns. Every campaign has its own campaign_id and houses one or more ad groups, which contain one or more ads.\n\nFor more, see [Set up your campaign](https://help.pinterest.com/en/business/article/set-up-your-campaign/).\n\n**Campaign objective types are changing!**\n\nAs part of objective simplification, `WEB_CONVERSION` and `CATALOG_SALES` objectives are being deprecated and replaced by `SALES` and `LEADS`. A new optional `intended_promotion_type` parameter is also being introduced, allowing you to create ads from either Pins or product catalog under the `SALES` and `CONSIDERATION` objectives. Legacy objectives remain available until **February 1, 2027**, after which you will need to migrate your campaigns to the new objectives. Get [full details and the migration timeline for objective simplification](/docs/work-with-ads/try-out-campaign-objective-type-simplification/).\n\n\n**Note:**\n- The values for `lifetime_spend_cap` and `daily_spend_cap` are microcurrency amounts based on the currency field set in the advertiser's profile (e.g. USD).\n\nMicrocurrency is used to track very small transactions, based on the currency set in the advertiser's profile.\n\nA microcurrency unit is 10^(-6) of the standard unit of currency selected in the advertiser's profile.\n\n**Equivalency equations**, using dollars as an example currency:\n\n- $1 = 1,000,000 microdollars\n- 1 microdollar = $0.000001\n\n**To convert between currency and microcurrency**, using dollars as an example currency:\n\n- To convert dollars to microdollars, multiply dollars by 1,000,000\n- To convert microdollars to dollars, divide microdollars by 1,000,000",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(CampaignBatchWriteResponseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdCampaigns = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/campaigns',
    tags: ['campaigns'],
    summary: 'Update campaigns',
    description:
      "Update multiple ad campaigns based on campaign_ids.\n\n**Campaign objective types are changing!**\n\nAs part of objective simplification, `WEB_CONVERSION` and `CATALOG_SALES` objectives are being deprecated and replaced by `SALES` and `LEADS`. A new optional `intended_promotion_type` parameter is also being introduced, allowing you to create ads from either Pins or product catalog under the `SALES` and `CONSIDERATION` objectives. Legacy objectives remain available until **February 1, 2027**, after which you will need to migrate your campaigns to the new objectives. Get [full details and the migration timeline for objective simplification](/docs/work-with-ads/try-out-campaign-objective-type-simplification/).\n\n**Note:**\n- The values for `lifetime_spend_cap` and `daily_spend_cap` are microcurrency amounts based on the currency field set in the advertiser's profile (e.g. USD).\n\nMicrocurrency is used to track very small transactions, based on the currency set in the advertiser's profile.\n\nA microcurrency unit is 10^(-6) of the standard unit of currency selected in the advertiser's profile.\n\n**Equivalency equations**, using dollars as an example currency:\n\n- $1 = 1,000,000 microdollars\n- 1 microdollar = $0.000001\n\n**To convert between currency and microcurrency**, using dollars as an example currency:\n\n- To convert dollars to microdollars, multiply dollars by 1,000,000\n- To convert microdollars to dollars, divide microdollars by 1,000,000",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(CampaignBatchWriteResponseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdCampaignsAnalytics = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/campaigns/analytics',
    tags: ['campaigns'],
    summary: 'Get campaign analytics',
    description:
      "Get analytics for the specified campaigns in the specified `ad_account_id`, filtered by the specified options.\n- The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n- If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n- If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      campaign_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(CampaignIdRequiredTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      columns: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
      ),
      granularity: GranularitySchema,
      'click_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'engagement_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'view_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'conversion_report_time?': type("'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'"),
      'aggregate_report_rows?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'reporting_timezone?': ReportingTimeZoneSchema,
    }),
  )
  .output(type(CampaignsAnalyticsMetricsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdCampaignsDeliveryEstimates = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/campaigns/delivery_estimates',
    tags: ['campaigns'],
    summary: 'Get campaign delivery estimates',
    description:
      'Get delivery estimates for an ads campaign\n\n**This endpoint is currently in beta and is not available to all apps [Learn more](/docs/new/about-beta-access/).**',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(CampaignDeliveryEstimatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdCampaignsTargetingAnalytics = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/campaigns/targeting_analytics',
    tags: ['campaigns'],
    summary: 'Get targeting analytics for campaigns',
    description:
      'Get targeting analytics for one or more campaigns. For the requested account and metrics, the response will include the requested metric information (e.g. SPEND_IN_DOLLAR) for the requested target type (e.g. "age_bucket") for applicable values (e.g. "45-49").\n\n* The token\'s user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n* If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n* If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      campaign_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(CampaignIdRequiredTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      targeting_types: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AdsAnalyticsCampaignTargetingTypeSchema).array()).and(
            type('1 <= unknown[] <= 14'),
          ),
        ),
      ),
      columns: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
      ),
      granularity: GranularitySchema,
      'click_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'engagement_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'view_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'conversion_report_time?': type("'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'"),
      'attribution_types?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ConversionReportAttributionTypeSchema).array()).and(type('unknown[] <= 2')),
        ),
      ),
      'reporting_timezone?': ReportingTimeZoneSchema,
    }),
  )
  .output(MetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdCampaignsCampaignId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/campaigns/{campaign_id}',
    tags: ['campaigns'],
    summary: 'Get campaign',
    description: 'Get a specific campaign given the campaign ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      campaign_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(CampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdConversionDeletionRequests = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/conversion_deletion_requests',
    tags: ['conversion_deletion_requests'],
    summary: 'List conversion deletion requests',
    description:
      '**This endpoint is currently in beta and not available to all apps.**\n[Learn more](/docs/key-concepts/using-beta-and-restricted-features/).\nGet a list of the conversion deletion requests for the specified `ad_account_id`.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
    }),
  )
  .output(
    type({ 'bookmark?': 'string | null', items: type(ConversionDeletionRequestSchema).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdConversionDeletionRequests = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/conversion_deletion_requests',
    tags: ['conversion_deletion_requests'],
    summary: 'Create a conversion deletion request',
    description:
      '**This endpoint is currently in beta and not available to all apps.**\n[Learn more](/docs/key-concepts/using-beta-and-restricted-features/).\nCreate a request to delete conversion data for a list of user emails and/or EPIKs, limited to the specified `ad_account_id`.\nAfter 72 hours the request is processed and submitted to our deletion process. Then the deletion process ensures deletion\nwithin a 30 days period, once the request is submitted to the deletion process it cannot be canceled.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      deletion_targets: ConversionDeletionRequestTargetsSchema.describe(
        'Object containing the targets of the conversion deletion request. Users can be identified with user_emails, epiks, or both within the same request.',
      ),
    }),
  )
  .output(ConversionDeletionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdConversionDeletionRequestsRequestId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/conversion_deletion_requests/{request_id}',
    tags: ['conversion_deletion_requests'],
    summary: 'Get a single conversion deletion request',
    description:
      '**This endpoint is currently in beta and not available to all apps.**\n[Learn more](/docs/key-concepts/using-beta-and-restricted-features/).\nGet a single conversion deletion request from `ad_account_id` with `request_id`.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      request_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(ConversionDeletionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdAccountsAdAccountIdConversionDeletionRequestsRequestId = os
  .route({
    method: 'DELETE',
    path: '/ad_accounts/{ad_account_id}/conversion_deletion_requests/{request_id}',
    tags: ['conversion_deletion_requests'],
    summary: 'Delete a conversion deletion request',
    description:
      '**This endpoint is currently in beta and not available to all apps.**\n[Learn more](/docs/key-concepts/using-beta-and-restricted-features/).\nDelete a conversion deletion request from `ad_account_id` with `request_id`.\nThis will cancel the request and prevent it from being processed. This can only be\ndone if the request is in the `PENDING` status and before the 72 hours mark.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      request_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(ConversionDeletionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdConversionEqs = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/conversion_eqs',
    tags: ['conversion_eqs'],
    summary: 'Get event quality score (EQS)',
    description:
      'Get the Event Quality Score (EQS) of your conversion signals.\n\n[Event Quality Score](https://help.pinterest.com/en/business/article/eqs) indicates how effective the customer information and event insights (metadata) passed with your web, app and offline conversion events may be at matching to a Pinterest user.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      lookback_period: LookbackPeriodOptionsSchema,
      'source_platform?': SourcePlatformOptionsSchema,
      'ingestion_source?': IngestionSourceOptionsSchema,
    }),
  )
  .output(type(EventQualityScoreSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdConversionSegments = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/conversion_segments',
    tags: ['conversion_segments'],
    summary: 'Create conversion segment',
    description:
      '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nCreate a conversion segment.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'catalog_id?': type('string')
        .and(/^\d+$/)
        .describe(
          'ID of the catalog. If provided, `filters` is required. At least one of `catalog_id` or `product_ids` must be provided.',
        ),
      conversion_types: type(ConversionSegmentConversionTypeSchema)
        .array()
        .describe('Conversion segment types.'),
      'filters?': ConversionSegmentFiltersSchema.describe(
        'Product filters that select catalog items for this conversion segment.',
      ),
      name: type('string').describe('Conversion segment name.'),
      'product_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe(
          'List of product IDs. At least one of `product_ids` or `catalog_id` must be provided.',
        ),
    }),
  )
  .output(ConversionSegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentId = os
  .route({
    method: 'DELETE',
    path: '/ad_accounts/{ad_account_id}/conversion_segments/{conversion_segment_id}',
    tags: ['conversion_segments'],
    summary: 'Delete conversion segment',
    description: 'Delete a conversion segment.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
    }),
  )
  .output(ConversionSegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdConversionSegmentsConversionSegmentId = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/conversion_segments/{conversion_segment_id}',
    tags: ['conversion_segments'],
    summary: 'Update conversion segment',
    description: 'Update a conversion segment.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      'catalog_id?': type('string')
        .and(/^\d+$/)
        .describe(
          'ID of the catalog. If provided, `filters` is required. At least one of `catalog_id` or `product_ids` must be provided.',
        ),
      'conversion_types?': type(ConversionSegmentConversionTypeSchema)
        .array()
        .describe('Conversion segment types.'),
      'filters?': ConversionSegmentFiltersUpdateSchema.describe(
        'Product filters that select catalog items for this conversion segment.',
      ),
      'name?': type('string').describe('Conversion segment name.'),
      'product_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe(
          'List of product IDs. At least one of `product_ids` or `catalog_id` must be provided.',
        ),
    }),
  )
  .output(ConversionSegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdConversionTags = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/conversion_tags',
    tags: ['conversion_tags'],
    summary: 'List conversion tags',
    description: 'List conversion tags associated with an ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'filter_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ items: type(ConversionTagSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdConversionTags = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/conversion_tags',
    tags: ['conversion_tags'],
    summary: 'Create conversion tag',
    description:
      "Create a conversion tag, also known as [Pinterest tag](https://help.pinterest.com/en/business/article/set-up-the-pinterest-tag), with the option to enable enhanced match.\n\nThe Pinterest Tag tracks actions people take on the ad account's website after they view the ad account's ad on Pinterest. The advertiser needs to customize this tag to track conversions.\n\nFor more information, see:\n\n[Set up the Pinterest tag](https://help.pinterest.com/en/business/article/set-up-the-pinterest-tag)\n\n[Pinterest Tag](/docs/track-conversions/pinterest-tag/)\n\n[Enhanced match](/docs/track-conversions/pinterest-tag/#enhanced-match)",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'aem_db_enabled?': type('boolean | null').describe(
        'Whether Automatic Enhanced Match birthdate is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
      ),
      'aem_enabled?': type('boolean | null').describe(
        'Whether Automatic Enhanced Match email is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
      ),
      'aem_external_id_enabled?': type('boolean | null').describe(
        'Whether Automatic Enhanced Match external ID is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
      ),
      'aem_fnln_enabled?': type('boolean | null').describe(
        'Whether Automatic Enhanced Match name is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
      ),
      'aem_ge_enabled?': type('boolean | null').describe(
        'Whether Automatic Enhanced Match gender is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
      ),
      'aem_loc_enabled?': type('boolean | null').describe(
        'Whether Automatic Enhanced Match location is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
      ),
      'aem_ph_enabled?': type('boolean | null').describe(
        'Whether Automatic Enhanced Match phone is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
      ),
      'aem_product_metadata_enabled?': type('boolean | null').describe(
        'Whether Automatic Enhanced Match product metadata is enabled. Product metadata may include details such as product ID, product category, order value, and order ID. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for the current list and more information.',
      ),
      'md_frequency?': type('number | null').describe('Metadata ingestion frequency.'),
      name: type('string').describe('Conversion tag name.'),
    }),
  )
  .output(ConversionTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdConversionTagsOcpmEligible = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/conversion_tags/ocpm_eligible',
    tags: ['conversion_tags'],
    summary: 'Get Ocpm eligible conversion tags',
    description: 'Get Ocpm eligible conversion tag events for an ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(ConversionTagsOcpmEligibleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdConversionTagsPageVisit = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/conversion_tags/page_visit',
    tags: ['conversion_tags'],
    summary: 'Get page visit conversion tags',
    description: 'Get all page visit conversion tag events for an ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
    }),
  )
  .output(
    type({ 'bookmark?': 'string | null', items: type(ConversionEventResponseSchema).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdConversionTagsConversionTagId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/conversion_tags/{conversion_tag_id}',
    tags: ['conversion_tags'],
    summary: 'Get conversion tag',
    description: 'Get information about an existing conversion tag.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      conversion_tag_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(ConversionTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdCustomerLists = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/customer_lists',
    tags: ['customer_lists'],
    summary: 'Get customer lists',
    description:
      'Get a set of customer lists including id and name based on the filters provided.\n\n(Customer lists are a type of audience.) For more information, see [Audience targeting](https://help.pinterest.com/en/business/article/audience-targeting) or the [Audiences](/docs/api-features/targeting-overview/) section of the ads management guide.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
      'exclude_nca?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(CustomerListSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdCustomerLists = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/customer_lists',
    tags: ['customer_lists'],
    summary: 'Create customer lists',
    description:
      'Create a customer list from your records (hashed or plain-text email addresses, or hashed MAIDs or IDFAs).\n\nA customer list is one of the four types of Pinterest audiences: for more information, see [Audience targeting](https://help.pinterest.com/en/business/article/audience-targeting) or the [Audiences](/docs/api-features/targeting-overview/) section of the ads management guide.\n\n**Please review our [requirements](https://help.pinterest.com/en/business/article/audience-targeting#section-13341) for what type of information is allowed when uploading a customer list.**\n \nWhen you create a customer list, the system scans the list for existing Pinterest accounts; the list must include at least 100 Pinterest accounts. Your original list will be deleted when the matching process is complete. The filtered list – containing only the Pinterest accounts that were included in your starting list – is what will be used to create the audience.\n \nTo use your customer list after creating it, convert it into a customer list audience by passing the `CUSTOMER_LIST` audience type at the [create audience endpoint](https://developer.pinterest.com/docs/api/v5/audiences-create).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'is_nca?': type('boolean').describe(
        'Whether the list was uploaded for new customer acquisition (expanded matching). Immutable after creation.',
      ),
      'list_type?': UserListTypeSchema.describe('Type of customer list (e.g., EMAIL, IDFA, MAID).'),
      name: type('string').describe('Customer list name.'),
      'records?': type('string').describe(
        'Records list. Can be any combination of emails, MAIDs, or IDFAs. Emails must be lowercase and can be plain text or hashed using SHA1, SHA256, or MD5. MAIDs and IDFAs must be hashed with SHA1, SHA256, or MD5.\n\nProvide exactly one of `records` or `records_v2`.',
      ),
      'records_v2?': type(CustomerListRecordRowSchema)
        .array()
        .describe(
          '[**Restricted**](/docs/getting-started/using-beta-and-restricted-features/)\n \nMulti-field record format. Array of objects with optional `email`, `maid`, `ip_address`, `user_agent`, `external_id`, `hashed_pinner_id`, `hashed_phone_number`, and `liveramp_envelope` per row. \n\nProvide exactly one of `records` or `records_v2`. \n\nThis parameter is supported only if `is_nca` is set to `true`.',
        ),
    }),
  )
  .output(CustomerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdCustomerListsCustomerListId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}',
    tags: ['customer_lists'],
    summary: 'Get customer list',
    description: 'Gets a specific customer list given the customer list ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      customer_list_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(CustomerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdCustomerListsCustomerListId = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}',
    tags: ['customer_lists'],
    summary: 'Update customer list',
    description:
      'Append or remove records to/from an existing customer list. (A customer list is one of the four types of Pinterest audiences.)\n\nWhen you add records to an existing customer list, the system scans the additions for existing Pinterest accounts; those are the records that will be added to your "CUSTOMER_LIST" audience. Your original list of records to add will be deleted when the matching process is complete.\n\nFor more information, see [Audience targeting](https://help.pinterest.com/en/business/article/audience-targeting) or the [Audiences](/docs/api-features/targeting-overview/) section of the ads management guide.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      customer_list_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      operation_type: UserListOperationTypeSchema.describe(
        'Customer list update operation type (add or remove). Only valid in update request body.',
      ),
      'records?': type('string').describe(
        'Records list. Can be any combination of emails, MAIDs, or IDFAs. Emails must be lowercase and can be plain text or hashed using SHA1, SHA256, or MD5. MAIDs and IDFAs must be hashed with SHA1, SHA256, or MD5.\n\nProvide exactly one of `records` or `records_v2`.',
      ),
      'records_v2?': type(CustomerListRecordRowSchema)
        .array()
        .describe(
          '[**Restricted**](/docs/getting-started/using-beta-and-restricted-features/)\n \nMulti-field record format. Array of objects with optional `email`, `maid`, `ip_address`, `user_agent`, `external_id`, `hashed_pinner_id`, `hashed_phone_number`, and `liveramp_envelope` per row. \n\nProvide exactly one of `records` or `records_v2`. \n\nThis parameter is supported only if `is_nca` is set to `true`.',
        ),
    }),
  )
  .output(CustomerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdCustomerListsCustomerListIdUploads = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}/uploads',
    tags: ['customer_list_uploads'],
    summary: 'Create customer list upload',
    description:
      'Create a customer list upload request for multipart S3 upload.\n\nNote: Each part must be at least 5mb; however the last part can be any size greater than 0.\nClients with smaller files can request a single part count. This minimal part size restriction is defined by the AWS S3 API.\n\n**Please review the [update customer list endpoint](/docs/api/v5/customer_lists-update/) documentation for additional information.**',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      customer_list_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      operation: UserListOperationTypeSchema,
      total_parts: type('number.integer >= 1 & number.integer <= 10').describe(
        'Number of parts to upload the file in.',
      ),
    }),
  )
  .output(CustomerListUploadCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}/uploads/{customer_list_upload_id}',
    tags: ['customer_list_uploads'],
    summary: 'Get customer list upload',
    description: 'Get the metadata for a given upload by its ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      customer_list_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
    }),
  )
  .output(CustomerListUploadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRun = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}/uploads/{customer_list_upload_id}/run',
    tags: ['customer_list_uploads'],
    summary: 'Run customer list upload',
    description: 'Begin processing a customer list upload.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      customer_list_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
    }),
  )
  .output(CustomerListUploadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdCustomerSegments = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/customer_segments',
    tags: ['customer_segment'],
    summary: 'List customer segments',
    description: 'Get a list of the customer segments in the specified `ad_account_id`.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
      'include_sizing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_query?': type('string'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(CustomerSegmentSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdCustomerSegments = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/customer_segments',
    tags: ['customer_segment'],
    summary: 'Create customer segments',
    description:
      'Customer segments allow advertisers to define existing customers for Pinterest Performance+ campaigns. Customer segments are made up of audience lists.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      audience_ids: type('string[]').describe('Audience IDs included in the customer segment.'),
      name: type('string').describe('Customer segment name.'),
    }),
  )
  .output(CustomerSegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdCustomerSegments = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/customer_segments',
    tags: ['customer_segment'],
    summary: 'Update customer segments',
    description: 'Update the customer segment given advertiser ID and customer segment ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'audience_ids?': type('string[]').describe(
        'Audience IDs to update the customer segment to. Only applicable for UPDATE operations.',
      ),
      id: type('string').and(/^\d+$/).describe('Customer segment ID.'),
      operation_type: AudienceUpdateOperationTypeSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdEvents = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/events',
    tags: ['conversion_events'],
    summary: 'Send conversions',
    description:
      "The Pinterest API offers advertisers a way to send Pinterest their conversion information (including web conversions, in-app conversions, or even offline conversions) based on their `ad_account_id`. The request body should be a JSON object.\n- This endpoint requires an `access_token` be generated through Ads Manager. Review the [Conversions Guide](/docs/api-features/conversion-overview/) for more details. (Note that the authorization header required is `Authorization: Bearer <access_token>`).\n- The token's `user_account` must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Audience, Campaign. (Note that the token can be used across multiple ad accounts under an user ID.)\n- This endpoint has a rate limit of 5,000 calls per minute per ad account.\n- If the merchant is submitting this information using both Pinterest conversion tags and the Pinterest API, Pinterest will remove duplicate information before reporting. (Note that events that took place offline cannot be deduplicated.)",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      data: type(type(ConversionEventsDataItemsSchema).array())
        .and(type('1 <= unknown[] <= 1000'))
        .describe('A list of events (one or more) encapsulated by a data object.'),
    }),
  )
  .output(ConversionEventsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdInsightsAudiences = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/insights/audiences',
    tags: ['audience_insights'],
    summary: 'Get audience insights scope and type',
    description:
      'Get the scope and type of available audiences, which along with a date, is an audience that has recently had an interaction (referred to here as a type) on pins. Interacted pins can belong to at least the most common **partner** or **Pinterest** scopes. This means that user interactions made on advertiser or partner pins will have the **partner** scope. You can also have user interactions performed in general on Pinterest with the **Pinterest** scope. In that case, you can then use the returned type and scope values together on requests to other endpoints to retrieve insight metrics for a desired audience.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(type({ items: type(AudienceDefinitionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdKeywords = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/keywords',
    tags: ['keywords'],
    summary: 'Get keywords',
    description:
      '    Get a list of keywords based on the filters provided. If no filter is provided, it will default to the `ad_account_id` filter, which means it will only return keywords that specifically have `parent_id` set to the `ad_account_id`. Note: Keywords can have `ad_account_ids`, `campaign_ids`, and `ad_group_ids` set as their `parent_ids`. Keywords created through Ads Manager will have their `parent_id` set to an `ad_group_id`, not `ad_account_id`.\n\n    For more information, see [Keyword targeting](https://help.pinterest.com/en/business/article/keyword-targeting).\n\n    **Notes:**\n    - Advertisers and campaigns can only be assigned keywords with excluding (`_NEGATIVE`).\n    - All keyword match types are available for ad groups.\n\n    For more information on match types, see [match type enums](/docs/api-features/targeting-overview/).\n\n    **Returns:**\n    - A successful call returns an object containing an array of new keyword objects and an empty `errors` object array.\n    - An unsuccessful call returns an empty keywords array, and instead, inserts the entire object with nulled/negated properties into the `errors` object array:\n      ```json\n      {\n        "keywords": [],\n        "errors": [\n          {\n            "data": {\n              "archived": null,\n              "match_type": "EXACT",\n              "parent_type": null,\n              "value": "foobar",\n              "parent_id": null,\n              "type": "keyword",\n              "id": null\n            },\n            "error_messages": [\n              "Advertisers and Campaigns only accept excluded targeting attributes."\n            ]\n          }\n        ]\n      }',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'campaign_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'ad_group_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'ad_group_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PinterestLibIntegerFormatTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      'match_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(MatchTypeSchema).array()).and(type('1 <= unknown[] <= 5')),
      ),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(KeywordSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdKeywords = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/keywords',
    tags: ['keywords'],
    summary: 'Create keywords',
    description:
      '  Create keywords for the following entity types (advertiser, campaign, ad group, or ad). For more information, see [Keyword targeting](https://help.pinterest.com/en/business/article/keyword-targeting).\n\n  **Notes:**\n  - Advertisers and campaigns can only be assigned keywords with excluding (`_NEGATIVE`).\n  - All keyword match types are available for ad groups.\n\n  For more information on match types, see [match type enums](/docs/api-features/targeting-overview/).\n\n  **Returns:**\n  - A successful call returns an object containing an array of new keyword objects and an empty `errors` object array.\n  - An unsuccessful call returns an empty keywords array, and instead, inserts the entire object with nulled/negated properties into the `errors` object array:\n    ```json\n    {\n      "keywords": [],\n      "errors": [\n        {\n          "data": {\n            "archived": null,\n            "match_type": "EXACT",\n            "parent_type": null,\n            "value": "foobar",\n            "parent_id": null,\n            "type": "keyword",\n            "id": null\n          },\n          "error_messages": [\n            "Advertisers and Campaigns only accept excluded targeting attributes."\n          ]\n        }\n      ]\n    }',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      keywords: type(KeywordCreateItemSchema).array().describe('Keywords'),
      parent_id: type('string').describe('Keyword data'),
    }),
  )
  .output(KeywordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdKeywords = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/keywords',
    tags: ['keywords'],
    summary: 'Update keywords',
    description:
      "  Update one or more keywords' bid and archived fields. Archiving\n  a keyword effectively deletes it - keywords no longer receive metrics and\n  are no longer visible within the parent entity's keywords list.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'keywords?': type(KeywordUpdateItemSchema).array().describe('Keywords'),
    }),
  )
  .output(KeywordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdKeywordsMetrics = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/keywords/metrics',
    tags: ['keywords'],
    summary: "Get country's keyword metrics",
    description:
      '  See keyword metrics for a specified country, aggregated across all of Pinterest.\n  (Definitions are available from the "Get delivery metrics definitions"\n  [API endpoint](/docs/api/v5/#operation/delivery_metrics/get)).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      country_code: type('string'),
      keywords: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 2000')),
        ),
      ),
    }),
  )
  .output(KeywordsMetricsArrayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdLabels = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/labels',
    tags: ['labels'],
    summary: 'List labels',
    description:
      '[Closed beta](/docs/getting-started/using-beta-and-restricted-features/)\n\nSee a list of labels for assets that your account owns, and filter the list by different criteria.\nIf no filter is provided, it will default to labels associated with the ad account id.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'campaign_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(CampaignIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      'label_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(QueryLabelIdsItemsSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      'entity_statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(QueryLabelEntityStatusesItemsSchema).array(),
      ),
      'label_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(QueryLabelTypesItemsSchema).array(),
      ),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(LabelSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdLabels = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/labels',
    tags: ['labels'],
    summary: 'Create labels',
    description:
      '[Closed beta](/docs/getting-started/using-beta-and-restricted-features/)\n\nApply one or more labels to a campaign.\nFuture releases may support labels for other [entities](/docs/key-concepts/pinterest-entities/).\nCurrently, you can apply brand and custom labels. Future releases will provide more options.\n\n**Note:** You can only apply one brand label to a campaign. You can apply 30 custom labels to a campaign.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      labels: LabelCreateArraySchema,
    }),
  )
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdLabels = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/labels',
    tags: ['labels'],
    summary: 'Update labels',
    description:
      '[Closed beta](/docs/getting-started/using-beta-and-restricted-features/)\n\nChange the properties of one or more labels.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      labels: type(LabelUpdateItemSchema)
        .array()
        .describe('Labels that you are applying to the campaign.'),
    }),
  )
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdLabelsLabelIdApply = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/labels/{label_id}/apply',
    tags: ['labels'],
    summary: 'Apply label to entity',
    description:
      '  [Closed beta](/docs/getting-started/using-beta-and-restricted-features/)\n\n  Apply a label to one or more campaigns.\n  Future releases may support labels for other [entities](/docs/key-concepts/pinterest-entities/) in addition to campaigns.\n  Currently, you can apply **brand** and **custom** labels. Future releases will provide more options.\n\n  **Note:** You can only apply one brand label to a campaign. You can apply up to 30 custom labels to a campaign.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      label_id: type('string'),
      entity_ids: type('string[]').describe('Entity IDs to apply label to.'),
    }),
  )
  .output(LabeledEntitiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdLabelsLabelIdRemove = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/labels/{label_id}/remove',
    tags: ['labels'],
    summary: 'Remove label from entities',
    description:
      '  [Closed beta](/docs/getting-started/using-beta-and-restricted-features/)\n\n  Remove a label from one or more entities.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      label_id: type('string'),
      entity_ids: type('string[]').describe('Entity IDs to apply label to.'),
    }),
  )
  .output(LabeledEntitiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdLeadForms = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/lead_forms',
    tags: ['lead_forms'],
    summary: 'List lead forms',
    description:
      "**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nList lead forms associated with an ad account ID.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(LeadFormSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdLeadForms = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/lead_forms',
    tags: ['lead_forms'],
    summary: 'Create lead forms',
    description:
      "**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nCreate lead forms. Lead forms are used in lead ads and allow you to control what text appears on the lead form's description, questions and confirmation sections.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(
    type({
      items: type(
        type({
          'data?': LeadFormSchema,
          'exceptions?': type(PinterestLibBatchItemExceptionSchema).array(),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdLeadForms = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/lead_forms',
    tags: ['lead_forms'],
    summary: 'Update lead forms',
    description:
      "**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nUpdate lead forms. Lead ads help you reach people who are actively looking for, and interested in, your goods and services. The lead form can be associated with an ad to allow people to fill out the form.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(
    type({
      items: type(
        type({
          'data?': LeadFormSchema,
          'exceptions?': type(PinterestLibBatchItemExceptionSchema).array(),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdLeadFormsLeadFormId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/lead_forms/{lead_form_id}',
    tags: ['lead_forms'],
    summary: 'Get lead form by id',
    description:
      "**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nGets a lead form given it's ID. It must also be associated with the provided ad account ID.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      lead_form_id: type('string').and(/^\d+$/),
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(LeadFormSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdLeadFormsLeadFormIdTest = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/lead_forms/{lead_form_id}/test',
    tags: ['lead_forms'],
    summary: 'Create lead form test data',
    description:
      'Create lead form test data based on the list of answers provided as part of the body.\n- List of answers should follow the questions creation order.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      lead_form_id: type('string').and(/^\d+$/),
      answers: type('string[]').describe('Test lead answers. Should follow the creation order.'),
    }),
  )
  .output(LeadFormTestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdLeadsSubscriptions = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/leads/subscriptions',
    tags: ['lead_ads'],
    summary: 'Get lead ads subscriptions',
    description:
      "Get the advertiser's list of lead ads subscriptions. Only requests for the OWNER or ADMIN of the ad_account will be allowed.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(LeadSubscriptionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdLeadsSubscriptions = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/leads/subscriptions',
    tags: ['lead_ads'],
    summary: 'Create lead ads subscription',
    description:
      'Create a lead ads webhook subscription.\nSubscriptions allow Pinterest to deliver lead data from Ads Manager directly to the subscriber. Subscriptions can exist for a specific lead form or at ad account level.\n  - Only requests for the OWNER or ADMIN of the ad_account will be allowed.\n  - Advertisers can set up multiple integrations using ad_account_id + lead_form_id but only one integration per unique records.\n  - For data security, egress lead data is encrypted with AES-256-GCM.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'partner_access_token?': type('string').describe(
        'Partner access token. Only for clients that requires authentication. We recommend to avoid this param.',
      ),
      'partner_metadata?': PartnerMetadataSchema.describe(
        'Partner metadata. Only for clients that requires special handling. We recommend to avoid this param.',
      ),
      'partner_refresh_token?': type('string').describe(
        'Partner refresh token. Only for clients that requires authentication. We recommend to avoid this param.',
      ),
    }),
  )
  .output(LeadSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/leads/subscriptions/{subscription_id}',
    tags: ['lead_ads'],
    summary: 'Get lead ads subscription by ID',
    description:
      "Get an existing lead ads webhook subscription by ID.\n  - Only requests for the OWNER or ADMIN of the ad_account will be allowed.'",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      subscription_id: type('string').and(/^\d+$/),
    }),
  )
  .output(LeadSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/ad_accounts/{ad_account_id}/leads/subscriptions/{subscription_id}',
    tags: ['lead_ads'],
    summary: 'Delete lead ads subscription',
    description:
      "Delete an existing lead ads webhook subscription by ID.\n  - Only requests for the OWNER or ADMIN of the ad_account will be allowed.'",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      subscription_id: type('string').and(/^\d+$/),
    }),
  )
  .output(LeadSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdLeadsExport = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/leads_export',
    tags: ['leads_export'],
    summary: 'Create a request to export leads collected from a lead ad',
    description:
      "**This feature is currently in beta and not available to all apps. If you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nCreate an export of leads collected from a lead ad. This returns a `leads_export_id` token that you can use to download the export when it is ready.\n\nNote: Lead ad data will be available up to 30 days after the lead has been submitted.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_id: type('string').and(/^\d+$/).describe('ID for the ad collecting leads.'),
      end_date: type('string')
        .and(/^\d{4}-\d{2}-\d{2}$/)
        .describe('Export leads collected on and before end date (UTC). Format: YYYY-MM-DD.'),
      start_date: type('string')
        .and(/^\d{4}-\d{2}-\d{2}$/)
        .describe('Export leads collected on and after start date (UTC). Format: YYYY-MM-DD.'),
    }),
  )
  .output(LeadsExportsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdLeadsExportLeadsExportId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/leads_export/{leads_export_id}',
    tags: ['leads_export'],
    summary: 'Get the lead export from the lead export create call',
    description:
      "**This feature is currently in beta and not available to all apps. If you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nGet the export of leads collected from a lead ad. This returns a URL to a list of lead export given a lead_export_id token returned from the create a lead export call. You can use the URL to download the report.\n\nNote: Lead ad data will be available up to 30 days after the lead has been submitted.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      leads_export_id: type('string').and(/^\d+$/),
    }),
  )
  .output(LeadsExportResponseDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdMmmReports = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/mmm_reports',
    tags: ['ad_accounts'],
    summary: 'Get advertiser Marketing Mix Modeling (MMM) report.',
    description:
      '    Get an mmm report for an ad account. This returns a URL to an\n    mmm metrics report given a token returned from the create mmm report endpoint.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      token: type('string'),
    }),
  )
  .output(MMMReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdMmmReports = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/mmm_reports',
    tags: ['ad_accounts'],
    summary: 'Create a request for a Marketing Mix Modeling (MMM) report',
    description:
      "    This creates an asynchronous mmm report based on the given request.\n    It returns a token that you can use to download the report when it is\n    ready. NOTE: An additional limit of 5 queries per minute per advertiser\n    applies to this endpoint while it's in beta release.\n    For the ADVERTISER_PAID_SPEND_IN_DOLLAR,\n    ADVERTISER_PAID_ECPC_IN_DOLLAR, and ADVERTISER_PAID_ECPM_IN_DOLLAR\n    columns: if you receive bonus media, this value still includes that spend, and it will\n    need to be removed manually with support from your Pinterest account team for a\n    fully netted value. Over time, we'll also subtract bonus media and other incentives as\n    data becomes available. Production and other non-media fees are excluded.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'advertiser_ids?': type('string[]').describe('Advertiser IDs for multi-advertiser report'),
      columns: type(MMMReportingColumnSchema).array().describe('Metric and entity columns'),
      'countries?': type(TargetingAdvertiserCountrySchema)
        .array()
        .describe('A List of countries for filtering'),
      'custom_column_ids?': type('string[]')
        .and(type('unknown[] <= 20'))
        .describe('List of custom column IDs'),
      end_date: type('string')
        .and(/^\d{4}-\d{2}-\d{2}$/)
        .describe('Metric report end date (UTC). Format: YYYY-MM-DD'),
      granularity: MMMReportGranularitySchema.describe(
        '  DAY - metrics are broken down daily.\n\n  WEEK - metrics are broken down weekly.',
      ),
      level: MMMReportLevelSchema.describe('Level of the report'),
      report_name: type('string').describe('Name of the Marketing Mix Modeling (MMM) report'),
      start_date: type('string')
        .and(/^\d{4}-\d{2}-\d{2}$/)
        .describe('Metric report start date (UTC). Format: YYYY-MM-DD'),
      targeting_types: type(type(MMMReportingTargetingTypeSchema).array())
        .and(type('1 <= unknown[] <= 7'))
        .describe('List of targeting types'),
    }),
  )
  .output(MMMReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdMsotEvents = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/msot/events',
    tags: ['msot_events'],
    summary: 'Send Measurement Source Of Truth (MSOT) attributed conversion events',
    description:
      '**This feature is currently in beta and not available to all apps.**\nIf you are interested in joining the beta, reach out to your Pinterest account manager.\n\nAdvertisers or their measurement partners can send attributed MSOT conversion events to Pinterest\nbased on their `ad_account_id`. The request body should be a JSON object.\n\n- These events will not be used in Reporting.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'action_timestamps?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('Timestamp(s) when the ad action(s) happened. Unix timestamp in seconds.'),
      ad_group_id: PinterestLibIntegerFormatTypeSchema.describe(
        'The ID of the ad group that was attributed to the conversion event.',
      ),
      'attribution_model?': AttributionModelSchema.describe(
        'The attribution model used to attribute the conversion event.',
      ),
      'attribution_scope?': AttributionScopeSchema.describe('Ad event type.'),
      'attribution_score?': type('number > 0 & number <= 1').describe(
        'Credit given to the attributed ad actions. Allowed values are > 0 and <= 1.',
      ),
      'campaign_id?': PinterestLibIntegerFormatTypeSchema.describe(
        'The ID of the campaign that was attributed to the conversion event.',
      ),
      'click_window?': type('string').describe(
        'Click window used for attribution (for example, `1d`, `7d`, `30d`, `lifetime`).',
      ),
      'currency?': CurrencySchema.describe(
        'Currency code for the `value` field, required if `value` is present. Currency Codes should be in ISO 4217 standard.',
      ),
      event_id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'A unique id string that identifies this event. If you are already sending us events through Conversions API,\nthen this id should match the event_id sent through Conversions API.',
        ),
      event_name: MsotEventNameSchema.describe('Type of user event.'),
      event_timestamp: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The time when the event occurred. Unix timestamp in seconds.'),
      'total_event_touchpoints?': type('number.integer >= 1').describe(
        'Total number of ad events including other non-Pinterest ad platforms.',
      ),
      'total_events?': type('number.integer >= 1').describe(
        'Deprecated: use `total_events_fractional` instead to avoid rounding errors.\nTotal number of conversion events that are reported in one API call.\n\nIf you are sending one API request for one attributed conversion event then this value should be 1.\nIf you are sending multiple attributed conversion events in one API request then this value should be\nthe total number of attributed conversion events in the request.',
      ),
      'total_events_fractional?': type('number > 0').describe(
        'Total number of conversion events that are reported in one API call. Use this field instead of\n`total_events` to send precise fractional values.\n\nIf you are sending one API request for one attributed conversion event with full credit, this value should be 1.0.\nFor partial attribution, send the exact fractional value (e.g., 0.5 for half credit).',
      ),
      'value?': type('number').describe(
        'Order value of the conversion event. Required if `event_name` is `add_to_cart` or `checkout`.',
      ),
      'view_window?': type('string').describe(
        'View window used for attribution (for example, `1d`, `7d`, `30d`).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdOrderLines = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/order_lines',
    tags: ['order_lines'],
    summary: 'Get order lines.',
    description: 'List existing order lines associated with an ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(OrderLineSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdOrderLinesOrderLineId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/order_lines/{order_line_id}',
    tags: ['order_lines'],
    summary: 'Get order line',
    description: 'Get a specific existing order line associated with an ad account.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      order_line_id: type('string').and(/^\d+$/),
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(OrderLineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdPinsAnalytics = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/pins/analytics',
    tags: ['campaigns'],
    summary: 'Get pins analytics',
    description:
      "Get analytics for the pins given a campaign and pins in the specified `ad_account_id`, filtered by the specified options.\n- The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n- If granularity is not HOUR, the furthest back you can are allowed to pull data is 90 days before the current date in UTC time and the max time range supported is 90 days.\n- If granularity is HOUR, the furthest back you can are allowed to pull data is 8 days before the current date in UTC time and the max time range supported is 3 days. Data will not be provided for conversion metrics but will be available for non-conversion metrics.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      campaign_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      pin_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PinterestLibIntegerFormatTypeSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      columns: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
      ),
      granularity: GranularitySchema,
      'click_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'engagement_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'view_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'conversion_report_time?': type("'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'"),
    }),
  )
  .output(type(AdPinAnalyticsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdProductGroupPromotions = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/product_group_promotions',
    tags: ['product_group_promotions'],
    summary: 'Get product group promotions',
    description:
      'List existing product group promotions associated with an ad account.\n\nInclude either ad_group_id or product_group_promotion_ids in your request.\n\n**Note:** ad_group_ids and product_group_promotion_ids are mutually exclusive parameters.\nOnly provide one. If multiple options are provided, product_group_promotion_ids takes precedence over ad_group_ids. If none are provided, the endpoint returns an error.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
      'product_group_promotion_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PinterestLibIntegerFormatTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      'entity_statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EntityStatusSchema).array(),
      ),
      'ad_group_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(ProductGroupPromotionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdProductGroupPromotions = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/product_group_promotions',
    tags: ['product_group_promotions'],
    summary: 'Create product group promotions',
    description:
      "Add one or more product groups from your catalog to an existing ad group. (Product groups added to an ad group are a 'product group promotion.')",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_group_id: type('string')
        .and(/^(AG)?\d+$/)
        .describe('ID of the ad group the product group promotion belongs to.'),
      product_group_promotion: type(ProductGroupPromotionSchema)
        .array()
        .describe('List of product group promotions to create or update.'),
    }),
  )
  .output(ProductGroupPromotionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdProductGroupPromotions = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/product_group_promotions',
    tags: ['product_group_promotions'],
    summary: 'Update product group promotions',
    description: 'Update multiple existing Product Group Promotions (by product_group_id)',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_group_id: type('string')
        .and(/^(AG)?\d+$/)
        .describe('ID of the ad group the product group promotion belongs to.'),
      product_group_promotion: type(ProductGroupPromotionSchema)
        .array()
        .describe('List of product group promotions to create or update.'),
    }),
  )
  .output(ProductGroupPromotionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/product_group_promotions/{product_group_promotion_id}',
    tags: ['product_group_promotions'],
    summary: 'Get a product group promotion by id',
    description: 'Get a product group promotion by id',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      product_group_promotion_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(ProductGroupPromotionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdProductGroupsAnalytics = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/product_groups/analytics',
    tags: ['product_group_promotions'],
    summary: 'Get product group analytics',
    description:
      "Get analytics for the specified product groups in the specified `ad_account_id`, filtered by the specified options.\n\n- The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n- If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n- If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      product_group_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ProductGroupIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
      ),
      columns: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
      ),
      granularity: GranularitySchema,
      'click_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'engagement_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'view_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'conversion_report_time?': type("'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'"),
      'reporting_timezone?': ReportingTimeZoneSchema,
    }),
  )
  .output(type(ProductGroupAnalyticsItemsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdPromotionAppliedEntities = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/promotion_applied_entities',
    tags: ['ad_groups'],
    summary: 'List of ad groups using promotions IDs.',
    description: '  Get a list of ad groups that are associated with those promotion ids',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
      promotion_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('1 <= unknown[] <= 50')),
      ),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(AdGroupSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdPromotions = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/promotions',
    tags: ['promotions'],
    summary: 'Get promotions',
    description:
      'Gets all promotions associated with an ad account ID that can be\napplied to an ad group. Can be either internally-saved promotions or external\npromotions imported from a commerce integration.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(PromotionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdPromotions = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/promotions',
    tags: ['promotions'],
    summary: 'Create promotions',
    description: 'Create multiple new promotions.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(PromotionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdPromotions = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/promotions',
    tags: ['promotions'],
    summary: 'Update promotions',
    description: 'Update multiple promotions.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(PromotionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdPromotionsPromotionId = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/promotions/{promotion_id}',
    tags: ['promotions'],
    summary: 'Get promotion by id',
    description:
      'Get a promotion by its Pinterest-specific id. It must be associated with the provided ad account id.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      promotion_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(PromotionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdAccountsAdAccountIdPromotionsPromotionId = os
  .route({
    method: 'DELETE',
    path: '/ad_accounts/{ad_account_id}/promotions/{promotion_id}',
    tags: ['promotions'],
    summary: 'Delete promotion by id',
    description: 'Delete a promotion within Pinterest.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      promotion_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(PromotionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdPublisherBlocklists = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/publisher_blocklists',
    tags: ['publisher_blocklists'],
    summary: 'Get ad account publisher blocklist',
    description:
      'Get the publisher blocklist for an ad account included in the offsite placement advertiser allowlist.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(PublisherBlocklistFieldsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdPublisherBlocklists = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/publisher_blocklists',
    tags: ['publisher_blocklists'],
    summary: 'Update ad account publisher blocklist',
    description:
      'Replace the publisher blocklist for an ad account included in the offsite placement advertiser allowlist.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'excluded_app_bundles?': type('string[]')
        .and(type('unknown[] <= 1000'))
        .describe(
          'Mobile app bundle IDs excluded from offsite ad delivery. Omit this field to leave the blocklist unchanged, or send an empty array to clear it.',
        ),
    }),
  )
  .output(PublisherBlocklistFieldsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdReports = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/reports',
    tags: ['ad_accounts'],
    summary: 'Get the account analytics report created by the async call',
    description:
      "  This returns a URL to an analytics report given a token returned from the post request report creation call.\n  You can use the URL to download the report. The link is valid for five minutes and the report is valid for one hour.\n  - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      token: type('string'),
    }),
  )
  .output(AdsAnalyticsGetAsyncResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdReports = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/reports',
    tags: ['ad_accounts'],
    summary: 'Create async request for an account analytics report',
    description:
      "  This returns a token that you can use to download the report when it is ready.\n  Note that this endpoint requires the parameters to be passed as JSON-formatted in the request body. This endpoint does not support URL query parameters.\n  - The token's user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n  - If granularity is not HOUR, you can pull data from up to 914 days before the current date in UTC time, with a maximum time range of 186 days.\n  - If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.\n  - If level is PRODUCT_ITEM, you can pull data from up to 92 days before the current date in UTC time, with a maximum time range of 31 days.\n  - If level is PRODUCT_ITEM, ad_ids and ad_statuses parameters are not allowed. Any columns related to pin promotion and ad is not allowed either.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'ad_group_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
        .and(type('1 <= unknown[] <= 500'))
        .describe('List of ad group ids'),
      'ad_group_statuses?': type(type(AdGroupSummaryStatusSchema).array())
        .and(type('1 <= unknown[] <= 6'))
        .describe('List of values for filtering'),
      'ad_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
        .and(type('1 <= unknown[] <= 500'))
        .describe(
          'List of ad ids. This parameter is not supported for Product Item level reports.',
        ),
      'ad_statuses?': type(type(PinPromotionSummaryStatusSchema).array())
        .and(type('1 <= unknown[] <= 6'))
        .describe(
          'List of values for filtering. This parameter is not supported for Product Item level reports.',
        ),
      'attribution_types?': type(ConversionReportAttributionTypeSchema)
        .array()
        .describe('List of attribution types for the conversion report.'),
      'campaign_brand_label?': type('string').describe('Campaign brand label for filtering.'),
      'campaign_custom_label?': type('string').describe('Campaign custom label for filtering.'),
      'campaign_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
        .and(type('1 <= unknown[] <= 500'))
        .describe('List of campaign ids'),
      'campaign_objective_types?': type(type(CampaignObjectiveTypeSchema).array())
        .and(type('1 <= unknown[] <= 7'))
        .describe(
          'List of values for filtering. ["WEB_SESSIONS"] and ["VIDEO_VIEW"] are DEPRECATED.',
        ),
      'campaign_statuses?': type(type(CampaignSummaryStatusSchema).array())
        .and(type('1 <= unknown[] <= 6'))
        .describe('List of status values for filtering'),
      'click_window_days?': ConversionAttributionWindowDaysSchema.describe(
        'Number of days to use as the conversion attribution window for a pin click action.',
      ),
      columns: type(ReportingColumnAsyncSchema)
        .array()
        .describe(
          'Metric and entity columns. Pin promotion and ad related columns are not supported for Product Item level reports.',
        ),
      'combine_targeting_types?': type('boolean').describe(
        'Determines if the targeting types included in the request should be consolidated into a single breakdown.',
      ),
      'conversion_report_time?': ConversionReportTimeTypeSchema.describe(
        'Date dimension for conversion metrics.',
      ),
      'custom_conversion_event_metrics?': type(CustomConversionEventMetricsSchema)
        .array()
        .describe(
          'List of advertiser-defined custom conversion event metrics to include in the report',
        ),
      end_date: type('string')
        .and(/^\d{4}-\d{2}-\d{2}$/)
        .describe('Metric report end date (UTC). Format: YYYY-MM-DD'),
      'end_hour?': type('number.integer >= 0 & number.integer <= 23').describe(
        'Which hour of the end date to stop the report (inclusive). Only allowed for hourly reports.',
      ),
      'engagement_window_days?': ConversionAttributionWindowDaysSchema.describe(
        'Number of days to use as the conversion attribution window for an engagement action.',
      ),
      granularity: GranularitySchema.describe(
        '  TOTAL - metrics are aggregated over the specified date range.\n  DAY - metrics are broken down daily.\n  HOUR - metrics are broken down hourly.\n  WEEKLY - metrics are broken down weekly.\n  MONTHLY - metrics are broken down monthly.',
      ),
      level: MetricsReportingLevelSchema.describe('Level of the report'),
      'metrics_filters?': type(type(AdsAnalyticsMetricsFilterSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('List of metrics filters'),
      'primary_sort?': PrimarySortSchema,
      'product_group_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
        .and(type('1 <= unknown[] <= 500'))
        .describe('List of product group ids'),
      'product_group_statuses?': type(type(ProductGroupSummaryStatusSchema).array())
        .and(type('1 <= unknown[] <= 6'))
        .describe('List of values for filtering'),
      'product_item_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
        .and(type('1 <= unknown[] <= 500'))
        .describe('List of product item ids'),
      'report_format?': DataOutputFormatSchema,
      'reporting_timezone?': ReportingTimeZoneSchema.describe(
        'Specify the timezone to be applied for the reporting. Defaults to PINTEREST_TIME_ZONE (UTC). AD_ACCOUNT_TIME_ZONE requires the ad account to have a time_zone configured; otherwise the request fails with a 400.',
      ),
      start_date: type('string')
        .and(/^\d{4}-\d{2}-\d{2}$/)
        .describe('Metric report start date (UTC). Format: YYYY-MM-DD'),
      'start_hour?': type('number.integer >= 0 & number.integer <= 23').describe(
        'Which hour of the start date to begin the report. Only allowed for hourly reports.',
      ),
      'targeting_types?': type(type(AdAdsAnalyticsAsyncTargetingTypesSchema).array())
        .and(type('1 <= unknown[] <= 5'))
        .describe(
          'List of targeting types. Requires `level` to be a value ending in `_TARGETING`.',
        ),
      'view_window_days?': ConversionAttributionWindowDaysSchema.describe(
        'Number of days to use as the conversion attribution window for a view action.',
      ),
    }),
  )
  .output(AdsAnalyticsCreateAsyncResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdReportsBrandCategorySku = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/reports/brand_category_sku',
    tags: ['ad_accounts'],
    summary: 'Get advertiser brand, category, SKU report',
    description:
      '  [Restricted](/docs/getting-started/using-beta-and-restricted-features/)\n  Get a brand, category, SKU report for an ad account. This call returns the URL for the report that matches the token returned in the request to the Create brand, category, SKU report endpoint.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      token: type('string'),
    }),
  )
  .output(ConversionProductReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdReportsBrandCategorySku = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/reports/brand_category_sku',
    tags: ['ad_accounts'],
    summary: 'Create a request for a brand, category, SKU report',
    description:
      '  [Restricted](/docs/getting-started/using-beta-and-restricted-features/)\n  This creates an asynchronous brand, category, SKU report based on the given request. This request returns a token that you can use to download the report when it is ready.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'ad_group_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
        .and(type('1 <= unknown[] <= 500'))
        .describe(
          '  List of ad group ids.\n  Only support ad_group_ids field when level of the report is AD_GROUP.',
        ),
      'campaign_ids?': type(type(PinterestLibIntegerFormatTypeSchema).array())
        .and(type('1 <= unknown[] <= 500'))
        .describe(
          '  List of campaign ids.\n  Only support campaign_ids field when level of the report is CAMPAIGN.',
        ),
      'campaign_objective_types?': type(type(ConversionObjectiveTypeSchema).array())
        .and(type('1 <= unknown[] <= 7'))
        .describe(
          "List of values for filtering. Default is ['CONSIDERATION','AWARENESS','WEB_CONVERSION','VIDEO_COMPLETION'].",
        ),
      'click_window_days?': ConversionAttributionWindowDaysSchema.describe(
        'Number of days to use as the conversion attribution window for a pin click action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `30` days.',
      ),
      columns: type(ConversionProductReportingColumnSchema)
        .array()
        .describe('Metric and entity columns'),
      'conversion_product_attribution_type?': ConversionProductAttributionTypeSchema.describe(
        '  Required attribution type of the B/C/S report.\n  When the attribution type is BRAND_ATTRIBUTION, start_date for the report must be after 2025-04-01.',
      ),
      'conversion_product_breakdown?': ConversionProductReportBreakdownTypeSchema.describe(
        'Report breakdown type. This is used to specify the breakdown of the report by brand, category, or SKU.',
      ),
      'conversion_report_time?': ConversionReportTimeTypeSchema.describe(
        'The date by which the conversion metrics returned from this endpoint will be reported. There are two dates associated with a conversion event: the date that the user interacted with the ad, and the date that the user completed a conversion event.',
      ),
      end_date: type('string')
        .and(/^\d{4}-\d{2}-\d{2}$/)
        .describe(
          '  Metric report end date (UTC). Format: YYYY-MM-DD.\n  A max of 1 year is allowed between the start and end date for reports.',
        ),
      granularity: ConversionProductReportGranularitySchema.describe(
        'Report granularity for time-based metric aggregation',
      ),
      level: ConversionProductReportLevelSchema.describe('Level of the report'),
      'product_sku_ids?': type(type(PinterestLibAlphaNumericFormatTypeSchema).array())
        .and(type('2 <= unknown[] <= 30000'))
        .describe(
          '  List of SKU ids.\n  Only support product_sku_ids field when report breakdown type is PRODUCT_SKU_GROUP.',
        ),
      report_name: type('string').describe('Name of the conversion product report'),
      start_date: type('string')
        .and(/^\d{4}-\d{2}-\d{2}$/)
        .describe(
          '  Metric report start date (UTC). Format: YYYY-MM-DD.\n  Start date must be after 2024-03-16. 7 day minimum time window for report is required.',
        ),
      'view_window_days?': ConversionAttributionWindowDaysSchema.describe(
        'Number of days to use as the conversion attribution window for a view action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `1` day.',
      ),
    }),
  )
  .output(ConversionProductReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdAccountsAdAccountIdSandbox = os
  .route({
    method: 'DELETE',
    path: '/ad_accounts/{ad_account_id}/sandbox',
    tags: ['ad_accounts'],
    summary: 'Delete ads data for ad account in API Sandbox',
    description:
      'Delete an ad account and all the ads data associated with that account.\nA string message is returned indicating the status of the delete operation.\n\nNote: This endpoint is only allowed in the Pinterest API Sandbox (https://api-sandbox.pinterest.com/v5).\nGo to /docs/developer-tools/sandbox/ for more information.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdSchedules = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/schedules',
    tags: ['schedules'],
    summary: 'Get Schedules',
    description: 'Get schedules for a specific advertiser',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
      'schedule_statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ScheduleStatusSchema).array(),
      ),
      'schedule_type?': ScheduleTypeSchema,
      entity_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(EntityIdSchema).array()).and(type('unknown[] >= 1')),
      ),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(ScheduleSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdSchedules = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/schedules',
    tags: ['schedules'],
    summary: 'Create schedules',
    description: 'Batch create schedules',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(
    type(
      type({
        data: type(ScheduleSchema)
          .or(
            type({
              id: type('string')
                .and(/^\d+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'),
                ),
              schedule_id: type('string').and(/^\d+$/).describe('Schedule ID.'),
              exceptions: PinterestLibErrorSchema,
            }),
          )
          .describe('Created/updated resource on success or error details on failure'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdSchedules = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/schedules',
    tags: ['schedules'],
    summary: 'Update schedules',
    description: 'Update one or more schedules',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(
    type(
      type({
        data: type(ScheduleSchema)
          .or(
            type({
              id: type('string')
                .and(/^\d+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'),
                ),
              schedule_id: type('string').and(/^\d+$/).describe('Schedule ID.'),
              exceptions: PinterestLibErrorSchema,
            }),
          )
          .describe('Created/updated resource on success or error details on failure'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdSsioAccounts = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ssio/accounts',
    tags: ['billing'],
    summary: 'Get Salesforce account details including bill-to information.',
    description:
      "  Get Salesforce account details including bill-to information to be used in insertion orders process for `ad_account_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(SSIOAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdSsioInsertionOrders = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/ssio/insertion_orders',
    tags: ['billing'],
    summary: 'Create insertion order through SSIO.',
    description:
      "  Create insertion order through SSIO for `ad_account_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      accepted_terms_id: type('string').describe('The SFDC id for the terms'),
      'accepted_terms_time?': type('number.integer').describe(
        'The UTC timestamp (to the nearest sec) of when terms were accepted',
      ),
      'agency_link?': type('string').describe('URL link for agency'),
      billing_contact_email: type('string').describe('The billing contact email'),
      billing_contact_firstname: type('string').describe('The billing contact first name'),
      billing_contact_lastname: type('string').describe('The billing contact last name'),
      billto_billing_address_id: type('string').describe('The bill-to billing address id'),
      billto_business_address_id: type('string').describe('The bill-to business address id'),
      billto_company_id: type('string').describe('The bill-to company id'),
      'budget_amount?': type('number').describe('If Budget order line, the budget amount.'),
      currency_info: CurrencySchema,
      'end_date?': type('string')
        .and(/^\d{4}-\d{2}-\d{2}$/)
        .describe('End date of time period. Format: YYYY-MM-DD'),
      'estimated_monthly_spend?': type('number').describe(
        'If Ongoing (perpetual) order line, the estimated monthly spend',
      ),
      media_contact_email: type('string').describe('The media contact email'),
      media_contact_firstname: type('string').describe('The media contact first name'),
      media_contact_lastname: type('string').describe('The media contact last name'),
      order_line_type: SSIOOrderLineTypeSchema.describe('Type can be Budget or Perpetual'),
      order_name: type('string').describe('The order name'),
      pmp_id: type('string').describe('The pmp id'),
      po_number: type('string').describe('The po number'),
      start_date: type('string')
        .and(/^\d{4}-\d{2}-\d{2}$/)
        .describe('Starting date of time period. Format: YYYY-MM-DD'),
      'user_email?': type('string').describe('The email of user submitting the insertion order'),
    }),
  )
  .output(SSIOInsertionOrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdSsioInsertionOrders = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/ssio/insertion_orders',
    tags: ['billing'],
    summary: 'Edit insertion order through SSIO.',
    description:
      "  Edit insertion order through SSIO for `ad_account_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'ads_manager_order_line_id?': type('string').describe('Ads manager OrderLineId'),
      'agency_link?': type('string').describe('URL link for agency'),
      'billing_contact_email?': type('string').describe('The billing contact email'),
      'billing_contact_firstname?': type('string').describe('The billing contact first name'),
      'billing_contact_lastname?': type('string').describe('The billing contact last name'),
      'budget_amount?': type('number').describe('If Budget order line, the budget amount.'),
      'end_date?': type('string')
        .and(/^\d{4}-\d{2}-\d{2}$/)
        .describe('End date of time period. Format: YYYY-MM-DD'),
      'media_contact_email?': type('string').describe('The media contact email'),
      'media_contact_firstname?': type('string').describe('The media contact first name'),
      'media_contact_lastname?': type('string').describe('The media contact last name'),
      'oracle_line_id?': type('string').describe('LineId in the Oracle DB'),
      'po_number?': type('string').describe('The po number'),
      'salesforce_order_id?': type('string').describe('OrderId in SFDC'),
      'salesforce_order_line_id?': type('string').describe('OrderLineId in SFDC'),
      'start_date?': type('string')
        .and(/^\d{4}-\d{2}-\d{2}$/)
        .describe('Starting date of time period. Format: YYYY-MM-DD'),
      'user_email?': type('string').describe('The email of user submitting the insertion order'),
    }),
  )
  .output(SSIOInsertionOrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdSsioInsertionOrdersStatus = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ssio/insertion_orders/status',
    tags: ['billing'],
    summary: 'Get insertion order status by ad account id.',
    description:
      "  Get insertion order status for `ad_account_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(
    type({ 'bookmark?': 'string | null', items: type(SSIOInsertionOrderStatusSchema).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatus = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ssio/insertion_orders/{pin_order_id}/status',
    tags: ['billing'],
    summary: 'Get insertion order status by pin order id.',
    description:
      "  Get insertion order status for `pin_order_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      pin_order_id: type('string'),
    }),
  )
  .output(SSIOInsertionOrderStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdSsioOrderLines = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/ssio/order_lines',
    tags: ['billing'],
    summary: 'Get Salesforce order lines by ad account id.',
    description:
      "  Get Salesforce order lines for account id `ad_account_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'pin_order_id?': type('string'),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(SSIOOrderLineSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdTargetingAnalytics = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/targeting_analytics',
    tags: ['ad_accounts'],
    summary: 'Get targeting analytics for an ad account',
    description:
      'Get targeting analytics for an ad account.\nFor the requested account and metrics, the response will include the requested metric information\n(e.g. SPEND_IN_DOLLAR) for the requested target type (e.g. "age_bucket") for applicable values (e.g. "45-49"). <p/>\n\n* The token\'s user_account must either be the Owner of the specified ad account, or have one of the necessary roles granted to them via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Analyst, Campaign Manager.\n* If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days.\n* If granularity is HOUR, you can pull data from up to 8 days before the current date in UTC time, with a maximum time range of 3 days.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      targeting_types: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AdsAnalyticsAccountTargetingTypeSchema).array()).and(
            type('1 <= unknown[] <= 15'),
          ),
        ),
      ),
      columns: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportingColumnSyncSchema).array(),
        ),
      ),
      granularity: GranularitySchema,
      'click_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'engagement_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'view_window_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1 | 7 | 14 | 30 | 60'),
      'conversion_report_time?': type("'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'"),
      'attribution_types?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ConversionReportAttributionTypeSchema).array()).and(type('unknown[] <= 2')),
        ),
      ),
      'reporting_timezone?': ReportingTimeZoneSchema,
    }),
  )
  .output(MetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdTargetingTemplates = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/targeting_templates',
    tags: ['targeting_template'],
    summary: 'List targeting templates',
    description: 'Get a list of the targeting templates in the specified `ad_account_id`',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
      'include_sizing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_query?': type('string'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(TargetingTemplateSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdTargetingTemplates = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/targeting_templates',
    tags: ['targeting_template'],
    summary: 'Create targeting templates',
    description:
      'Targeting templates allow advertisers to save a set of targeting details including audience lists, keywords & interest, demographics, and placements to use more than once during the campaign creation process.\n\nTemplates can be used to build out basic targeting criteria that you plan to use across campaigns and to reuse performance targeting from prior campaigns for new campaigns.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'auto_targeting_enabled?': type('boolean').describe(
        'Enable auto-targeting for ad group. Also known as ["expanded targeting"](https://help.pinterest.com/en/business/article/expanded-targeting).',
      ),
      'keywords?': type(TargetingTemplateKeywordSchema).array(),
      name: type('string').describe('targeting template name'),
      'placement_group?': PlacementGroupTypeSchema,
      targeting_attributes: TargetingSpecOptimalSchema.describe('targeting profile attributes'),
      'tracking_urls?': TrackingUrlsSchema,
    }),
  )
  .output(TargetingTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdAccountsAdAccountIdTargetingTemplates = os
  .route({
    method: 'PATCH',
    path: '/ad_accounts/{ad_account_id}/targeting_templates',
    tags: ['targeting_template'],
    summary: 'Update targeting templates',
    description: 'Update the targeting template given advertiser ID and targeting template ID',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      id: type('string').and(/^\d+$/).describe('Targeting template ID'),
      operation_type: AudienceUpdateOperationTypeSchema,
      'targeting_attributes?': TargetingSpecOptimalSchema.describe('targeting profile attributes'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdTemplates = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/templates',
    tags: ['ad_accounts'],
    summary: 'List templates',
    description: 'Gets all Templates associated with an ad account ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'order?': PinterestLibPaginationOrderSchema,
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(AccountTemplateSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdAccountsAdAccountIdTemplatesTemplateIdReports = os
  .route({
    method: 'POST',
    path: '/ad_accounts/{ad_account_id}/templates/{template_id}/reports',
    tags: ['ad_accounts'],
    summary: 'Create async request for an analytics report using a template',
    description:
      '  This takes a template ID and an optional custom timeframe and\n  constructs an asynchronous report based on the template. It returns\n  a token that you can use to download the report when it is ready.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      template_id: type('string').narrow(
        (data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'),
      ),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'granularity?': GranularitySchema,
    }),
  )
  .output(TemplateBasedReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdAccountsAdAccountIdTermsOfService = os
  .route({
    method: 'GET',
    path: '/ad_accounts/{ad_account_id}/terms_of_service',
    tags: ['terms_of_service'],
    summary: 'Get terms of service',
    description:
      'Get the text of the terms of service and see whether the advertiser has accepted the terms of service.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      ad_account_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'include_html?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tos_type?': type('string'),
    }),
  )
  .output(TermsOfServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
