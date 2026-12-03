import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      include_shared_accounts: z.stringbool().default(true).exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AdAccountSchema) }),
  )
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      entity_id: z.string(),
      entity_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      start_time: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      end_time: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      user_id_filter: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      field_filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      advertiser_id: z.string().exactOptional(),
      order: OrderSchema.exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(EntityHistorySchema),
    }),
  )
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AbTestSchema) }),
  )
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
  .output(
    z.object({
      items: z.array(
        z.object({
          data: AbTestSchema.exactOptional(),
          exceptions: z.array(PinterestLibBatchItemExceptionSchema).exactOptional(),
        }),
      ),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
  .output(
    z.object({
      items: z.array(
        z.object({
          data: AbTestSchema.exactOptional(),
          exceptions: z.array(PinterestLibBatchItemExceptionSchema).exactOptional(),
        }),
      ),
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
    z.object({
      ab_test_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      campaign_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CampaignIdTypeSchema).min(1).max(250),
        )
        .exactOptional(),
      ad_group_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
        )
        .exactOptional(),
      entity_statuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EntityStatusSchema),
        )
        .default(['ACTIVE', 'PAUSED'])
        .exactOptional(),
      translate_interests_to_names: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AdGroupSchema) }),
  )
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
  .output(
    z.object({
      items: z.array(
        z.object({
          data: AdGroupBatchResponseDataSchema.exactOptional(),
          exceptions: z.array(PinterestLibBatchItemExceptionSchema).exactOptional(),
        }),
      ),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
  .output(
    z.object({
      items: z.array(
        z.object({
          data: AdGroupBatchResponseDataSchema.exactOptional(),
          exceptions: z.array(PinterestLibBatchItemExceptionSchema).exactOptional(),
        }),
      ),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      ad_group_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AdGroupIdTypeSchema).min(1).max(250),
      ),
      columns: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
      ),
      granularity: GranularitySchema,
      click_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      engagement_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      view_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(1)
        .exactOptional(),
      conversion_report_time: z
        .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
        .default('TIME_OF_AD_ACTION')
        .exactOptional(),
      aggregate_report_rows: z.stringbool().default(false).exactOptional(),
      reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
    }),
  )
  .output(z.array(AdGroupsAnalyticsMetricsSchema))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      auto_targeting_enabled: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Enable auto-targeting for ad group. Default value is True. Also known as [Pinterest Performance+ targeting](https://help.pinterest.com/en/business/article/performance-plus-targeting).',
        })
        .exactOptional(),
      creative_types: z
        .array(AdGroupAudienceSizingCreativeTypesSchema)
        .nullable()
        .meta({
          description:
            'Pin creative types filter. **Note:** SHOP_THE_PIN has been deprecated. Please use COLLECTION instead.',
        })
        .exactOptional(),
      intended_promotion_type: IntendedPromotionTypeSchema.meta({
        description:
          'The creative source for ads. Required when objective_type is SALES or CONSIDERATION.',
      }).exactOptional(),
      keywords: z
        .array(AdGroupAudienceSizingKeywordSchema)
        .nullable()
        .meta({
          description:
            'Array of keyword objects. If the keywords field is missing, all keywords will be targeted.',
        })
        .exactOptional(),
      objective_type: DeliveryEstimateObjectiveTypeSchema.meta({
        description: 'Campaign objective type. Affects how audience size is calculated.',
      }).exactOptional(),
      placement_group: AdgroupPlacementGroupTypeSchema.default('ALL')
        .meta({ description: '[Placement group](/docs/redoc/#section/Placement-group).' })
        .exactOptional(),
      product_group_ids: z
        .array(AdGroupAudienceSizingProductGroupIdSchema)
        .nullable()
        .meta({
          description:
            'Targeted product group IDs. **Note:** This can only be combined with shopping/catalog sales campaigns. For more information, [click here](https://help.pinterest.com/en/business/article/shopping-ads#section-14571). SHOPPING_RETARGETING must be included in targeting_spec object or this field will be ignored.',
        })
        .exactOptional(),
      targeting_spec: PlanningTargetingSpecSchema.exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AdGroupIdTypeSchema).min(1).max(250),
      ),
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      targeting_types: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdsAnalyticsAdGroupTargetingTypeSchema).min(1).max(14),
        ),
      ),
      columns: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
      ),
      granularity: GranularitySchema,
      click_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      engagement_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      view_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(1)
        .exactOptional(),
      conversion_report_time: z
        .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
        .default('TIME_OF_AD_ACTION')
        .exactOptional(),
      attribution_types: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConversionReportAttributionTypeSchema).max(2),
          ),
        )
        .exactOptional(),
      reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
      sort_columns: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(2),
        )
        .exactOptional(),
      sort_ascending: z.stringbool().exactOptional(),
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
    z.object({
      ad_group_id: z.string().regex(/^\d+$/).max(18),
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_id: z.string().regex(/^\d+$/).max(18),
      request_id: z
        .string()
        .meta({ description: 'The request_id returned from the GET uploads endpoint.' }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_id: z.string().regex(/^\d+$/).max(18),
      excluded_app_bundles: z
        .array(z.string())
        .max(1000)
        .meta({
          description:
            'Mobile app bundle IDs excluded from offsite ad delivery. Omit this field to leave the blocklist unchanged, or send an empty array to clear it.',
          examples: [['com.example.app', 'com.news.app']],
        })
        .exactOptional(),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      campaign_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CampaignIdTypeSchema).min(1).max(250),
        )
        .exactOptional(),
      ad_group_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
        )
        .exactOptional(),
      ad_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
        )
        .exactOptional(),
      entity_statuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EntityStatusSchema),
        )
        .default(['ACTIVE', 'PAUSED'])
        .exactOptional(),
    }),
  )
  .output(z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AdSchema) }))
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      pin_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(100),
        )
        .exactOptional(),
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      ad_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
        )
        .exactOptional(),
      columns: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
      ),
      granularity: GranularitySchema,
      click_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      engagement_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      view_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(1)
        .exactOptional(),
      conversion_report_time: z
        .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
        .default('TIME_OF_AD_ACTION')
        .exactOptional(),
      campaign_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CampaignIdTypeSchema).min(1).max(250),
        )
        .exactOptional(),
      reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
    }),
  )
  .output(z.array(AdsAnalyticsSchema))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
      ),
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      targeting_types: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdsAnalyticsAdTargetingTypeSchema).min(1).max(14),
        ),
      ),
      columns: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
      ),
      granularity: GranularitySchema,
      click_window_days: ConversionAttributionWindowDaysSchema.default(30).exactOptional(),
      engagement_window_days: ConversionAttributionWindowDaysSchema.default(30).exactOptional(),
      view_window_days: ConversionAttributionWindowDaysSchema.default(1).exactOptional(),
      conversion_report_time:
        ConversionReportTimeTypeSchema.default('TIME_OF_AD_ACTION').exactOptional(),
      attribution_types: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConversionReportAttributionTypeSchema).max(2),
          ),
        )
        .exactOptional(),
      reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
      sort_columns: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(2),
        )
        .exactOptional(),
      sort_ascending: z.stringbool().exactOptional(),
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
    z.object({
      ad_id: z.string().regex(/^\d+$/).max(18),
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(AdsCreditDiscountsResponseSchema),
    }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      offerCodeHash: z
        .string()
        .regex(/^[a-z0-9]*$/)
        .meta({
          description: 'Takes in a SHA256 hash of the offerCode.',
          examples: ['138e9e0ff7e38cf511b880975eb574c09aa9d5e1657590ab0431040da68caa67'],
        }),
      validateOnly: z
        .boolean()
        .meta({
          description:
            'If true, only validate if we can redeem offer code. Otherwise it will actually apply the offer code to the account',
          examples: [true],
        }),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
  .output(z.object({ items: z.array(AdvertiserDefinedEventSchema) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      items: z
        .array(AdvertiserDefinedEventInputSchema)
        .min(1)
        .meta({ description: 'List of advertiser defined events to create or update' }),
    }),
  )
  .output(z.object({ items: z.array(AdvertiserDefinedEventProcessingRecordSchema) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      event_names: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
    }),
  )
  .output(z.object({ items: z.array(AdvertiserDefinedEventProcessingRecordSchema) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      items: z
        .array(AdvertiserDefinedEventInputSchema)
        .min(1)
        .meta({ description: 'List of advertiser defined events to create or update' }),
    }),
  )
  .output(z.object({ items: z.array(AdvertiserDefinedEventProcessingRecordSchema) }))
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      columns: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
      ),
      granularity: GranularitySchema,
      click_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      engagement_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      view_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(1)
        .exactOptional(),
      conversion_report_time: z
        .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
        .default('TIME_OF_AD_ACTION')
        .exactOptional(),
      reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
    }),
  )
  .output(z.array(AdAccountAnalyticsItemsSchema))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      ownership_type: AudienceOwnershipTypeSchema.default('OWNED').exactOptional(),
      exclude_nca: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(AdAccountsAudienceSchema),
    }),
  )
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      audience_type: AudienceTypeSchema.meta({
        description:
          '[Audience types](/docs/reference/glossary/#Audience Types): ACTALIKE, ENGAGEMENT, CUSTOMER_LIST and VISITOR',
      }).exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'Audience description.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Audience name.' }).exactOptional(),
      rule: AdAccountsAudienceRuleSchema.exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      audience_id: PinterestLibIntegerFormatTypeSchema.meta({
        description: 'Unique identifier of an audience',
        examples: ['2542621871096'],
      }),
      operation_type: OperationTypeSchema,
      recipient_account_ids: z
        .array(PinterestLibIntegerFormatTypeSchema)
        .meta({
          description:
            'Ad account IDs to share with or revoke from (request) / that received the audience (response).',
        }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      audience_id: PinterestLibIntegerFormatTypeSchema.meta({
        description: 'Unique identifier of an audience',
        examples: ['2542621871096'],
      }),
      operation_type: OperationTypeSchema,
      recipient_business_ids: z
        .array(PinterestLibIntegerFormatTypeSchema)
        .meta({
          description:
            'Business IDs to share with or revoke from (request) / that received the audience (response).',
        }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      audience_id: z.string().regex(/^\d+$/).max(18),
      account_type: AudienceAccountTypeSchema.default('AD_ACCOUNT'),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(SharedAudienceAccountSchema),
    }),
  )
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
    z.object({
      audience_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      audience_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      audience_type: AudienceTypeSchema.meta({
        description:
          '[Audience types](/docs/reference/glossary/#Audience Types): ACTALIKE, ENGAGEMENT, CUSTOMER_LIST and VISITOR',
      }).exactOptional(),
      category: z.string().meta({ description: 'Audience category.' }).exactOptional(),
      data_source: PinnerListDataSourceSchema.meta({
        description: 'Audience data source.',
      }).exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'Audience description.' })
        .exactOptional(),
      geography: z
        .array(CountrySchema)
        .meta({ description: 'Audience geography as ISO 3166-1 alpha-2 country codes.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Audience name.' }).exactOptional(),
      operation_type: AudienceUpdateOperationTypeSchema.meta({
        description:
          'Audience operation type (update or remove). Only valid in update request body.',
      }).exactOptional(),
      refresh_cadence: PinnerListRefreshCadenceSchema.meta({
        description: 'Audience refresh cadence.',
      }).exactOptional(),
      rule: AdAccountsAudienceRuleSchema.exactOptional(),
      vertical: PinnerListVerticalSchema.meta({
        description: 'Audience vertical.',
      }).exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bid_floor_specs: z
        .array(BidFloorSpecSchema)
        .meta({ description: 'List of bid floor specifications.' }),
      targeting_spec: TargetingSpecOptimalSchema.meta({
        description: 'Ad group targeting specification defining the ad group target audience.',
      }).exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      billing_invoice_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      sort: BillingInvoiceSortFieldSchema.exactOptional(),
      status: BillingInvoiceStatusSchema.exactOptional(),
      document_type: BillingInvoiceDocumentTypeSchema.exactOptional(),
      start_due_date: z.iso.date().exactOptional(),
      end_due_date: z.iso.date().exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(BillingInvoiceSchema),
    }),
  )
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      is_active: z.stringbool(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(BillingProfilesResponseSchema),
    }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      campaign_filter: BulkDownloadCampaignFilterSchema.exactOptional(),
      entity_ids: z
        .array(BulkDownloadEntityIdsItemsSchema)
        .meta({
          description:
            'All entities specified by these IDs as well as their children and grandchildren will be downloaded if the entity type is one of the types requested to be downloaded.',
        })
        .exactOptional(),
      entity_types: z
        .array(BulkEntityTypeSchema)
        .min(1)
        .max(6)
        .meta({
          description:
            'All entity types specified will be downloaded. Fewer types result in faster downloads.',
          examples: [['CAMPAIGN', 'AD_GROUP']],
        })
        .exactOptional(),
      output_format: BulkOutputFormatSchema.default('JSON').exactOptional(),
      updated_since: z
        .string()
        .regex(/^\d+$/)
        .meta({
          description:
            'Unix UTC timestamp to retrieve all entities that have changed since this time.',
          examples: ['1622848072'],
        })
        .exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      create: BulkUpsertRequestCreateSchema.exactOptional(),
      update: BulkUpsertRequestUpdateSchema.exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bulk_request_id: z.string(),
      include_details: z.stringbool().default(false).exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AdGroupIdTypeSchema).min(1).max(250),
      ),
    }),
  )
  .output(z.array(CampaignAdPreviewSchema))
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
  .output(
    z.array(
      z.object({
        data: z
          .xor([CampaignAdPreviewSchema, z.object({ exceptions: PinterestLibErrorSchema })])
          .meta({ description: 'Created/updated resource on success or error details on failure' }),
      }),
    ),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AdGroupIdTypeSchema).min(1).max(250),
      ),
    }),
  )
  .output(
    z.array(z.object({ status: z.xor([PinterestLibStatus204Schema, PinterestLibErrorSchema]) })),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      campaign_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CampaignIdTypeSchema).min(1).max(250),
        )
        .exactOptional(),
      entity_statuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EntityStatusSchema),
        )
        .default(['ACTIVE', 'PAUSED'])
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(CampaignSchema) }),
  )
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      campaign_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CampaignIdRequiredTypeSchema).min(1).max(250),
      ),
      columns: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
      ),
      granularity: GranularitySchema,
      click_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      engagement_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      view_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(1)
        .exactOptional(),
      conversion_report_time: z
        .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
        .default('TIME_OF_AD_ACTION')
        .exactOptional(),
      aggregate_report_rows: z.stringbool().default(false).exactOptional(),
      reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
    }),
  )
  .output(z.array(CampaignsAnalyticsMetricsSchema))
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      campaign_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CampaignIdRequiredTypeSchema).min(1).max(250),
      ),
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      targeting_types: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdsAnalyticsCampaignTargetingTypeSchema).min(1).max(14),
        ),
      ),
      columns: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
      ),
      granularity: GranularitySchema,
      click_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      engagement_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      view_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(1)
        .exactOptional(),
      conversion_report_time: z
        .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
        .default('TIME_OF_AD_ACTION')
        .exactOptional(),
      attribution_types: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConversionReportAttributionTypeSchema).max(2),
          ),
        )
        .exactOptional(),
      reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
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
    z.object({
      campaign_id: z.string().regex(/^\d+$/).max(18),
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(ConversionDeletionRequestSchema),
    }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      deletion_targets: ConversionDeletionRequestTargetsSchema.meta({
        description:
          'Object containing the targets of the conversion deletion request. Users can be identified with user_emails, epiks, or both within the same request.',
      }),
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
    z.object({
      request_id: z.string().regex(/^\d+$/).max(18),
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      request_id: z.string().regex(/^\d+$/).max(18),
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      lookback_period: LookbackPeriodOptionsSchema,
      source_platform: SourcePlatformOptionsSchema.exactOptional(),
      ingestion_source: IngestionSourceOptionsSchema.exactOptional(),
    }),
  )
  .output(z.array(EventQualityScoreSchema))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      catalog_id: z
        .string()
        .regex(/^\d+$/)
        .meta({
          description:
            'ID of the catalog. If provided, `filters` is required. At least one of `catalog_id` or `product_ids` must be provided.',
          examples: ['4836859046874'],
        })
        .exactOptional(),
      conversion_types: z
        .array(ConversionSegmentConversionTypeSchema)
        .meta({ description: 'Conversion segment types.', examples: [['SIGNUP', 'PAGE_VISIT']] }),
      filters: ConversionSegmentFiltersSchema.meta({
        description: 'Product filters that select catalog items for this conversion segment.',
        examples: [
          { operator: 'ALL', conditions: [{ field: 'BRAND', operator: 'IS', values: ['Nike'] }] },
        ],
      }).exactOptional(),
      name: z
        .string()
        .meta({ description: 'Conversion segment name.', examples: ['Holiday Campaign Signups'] }),
      product_ids: z
        .array(PinterestLibIntegerFormatTypeSchema)
        .min(1)
        .max(200)
        .meta({
          description:
            'List of product IDs. At least one of `product_ids` or `catalog_id` must be provided.',
          examples: [['3486', '1580842']],
        })
        .exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      catalog_id: z
        .string()
        .regex(/^\d+$/)
        .meta({
          description:
            'ID of the catalog. If provided, `filters` is required. At least one of `catalog_id` or `product_ids` must be provided.',
          examples: ['4836859046874'],
        })
        .exactOptional(),
      conversion_types: z
        .array(ConversionSegmentConversionTypeSchema)
        .meta({ description: 'Conversion segment types.', examples: [['SIGNUP', 'PAGE_VISIT']] })
        .exactOptional(),
      filters: ConversionSegmentFiltersUpdateSchema.meta({
        description: 'Product filters that select catalog items for this conversion segment.',
        examples: [
          { operator: 'ALL', conditions: [{ field: 'BRAND', operator: 'IS', values: ['Nike'] }] },
        ],
      }).exactOptional(),
      name: z
        .string()
        .meta({ description: 'Conversion segment name.', examples: ['Holiday Campaign Signups'] })
        .exactOptional(),
      product_ids: z
        .array(PinterestLibIntegerFormatTypeSchema)
        .min(1)
        .max(200)
        .meta({
          description:
            'List of product IDs. At least one of `product_ids` or `catalog_id` must be provided.',
          examples: [['3486', '1580842']],
        })
        .exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      filter_deleted: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.object({ items: z.array(ConversionTagSchema) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      aem_db_enabled: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether Automatic Enhanced Match birthdate is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        })
        .exactOptional(),
      aem_enabled: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether Automatic Enhanced Match email is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        })
        .exactOptional(),
      aem_external_id_enabled: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether Automatic Enhanced Match external ID is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        })
        .exactOptional(),
      aem_fnln_enabled: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether Automatic Enhanced Match name is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        })
        .exactOptional(),
      aem_ge_enabled: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether Automatic Enhanced Match gender is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        })
        .exactOptional(),
      aem_loc_enabled: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether Automatic Enhanced Match location is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        })
        .exactOptional(),
      aem_ph_enabled: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether Automatic Enhanced Match phone is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
        })
        .exactOptional(),
      aem_product_metadata_enabled: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether Automatic Enhanced Match product metadata is enabled. Product metadata may include details such as product ID, product category, order value, and order ID. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for the current list and more information.',
        })
        .exactOptional(),
      md_frequency: z
        .number()
        .nullable()
        .default(1)
        .meta({ description: 'Metadata ingestion frequency.', examples: [0.6] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Conversion tag name.', examples: ['download_picture'] }),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(ConversionEventResponseSchema),
    }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      conversion_tag_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      exclude_nca: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(CustomerListSchema),
    }),
  )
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      is_nca: z
        .boolean()
        .meta({
          description:
            'Whether the list was uploaded for new customer acquisition (expanded matching). Immutable after creation.',
        })
        .exactOptional(),
      list_type: UserListTypeSchema.default('EMAIL')
        .meta({ description: 'Type of customer list (e.g., EMAIL, IDFA, MAID).' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Customer list name.', examples: ['The Glengarry Glen Ross leads'] }),
      records: z
        .string()
        .meta({
          description:
            'Records list. Can be any combination of emails, MAIDs, or IDFAs. Emails must be lowercase and can be plain text or hashed using SHA1, SHA256, or MD5. MAIDs and IDFAs must be hashed with SHA1, SHA256, or MD5.\n\nProvide exactly one of `records` or `records_v2`.',
          examples: ['email1@pinterest.com,email2@pinterest.com,..<more records>'],
        })
        .exactOptional(),
      records_v2: z
        .array(CustomerListRecordRowSchema)
        .meta({
          description:
            '[**Restricted**](/docs/getting-started/using-beta-and-restricted-features/)\n \nMulti-field record format. Array of objects with optional `email`, `maid`, `ip_address`, `user_agent`, `external_id`, `hashed_pinner_id`, `hashed_phone_number`, and `liveramp_envelope` per row. \n\nProvide exactly one of `records` or `records_v2`. \n\nThis parameter is supported only if `is_nca` is set to `true`.',
        })
        .exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      customer_list_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      customer_list_id: z.string().regex(/^\d+$/).max(18),
      operation_type: UserListOperationTypeSchema.meta({
        description:
          'Customer list update operation type (add or remove). Only valid in update request body.',
      }),
      records: z
        .string()
        .meta({
          description:
            'Records list. Can be any combination of emails, MAIDs, or IDFAs. Emails must be lowercase and can be plain text or hashed using SHA1, SHA256, or MD5. MAIDs and IDFAs must be hashed with SHA1, SHA256, or MD5.\n\nProvide exactly one of `records` or `records_v2`.',
          examples: ['email1@pinterest.com,email2@pinterest.com,..<more records>'],
        })
        .exactOptional(),
      records_v2: z
        .array(CustomerListRecordRowSchema)
        .meta({
          description:
            '[**Restricted**](/docs/getting-started/using-beta-and-restricted-features/)\n \nMulti-field record format. Array of objects with optional `email`, `maid`, `ip_address`, `user_agent`, `external_id`, `hashed_pinner_id`, `hashed_phone_number`, and `liveramp_envelope` per row. \n\nProvide exactly one of `records` or `records_v2`. \n\nThis parameter is supported only if `is_nca` is set to `true`.',
        })
        .exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      customer_list_id: z.string().regex(/^\d+$/).max(18),
      operation: UserListOperationTypeSchema,
      total_parts: z
        .int()
        .min(1)
        .max(10)
        .meta({ description: 'Number of parts to upload the file in.', examples: [2] }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      customer_list_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      customer_list_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      include_sizing: z.stringbool().default(false).exactOptional(),
      search_query: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(CustomerSegmentSchema),
    }),
  )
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      audience_ids: z
        .array(z.string())
        .meta({ description: 'Audience IDs included in the customer segment.' }),
      name: z.string().meta({ description: 'Customer segment name.' }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      audience_ids: z
        .array(z.string())
        .meta({
          description:
            'Audience IDs to update the customer segment to. Only applicable for UPDATE operations.',
        })
        .exactOptional(),
      id: z.string().regex(/^\d+$/).meta({ description: 'Customer segment ID.' }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      test: z.stringbool().exactOptional(),
      data: z
        .array(ConversionEventsDataItemsSchema)
        .min(1)
        .max(1000)
        .meta({
          description: 'A list of events (one or more) encapsulated by a data object.',
          examples: [
            [
              {
                event_name: 'checkout',
                action_source: 'app_ios',
                event_time: 1769818893,
                event_id: 'eventId0001',
                event_source_url: 'https://www.my-clothing-shop.org/',
                opt_out: false,
                advertiser_tracking_enabled: true,
                partner_name: 'ss-partnername',
                user_data: {
                  em: [
                    '411e44ce1261728ffd2c0686e44e3fffe413c0e2c5adc498bc7da883d476b9c8',
                    '09831ea51bd1b7b32a836683a00a9ccaf3d05f59499f42d9883412ed79289969',
                  ],
                  hashed_maids: [
                    '0192518eb84137ccfe82c8b6322d29631dae7e28ed9d0f6dd5f245d73a58c5f1',
                    '837b850ac46d62b2272a71de73c27801ff011ac1e36c5432620c8755cf90db46',
                  ],
                  client_ip_address: '216.3.128.12',
                  client_user_agent:
                    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_13_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/67.0.3396.87 Safari/537.36',
                  ph: ['45df139772a81b6011bdc1c9cc3d1cb408fc0b10ec0c5cb9d4d4e107f0ddc49d'],
                  ge: ['0d248e82c62c9386878327d491c762a002152d42ab2c391a31c44d9f62675ddf'],
                  db: ['d4426a0086d10f12ad265539ae8d54221dc67786053d511407204b76e99d7739'],
                  ln: ['7e546b3aa43f989dd359672e6c3409d4f9d4e8f155ae1e9b90ee060985468c19'],
                  fn: ['ec1e6a072231703f1bc41429052fff8c00a7e0c6aaec2e7107241ca8f3ceb6b2'],
                  ct: ['4ac01a129bfd10385c9278c2cf2c46fac5ab57350841234f587c8522a2e4ce36'],
                  st: ['49a6d05b8e4b516656e464271d9dd38d0a7e0142f7f49546f4dabd2720cafc34'],
                  zp: ['fd5f56b40a79a385708428e7b32ab996a681080a166a2206e750eb4819186145'],
                  country: ['9b202ecbc6d45c6d8901d989a918878397a3eb9d00e8f48022fc051b19d21a1d'],
                  external_id: ['6a7a73766627eb611720883d5a11cc62b5bfee237b00a6658d78c50032ec4aee'],
                  click_id:
                    'dj0yJnU9b2JDcFFHekV4SHJNcmVrbFBkUEdqakh0akdUT1VjVVUmcD0yJm49cnNBQ3F2Q2dOVDBXWWhkWklrUGxBUSZ0PUFBQUFBR1BaY3Bv',
                  partner_id:
                    'BUJrTlRRzGJmWhRXFZdkioV6wKPBve7Lom__GU9J74hq2NIQj4O3nOZJrp3mcUr5MptkXsI14juMOIM9mNZnM4zEUFT2JLVaFhcOfuuWz3IWEDtBf6I0DPc',
                  customer_type: 'returning',
                },
                custom_data: {
                  currency: 'USD',
                  value: '66.95',
                  content_ids: ['product-id-001', 'product-id-002'],
                  content_name: 'pinterest-themed-clothing',
                  content_category: 'shirts',
                  content_brand: 'pinterest-brand',
                  contents: [
                    {
                      id: 'product-id-001',
                      item_price: '14.99',
                      quantity: 3,
                      item_name: 'pinterest-shirt-girl',
                      item_category: 'pinterest-clothing-shirts',
                      item_brand: 'pinterest',
                    },
                    {
                      id: 'product-id-002',
                      item_price: '10.99',
                      quantity: 2,
                      item_name: 'pinterest-shirt-men',
                      item_category: 'pinterest-clothing-shirts',
                      item_brand: 'pinterest',
                    },
                  ],
                  num_items: 5,
                  order_id: 'my_order_id',
                  search_string: 'sample string',
                  opt_out_type: 'LDP',
                  predicted_ltv: '2794.82',
                  custom_fields: '{"af_content": [{"id": "ID1", "price": "25"}]}',
                },
                app_id: '429047995',
                app_name: 'Pinterest',
                app_version: '7.9',
                device_brand: 'Apple',
                device_carrier: 'T-Mobile',
                device_model: 'iPhone X',
                device_type: 'iPhone',
                os_version: '12.1.4',
                wifi: false,
                language: 'en',
                device_info: {
                  brand: 'Apple, Samsung, Motorola',
                  type: 'iPhone, Android',
                  model: '16 Pro, Galaxy S25 Ultra',
                  form_factor: 'cellphone',
                  os_family: 'ios',
                  os_name: '10',
                  os_version: '18.3',
                  os_release_name: '18.3',
                  kernel_version: '6.15',
                  carrier: 'T-Mobile',
                  screen_width: 1320,
                  screen_height: 2868,
                  screen_density: 460,
                  cpu_cores: 8,
                  storage_size: 256,
                  storage_free_space: 184,
                  external_storage_size: 512,
                  external_storage_free_space: 126,
                  locale: 'en-us',
                  languages: ['en', 'de', 'lt'],
                  timezone: 'USA/New York',
                  timezone_abbr: 'PDT',
                  network_type: 'wifi',
                  battery_level: 78,
                },
                app_info: {
                  app_name: 'MyAwesomeApp',
                  app_package_name: 'com.company.myawesomeapp',
                  app_id: '429047995',
                  app_version: '7.9',
                  app_store: 'Google Play Store',
                  window_width: 1678,
                  window_height: 900,
                  install_time: 1739222269,
                  user_agent:
                    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
                },
              },
            ],
          ],
        }),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
  .output(z.object({ items: z.array(AudienceDefinitionSchema) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      campaign_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      ad_group_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      ad_group_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
        )
        .exactOptional(),
      match_types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MatchTypeSchema).min(1).max(5),
        )
        .exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(KeywordSchema) }),
  )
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      keywords: z.array(KeywordCreateItemSchema).meta({ description: 'Keywords' }),
      parent_id: z.string().meta({ description: 'Keyword data' }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      keywords: z.array(KeywordUpdateItemSchema).meta({ description: 'Keywords' }).exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      country_code: z.string(),
      keywords: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(2000),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      campaign_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CampaignIdTypeSchema).min(1).max(250),
        )
        .exactOptional(),
      label_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(QueryLabelIdsItemsSchema).min(1).max(250),
        )
        .exactOptional(),
      entity_statuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(QueryLabelEntityStatusesItemsSchema),
        )
        .default(['ACTIVE'])
        .exactOptional(),
      label_types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(QueryLabelTypesItemsSchema),
        )
        .default(['BRAND', 'CUSTOM'])
        .exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(LabelSchema) }),
  )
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
    z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), labels: LabelCreateArraySchema }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      labels: z
        .array(LabelUpdateItemSchema)
        .meta({ description: 'Labels that you are applying to the campaign.' }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      label_id: z.string(),
      entity_ids: z.array(z.string()).meta({ description: 'Entity IDs to apply label to.' }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      label_id: z.string(),
      entity_ids: z.array(z.string()).meta({ description: 'Entity IDs to apply label to.' }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(LeadFormSchema) }),
  )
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
  .output(
    z.object({
      items: z.array(
        z.object({
          data: LeadFormSchema.exactOptional(),
          exceptions: z.array(PinterestLibBatchItemExceptionSchema).exactOptional(),
        }),
      ),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
  .output(
    z.object({
      items: z.array(
        z.object({
          data: LeadFormSchema.exactOptional(),
          exceptions: z.array(PinterestLibBatchItemExceptionSchema).exactOptional(),
        }),
      ),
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
    z.object({
      lead_form_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      lead_form_id: z.string().regex(/^\d+$/),
      answers: z
        .array(z.string())
        .meta({
          description: 'Test lead answers. Should follow the creation order.',
          examples: [['John', 'Doe', 'abc@email.com', '987654321']],
        }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(LeadSubscriptionSchema),
    }),
  )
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      partner_access_token: z
        .string()
        .meta({
          description:
            'Partner access token. Only for clients that requires authentication. We recommend to avoid this param.',
        })
        .exactOptional(),
      partner_metadata: PartnerMetadataSchema.meta({
        description:
          'Partner metadata. Only for clients that requires special handling. We recommend to avoid this param.',
      }).exactOptional(),
      partner_refresh_token: z
        .string()
        .meta({
          description:
            'Partner refresh token. Only for clients that requires authentication. We recommend to avoid this param.',
        })
        .exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      subscription_id: z.string().regex(/^\d+$/),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      subscription_id: z.string().regex(/^\d+$/),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_id: z
        .string()
        .regex(/^\d+$/)
        .meta({ description: 'ID for the ad collecting leads.', examples: ['687201361754'] }),
      end_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .meta({
          description: 'Export leads collected on and before end date (UTC). Format: YYYY-MM-DD.',
          examples: ['2020-12-20'],
        }),
      start_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .meta({
          description: 'Export leads collected on and after start date (UTC). Format: YYYY-MM-DD.',
          examples: ['2020-12-20'],
        }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      leads_export_id: z.string().regex(/^\d+$/),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), token: z.string() }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      advertiser_ids: z
        .array(z.string())
        .meta({ description: 'Advertiser IDs for multi-advertiser report' })
        .exactOptional(),
      columns: z.array(MMMReportingColumnSchema).meta({ description: 'Metric and entity columns' }),
      countries: z
        .array(TargetingAdvertiserCountrySchema)
        .meta({ description: 'A List of countries for filtering' })
        .exactOptional(),
      custom_column_ids: z
        .array(z.string())
        .max(20)
        .meta({ description: 'List of custom column IDs' })
        .exactOptional(),
      end_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .meta({
          description: 'Metric report end date (UTC). Format: YYYY-MM-DD',
          examples: ['2020-12-20'],
        }),
      granularity: MMMReportGranularitySchema.meta({
        description:
          '  DAY - metrics are broken down daily.\n\n  WEEK - metrics are broken down weekly.',
      }),
      level: MMMReportLevelSchema.meta({ description: 'Level of the report' }),
      report_name: z
        .string()
        .meta({ description: 'Name of the Marketing Mix Modeling (MMM) report' }),
      start_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .meta({
          description: 'Metric report start date (UTC). Format: YYYY-MM-DD',
          examples: ['2020-12-20'],
        }),
      targeting_types: z
        .array(MMMReportingTargetingTypeSchema)
        .min(1)
        .max(7)
        .meta({ description: 'List of targeting types', examples: [['GENDER']] }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      action_timestamps: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .meta({
          description: 'Timestamp(s) when the ad action(s) happened. Unix timestamp in seconds.',
          examples: [[1451410040]],
        })
        .exactOptional(),
      ad_group_id: PinterestLibIntegerFormatTypeSchema.meta({
        description: 'The ID of the ad group that was attributed to the conversion event.',
        examples: ['2680060704746'],
      }),
      attribution_model: AttributionModelSchema.meta({
        description: 'The attribution model used to attribute the conversion event.',
        examples: ['multi_touch'],
      }).exactOptional(),
      attribution_scope: AttributionScopeSchema.meta({
        description: 'Ad event type.',
        examples: ['click'],
      }).exactOptional(),
      attribution_score: z
        .number()
        .positive()
        .max(1)
        .meta({
          description:
            'Credit given to the attributed ad actions. Allowed values are > 0 and <= 1.',
          examples: [0.5],
        })
        .exactOptional(),
      campaign_id: PinterestLibIntegerFormatTypeSchema.meta({
        description: 'The ID of the campaign that was attributed to the conversion event.',
        examples: ['626736533506'],
      }).exactOptional(),
      click_window: z
        .string()
        .meta({
          description:
            'Click window used for attribution (for example, `1d`, `7d`, `30d`, `lifetime`).',
        })
        .exactOptional(),
      currency: CurrencySchema.meta({
        description:
          'Currency code for the `value` field, required if `value` is present. Currency Codes should be in ISO 4217 standard.',
      }).exactOptional(),
      event_id: z
        .string()
        .max(256)
        .meta({
          description:
            'A unique id string that identifies this event. If you are already sending us events through Conversions API,\nthen this id should match the event_id sent through Conversions API.',
          examples: ['eventId0001'],
        }),
      event_name: MsotEventNameSchema.meta({
        description: 'Type of user event.',
        examples: ['add_to_cart'],
      }),
      event_timestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The time when the event occurred. Unix timestamp in seconds.',
          examples: [1451431341],
        }),
      total_event_touchpoints: z
        .int()
        .min(1)
        .meta({
          description: 'Total number of ad events including other non-Pinterest ad platforms.',
          examples: [2],
        })
        .exactOptional(),
      total_events: z
        .int()
        .min(1)
        .meta({
          description:
            'Deprecated: use `total_events_fractional` instead to avoid rounding errors.\nTotal number of conversion events that are reported in one API call.\n\nIf you are sending one API request for one attributed conversion event then this value should be 1.\nIf you are sending multiple attributed conversion events in one API request then this value should be\nthe total number of attributed conversion events in the request.',
          examples: [2],
          deprecated: true,
        })
        .exactOptional(),
      total_events_fractional: z
        .number()
        .positive()
        .meta({
          description:
            'Total number of conversion events that are reported in one API call. Use this field instead of\n`total_events` to send precise fractional values.\n\nIf you are sending one API request for one attributed conversion event with full credit, this value should be 1.0.\nFor partial attribution, send the exact fractional value (e.g., 0.5 for half credit).',
        })
        .exactOptional(),
      value: z
        .number()
        .meta({
          description:
            'Order value of the conversion event. Required if `event_name` is `add_to_cart` or `checkout`.',
          examples: [123.45],
        })
        .exactOptional(),
      view_window: z
        .string()
        .meta({ description: 'View window used for attribution (for example, `1d`, `7d`, `30d`).' })
        .exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(OrderLineSchema) }),
  )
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
    z.object({
      order_line_id: z.string().regex(/^\d+$/),
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      campaign_id: z.string().regex(/^\d+$/).max(18),
      pin_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(100),
      ),
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      columns: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
      ),
      granularity: GranularitySchema,
      click_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      engagement_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      view_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(1)
        .exactOptional(),
      conversion_report_time: z
        .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
        .default('TIME_OF_AD_ACTION')
        .exactOptional(),
    }),
  )
  .output(z.array(AdPinAnalyticsSchema))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      product_group_promotion_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
        )
        .exactOptional(),
      entity_statuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EntityStatusSchema),
        )
        .default(['ACTIVE', 'PAUSED'])
        .exactOptional(),
      ad_group_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(ProductGroupPromotionSchema),
    }),
  )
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_id: z
        .string()
        .regex(/^(AG)?\d+$/)
        .meta({
          description: 'ID of the ad group the product group promotion belongs to.',
          examples: ['2680059592705'],
        }),
      product_group_promotion: z.array(ProductGroupPromotionSchema).meta({
        description: 'List of product group promotions to create or update.',
        examples: [
          [
            {
              slideshow_collections_description: 'Description',
              creative_type: 'REGULAR',
              collections_hero_pin_id: '123123',
              catalog_product_group_name: 'catalogProductGroupName to create',
              collections_hero_destination_url: 'http://www.pinterest.com',
              tracking_url: 'https://www.pinterest.com',
              slideshow_collections_title: 'Title',
              status: 'ACTIVE',
              is_mdl: true,
            },
            {
              id: '2680059592705',
              catalog_product_group_id: '1234123',
              slideshow_collections_description: 'Description',
              creative_type: 'REGULAR',
              collections_hero_pin_id: '123123',
              catalog_product_group_name: 'catalogProductGroupName to update',
              collections_hero_destination_url: 'http://www.pinterest.com',
              tracking_url: 'https://www.pinterest.com',
              slideshow_collections_title: 'Title',
              status: 'ACTIVE',
            },
          ],
        ],
      }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_id: z
        .string()
        .regex(/^(AG)?\d+$/)
        .meta({
          description: 'ID of the ad group the product group promotion belongs to.',
          examples: ['2680059592705'],
        }),
      product_group_promotion: z.array(ProductGroupPromotionSchema).meta({
        description: 'List of product group promotions to create or update.',
        examples: [
          [
            {
              slideshow_collections_description: 'Description',
              creative_type: 'REGULAR',
              collections_hero_pin_id: '123123',
              catalog_product_group_name: 'catalogProductGroupName to create',
              collections_hero_destination_url: 'http://www.pinterest.com',
              tracking_url: 'https://www.pinterest.com',
              slideshow_collections_title: 'Title',
              status: 'ACTIVE',
              is_mdl: true,
            },
            {
              id: '2680059592705',
              catalog_product_group_id: '1234123',
              slideshow_collections_description: 'Description',
              creative_type: 'REGULAR',
              collections_hero_pin_id: '123123',
              catalog_product_group_name: 'catalogProductGroupName to update',
              collections_hero_destination_url: 'http://www.pinterest.com',
              tracking_url: 'https://www.pinterest.com',
              slideshow_collections_title: 'Title',
              status: 'ACTIVE',
            },
          ],
        ],
      }),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      product_group_promotion_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      product_group_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ProductGroupIdTypeSchema).min(1).max(250),
      ),
      columns: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
      ),
      granularity: GranularitySchema,
      click_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      engagement_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      view_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(1)
        .exactOptional(),
      conversion_report_time: z
        .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
        .default('TIME_OF_AD_ACTION')
        .exactOptional(),
      reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
    }),
  )
  .output(z.array(ProductGroupAnalyticsItemsSchema))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      promotion_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).min(1).max(50),
      ),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AdGroupSchema) }),
  )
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PromotionSchema) }),
  )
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    z.object({
      promotion_id: z.string().regex(/^\d+$/).max(18),
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    z.object({
      promotion_id: z.string().regex(/^\d+$/).max(18),
      ad_account_id: z.string().regex(/^\d+$/).max(18),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      excluded_app_bundles: z
        .array(z.string())
        .max(1000)
        .meta({
          description:
            'Mobile app bundle IDs excluded from offsite ad delivery. Omit this field to leave the blocklist unchanged, or send an empty array to clear it.',
          examples: [['com.example.app', 'com.news.app']],
        })
        .exactOptional(),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), token: z.string() }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_ids: z
        .array(PinterestLibIntegerFormatTypeSchema)
        .min(1)
        .max(500)
        .meta({ description: 'List of ad group ids' })
        .exactOptional(),
      ad_group_statuses: z
        .array(AdGroupSummaryStatusSchema)
        .min(1)
        .max(6)
        .meta({ description: 'List of values for filtering' })
        .exactOptional(),
      ad_ids: z
        .array(PinterestLibIntegerFormatTypeSchema)
        .min(1)
        .max(500)
        .meta({
          description:
            'List of ad ids. This parameter is not supported for Product Item level reports.',
        })
        .exactOptional(),
      ad_statuses: z
        .array(PinPromotionSummaryStatusSchema)
        .min(1)
        .max(6)
        .meta({
          description:
            'List of values for filtering. This parameter is not supported for Product Item level reports.',
        })
        .exactOptional(),
      attribution_types: z
        .array(ConversionReportAttributionTypeSchema)
        .meta({ description: 'List of attribution types for the conversion report.' })
        .exactOptional(),
      campaign_brand_label: z
        .string()
        .meta({ description: 'Campaign brand label for filtering.' })
        .exactOptional(),
      campaign_custom_label: z
        .string()
        .meta({ description: 'Campaign custom label for filtering.' })
        .exactOptional(),
      campaign_ids: z
        .array(PinterestLibIntegerFormatTypeSchema)
        .min(1)
        .max(500)
        .meta({ description: 'List of campaign ids' })
        .exactOptional(),
      campaign_objective_types: z
        .array(CampaignObjectiveTypeSchema)
        .min(1)
        .max(7)
        .meta({
          description:
            'List of values for filtering. ["WEB_SESSIONS"] and ["VIDEO_VIEW"] are DEPRECATED.',
        })
        .exactOptional(),
      campaign_statuses: z
        .array(CampaignSummaryStatusSchema)
        .min(1)
        .max(6)
        .meta({ description: 'List of status values for filtering' })
        .exactOptional(),
      click_window_days: ConversionAttributionWindowDaysSchema.default(30)
        .meta({
          description:
            'Number of days to use as the conversion attribution window for a pin click action.',
        })
        .exactOptional(),
      columns: z
        .array(ReportingColumnAsyncSchema)
        .meta({
          description:
            'Metric and entity columns. Pin promotion and ad related columns are not supported for Product Item level reports.',
        }),
      combine_targeting_types: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Determines if the targeting types included in the request should be consolidated into a single breakdown.',
        })
        .exactOptional(),
      conversion_report_time: ConversionReportTimeTypeSchema.default('TIME_OF_AD_ACTION')
        .meta({ description: 'Date dimension for conversion metrics.' })
        .exactOptional(),
      custom_conversion_event_metrics: z
        .array(CustomConversionEventMetricsSchema)
        .meta({
          description:
            'List of advertiser-defined custom conversion event metrics to include in the report',
        })
        .exactOptional(),
      end_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .meta({ description: 'Metric report end date (UTC). Format: YYYY-MM-DD' }),
      end_hour: z
        .int()
        .min(0)
        .max(23)
        .meta({
          description:
            'Which hour of the end date to stop the report (inclusive). Only allowed for hourly reports.',
        })
        .exactOptional(),
      engagement_window_days: ConversionAttributionWindowDaysSchema.default(30)
        .meta({
          description:
            'Number of days to use as the conversion attribution window for an engagement action.',
        })
        .exactOptional(),
      granularity: GranularitySchema.meta({
        description:
          '  TOTAL - metrics are aggregated over the specified date range.\n  DAY - metrics are broken down daily.\n  HOUR - metrics are broken down hourly.\n  WEEKLY - metrics are broken down weekly.\n  MONTHLY - metrics are broken down monthly.',
      }),
      level: MetricsReportingLevelSchema.meta({ description: 'Level of the report' }),
      metrics_filters: z
        .array(AdsAnalyticsMetricsFilterSchema)
        .min(1)
        .meta({ description: 'List of metrics filters' })
        .exactOptional(),
      primary_sort: PrimarySortSchema.default('BY_ID').exactOptional(),
      product_group_ids: z
        .array(PinterestLibIntegerFormatTypeSchema)
        .min(1)
        .max(500)
        .meta({ description: 'List of product group ids' })
        .exactOptional(),
      product_group_statuses: z
        .array(ProductGroupSummaryStatusSchema)
        .min(1)
        .max(6)
        .meta({ description: 'List of values for filtering' })
        .exactOptional(),
      product_item_ids: z
        .array(PinterestLibIntegerFormatTypeSchema)
        .min(1)
        .max(500)
        .meta({ description: 'List of product item ids' })
        .exactOptional(),
      report_format: DataOutputFormatSchema.default('JSON').exactOptional(),
      reporting_timezone: ReportingTimeZoneSchema.meta({
        description:
          'Specify the timezone to be applied for the reporting. Defaults to PINTEREST_TIME_ZONE (UTC). AD_ACCOUNT_TIME_ZONE requires the ad account to have a time_zone configured; otherwise the request fails with a 400.',
      }).exactOptional(),
      start_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .meta({ description: 'Metric report start date (UTC). Format: YYYY-MM-DD' }),
      start_hour: z
        .int()
        .min(0)
        .max(23)
        .meta({
          description:
            'Which hour of the start date to begin the report. Only allowed for hourly reports.',
        })
        .exactOptional(),
      targeting_types: z
        .array(AdAdsAnalyticsAsyncTargetingTypesSchema)
        .min(1)
        .max(5)
        .meta({
          description:
            'List of targeting types. Requires `level` to be a value ending in `_TARGETING`.',
        })
        .exactOptional(),
      view_window_days: ConversionAttributionWindowDaysSchema.default(1)
        .meta({
          description:
            'Number of days to use as the conversion attribution window for a view action.',
        })
        .exactOptional(),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), token: z.string() }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ad_group_ids: z
        .array(PinterestLibIntegerFormatTypeSchema)
        .min(1)
        .max(500)
        .meta({
          description:
            '  List of ad group ids.\n  Only support ad_group_ids field when level of the report is AD_GROUP.',
          examples: [['12345678']],
        })
        .exactOptional(),
      campaign_ids: z
        .array(PinterestLibIntegerFormatTypeSchema)
        .min(1)
        .max(500)
        .meta({
          description:
            '  List of campaign ids.\n  Only support campaign_ids field when level of the report is CAMPAIGN.',
          examples: [['12345678']],
        })
        .exactOptional(),
      campaign_objective_types: z
        .array(ConversionObjectiveTypeSchema)
        .min(1)
        .max(7)
        .meta({
          description:
            "List of values for filtering. Default is ['CONSIDERATION','AWARENESS','WEB_CONVERSION','VIDEO_COMPLETION'].",
        })
        .exactOptional(),
      click_window_days: ConversionAttributionWindowDaysSchema.default(30)
        .meta({
          description:
            'Number of days to use as the conversion attribution window for a pin click action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `30` days.',
        })
        .exactOptional(),
      columns: z
        .array(ConversionProductReportingColumnSchema)
        .meta({ description: 'Metric and entity columns' }),
      conversion_product_attribution_type: ConversionProductAttributionTypeSchema.default('DEFAULT')
        .meta({
          description:
            '  Required attribution type of the B/C/S report.\n  When the attribution type is BRAND_ATTRIBUTION, start_date for the report must be after 2025-04-01.',
        })
        .exactOptional(),
      conversion_product_breakdown: ConversionProductReportBreakdownTypeSchema.default(
        'PRODUCT_BRAND',
      )
        .meta({
          description:
            'Report breakdown type. This is used to specify the breakdown of the report by brand, category, or SKU.',
        })
        .exactOptional(),
      conversion_report_time: ConversionReportTimeTypeSchema.default('TIME_OF_AD_ACTION')
        .meta({
          description:
            'The date by which the conversion metrics returned from this endpoint will be reported. There are two dates associated with a conversion event: the date that the user interacted with the ad, and the date that the user completed a conversion event.',
        })
        .exactOptional(),
      end_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .meta({
          description:
            '  Metric report end date (UTC). Format: YYYY-MM-DD.\n  A max of 1 year is allowed between the start and end date for reports.',
          examples: ['2024-04-23'],
        }),
      granularity: ConversionProductReportGranularitySchema.meta({
        description: 'Report granularity for time-based metric aggregation',
      }),
      level: ConversionProductReportLevelSchema.meta({ description: 'Level of the report' }),
      product_sku_ids: z
        .array(PinterestLibAlphaNumericFormatTypeSchema)
        .min(2)
        .max(30000)
        .meta({
          description:
            '  List of SKU ids.\n  Only support product_sku_ids field when report breakdown type is PRODUCT_SKU_GROUP.',
          examples: [['WBC45678', 'WBC45679']],
        })
        .exactOptional(),
      report_name: z.string().meta({ description: 'Name of the conversion product report' }),
      start_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .meta({
          description:
            '  Metric report start date (UTC). Format: YYYY-MM-DD.\n  Start date must be after 2024-03-16. 7 day minimum time window for report is required.',
          examples: ['2024-04-17'],
        }),
      view_window_days: ConversionAttributionWindowDaysSchema.default(30)
        .meta({
          description:
            'Number of days to use as the conversion attribution window for a view action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `1` day.',
        })
        .exactOptional(),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
  .output(z.string())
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      schedule_statuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ScheduleStatusSchema),
        )
        .exactOptional(),
      schedule_type: ScheduleTypeSchema.exactOptional(),
      entity_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(EntityIdSchema).min(1),
      ),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(ScheduleSchema) }),
  )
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
  .output(
    z.array(
      z.object({
        data: z
          .xor([
            ScheduleSchema,
            z.object({
              id: z.string().regex(/^\d+$/).max(18),
              schedule_id: z.string().regex(/^\d+$/).meta({ description: 'Schedule ID.' }),
              exceptions: PinterestLibErrorSchema,
            }),
          ])
          .meta({ description: 'Created/updated resource on success or error details on failure' }),
      }),
    ),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
  .output(
    z.array(
      z.object({
        data: z
          .xor([
            ScheduleSchema,
            z.object({
              id: z.string().regex(/^\d+$/).max(18),
              schedule_id: z.string().regex(/^\d+$/).meta({ description: 'Schedule ID.' }),
              exceptions: PinterestLibErrorSchema,
            }),
          ])
          .meta({ description: 'Created/updated resource on success or error details on failure' }),
      }),
    ),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      accepted_terms_id: z.string().meta({ description: 'The SFDC id for the terms' }),
      accepted_terms_time: z
        .int()
        .meta({ description: 'The UTC timestamp (to the nearest sec) of when terms were accepted' })
        .exactOptional(),
      agency_link: z.string().meta({ description: 'URL link for agency' }).exactOptional(),
      billing_contact_email: z.string().meta({ description: 'The billing contact email' }),
      billing_contact_firstname: z.string().meta({ description: 'The billing contact first name' }),
      billing_contact_lastname: z.string().meta({ description: 'The billing contact last name' }),
      billto_billing_address_id: z.string().meta({ description: 'The bill-to billing address id' }),
      billto_business_address_id: z
        .string()
        .meta({ description: 'The bill-to business address id' }),
      billto_company_id: z.string().meta({ description: 'The bill-to company id' }),
      budget_amount: z
        .number()
        .meta({ description: 'If Budget order line, the budget amount.' })
        .exactOptional(),
      currency_info: CurrencySchema,
      end_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .meta({ description: 'End date of time period. Format: YYYY-MM-DD' })
        .exactOptional(),
      estimated_monthly_spend: z
        .number()
        .meta({ description: 'If Ongoing (perpetual) order line, the estimated monthly spend' })
        .exactOptional(),
      media_contact_email: z.string().meta({ description: 'The media contact email' }),
      media_contact_firstname: z.string().meta({ description: 'The media contact first name' }),
      media_contact_lastname: z.string().meta({ description: 'The media contact last name' }),
      order_line_type: SSIOOrderLineTypeSchema.meta({
        description: 'Type can be Budget or Perpetual',
      }),
      order_name: z.string().meta({ description: 'The order name' }),
      pmp_id: z.string().meta({ description: 'The pmp id' }),
      po_number: z.string().meta({ description: 'The po number' }),
      start_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .meta({ description: 'Starting date of time period. Format: YYYY-MM-DD' }),
      user_email: z
        .string()
        .meta({ description: 'The email of user submitting the insertion order' })
        .exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      ads_manager_order_line_id: z
        .string()
        .meta({ description: 'Ads manager OrderLineId' })
        .exactOptional(),
      agency_link: z.string().meta({ description: 'URL link for agency' }).exactOptional(),
      billing_contact_email: z
        .string()
        .meta({ description: 'The billing contact email' })
        .exactOptional(),
      billing_contact_firstname: z
        .string()
        .meta({ description: 'The billing contact first name' })
        .exactOptional(),
      billing_contact_lastname: z
        .string()
        .meta({ description: 'The billing contact last name' })
        .exactOptional(),
      budget_amount: z
        .number()
        .meta({ description: 'If Budget order line, the budget amount.' })
        .exactOptional(),
      end_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .meta({ description: 'End date of time period. Format: YYYY-MM-DD' })
        .exactOptional(),
      media_contact_email: z
        .string()
        .meta({ description: 'The media contact email' })
        .exactOptional(),
      media_contact_firstname: z
        .string()
        .meta({ description: 'The media contact first name' })
        .exactOptional(),
      media_contact_lastname: z
        .string()
        .meta({ description: 'The media contact last name' })
        .exactOptional(),
      oracle_line_id: z.string().meta({ description: 'LineId in the Oracle DB' }).exactOptional(),
      po_number: z.string().meta({ description: 'The po number' }).exactOptional(),
      salesforce_order_id: z.string().meta({ description: 'OrderId in SFDC' }).exactOptional(),
      salesforce_order_line_id: z
        .string()
        .meta({ description: 'OrderLineId in SFDC' })
        .exactOptional(),
      start_date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .meta({ description: 'Starting date of time period. Format: YYYY-MM-DD' })
        .exactOptional(),
      user_email: z
        .string()
        .meta({ description: 'The email of user submitting the insertion order' })
        .exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(SSIOInsertionOrderStatusSchema),
    }),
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
  .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), pin_order_id: z.string() }))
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      pin_order_id: z.string().exactOptional(),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(SSIOOrderLineSchema),
    }),
  )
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      targeting_types: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdsAnalyticsAccountTargetingTypeSchema).min(1).max(15),
        ),
      ),
      columns: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSyncSchema),
        ),
      ),
      granularity: GranularitySchema,
      click_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      engagement_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(30)
        .exactOptional(),
      view_window_days: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ]),
        )
        .default(1)
        .exactOptional(),
      conversion_report_time: z
        .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
        .default('TIME_OF_AD_ACTION')
        .exactOptional(),
      attribution_types: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConversionReportAttributionTypeSchema).max(2),
          ),
        )
        .exactOptional(),
      reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      include_sizing: z.stringbool().default(false).exactOptional(),
      search_query: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(TargetingTemplateSchema),
    }),
  )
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      auto_targeting_enabled: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Enable auto-targeting for ad group. Also known as ["expanded targeting"](https://help.pinterest.com/en/business/article/expanded-targeting).',
        })
        .exactOptional(),
      keywords: z.array(TargetingTemplateKeywordSchema).exactOptional(),
      name: z.string().meta({ description: 'targeting template name' }),
      placement_group: PlacementGroupTypeSchema.exactOptional(),
      targeting_attributes: TargetingSpecOptimalSchema.meta({
        description: 'targeting profile attributes',
      }),
      tracking_urls: TrackingUrlsSchema.exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      id: z
        .string()
        .regex(/^\d+$/)
        .meta({ description: 'Targeting template ID', examples: ['643'] }),
      operation_type: AudienceUpdateOperationTypeSchema,
      targeting_attributes: TargetingSpecOptimalSchema.meta({
        description: 'targeting profile attributes',
      }).exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
      order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
    }),
  )
  .output(
    z.object({
      bookmark: z.string().nullable().exactOptional(),
      items: z.array(AccountTemplateSchema),
    }),
  )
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      template_id: z.string().max(18),
      start_date: z.iso.date().exactOptional(),
      end_date: z.iso.date().exactOptional(),
      granularity: GranularitySchema.exactOptional(),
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
    z.object({
      ad_account_id: z.string().regex(/^\d+$/).max(18),
      include_html: z.stringbool().default(false).exactOptional(),
      tos_type: z.string().exactOptional(),
    }),
  )
  .output(TermsOfServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
