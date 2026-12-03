import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AbTestBatchUpdateSchema,
  AbTestCreateSchema,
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
  AdBatchCreateRequestSchema,
  AdBatchUpdateRequestSchema,
  AdBatchWriteResponseModelSchema,
  AdGroupAudienceSizingCreativeTypesSchema,
  AdGroupAudienceSizingKeywordSchema,
  AdGroupAudienceSizingProductGroupIdSchema,
  AdGroupAudienceSizingSchema,
  AdGroupBatchCreateRequestSchema,
  AdGroupBatchResponseDataSchema,
  AdGroupBatchUpdateRequestSchema,
  AdGroupIdTypeSchema,
  AdGroupSchema,
  AdGroupSummaryStatusSchema,
  AdGroupsAnalyticsMetricsSchema,
  AdPinAnalyticsSchema,
  AdPreviewRequestSchema,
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
  CampaignAdPreviewCreateItemSchema,
  CampaignAdPreviewSchema,
  CampaignBatchCreateRequestSchema,
  CampaignBatchUpdateRequestSchema,
  CampaignBatchWriteResponseModelSchema,
  CampaignDeliveryEstimatesCampaignRequestSchema,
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
  ConversionMSOTEventsSchema,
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
  LeadFormsCreateBodySchema,
  LeadFormsUpdateBodySchema,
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
  PromotionCreateBatchSchema,
  PromotionSchema,
  PromotionUpdateBatchSchema,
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
  ScheduleBatchUpdateSchema,
  ScheduleCreateSchema,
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

const t = initTRPC.create()

export const adAccountsRouter = t.router({
  getAdAccounts: t.procedure
    .input(
      v.object({
        include_shared_accounts: v.optional(v.boolean(), true),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AdAccountSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccounts: t.procedure
    .input(AdAccountCreateSchema)
    .output(AdAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsEntityHistory: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        entity_id: v.string(),
        entity_ids: v.optional(v.array(v.string())),
        start_time: v.pipe(v.number(), v.integer()),
        end_time: v.pipe(v.number(), v.integer()),
        user_id_filter: v.optional(v.pipe(v.number(), v.integer())),
        field_filters: v.optional(v.array(v.string())),
        advertiser_id: v.optional(v.string()),
        order: v.optional(OrderSchema),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(EntityHistorySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountId: t.procedure
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(AdAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAbTests: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AbTestSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAbTests: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: v.array(AbTestCreateSchema),
      }),
    )
    .output(
      v.object({
        items: v.array(
          v.partial(
            v.object({
              data: AbTestSchema,
              exceptions: v.array(PinterestLibBatchItemExceptionSchema),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAbTests: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: v.array(AbTestBatchUpdateSchema),
      }),
    )
    .output(
      v.object({
        items: v.array(
          v.partial(
            v.object({
              data: AbTestSchema,
              exceptions: v.array(PinterestLibBatchItemExceptionSchema),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAbTestsAbTestId: t.procedure
    .input(
      v.object({
        ab_test_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(AbTestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroups: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        campaign_ids: v.optional(
          v.pipe(v.array(CampaignIdTypeSchema), v.minLength(1), v.maxLength(250)),
        ),
        ad_group_ids: v.optional(
          v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(250)),
        ),
        entity_statuses: v.optional(v.array(EntityStatusSchema), ['ACTIVE', 'PAUSED']),
        translate_interests_to_names: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AdGroupSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdGroups: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: AdGroupBatchCreateRequestSchema,
      }),
    )
    .output(
      v.object({
        items: v.array(
          v.partial(
            v.object({
              data: AdGroupBatchResponseDataSchema,
              exceptions: v.array(PinterestLibBatchItemExceptionSchema),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAdGroups: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: AdGroupBatchUpdateRequestSchema,
      }),
    )
    .output(
      v.object({
        items: v.array(
          v.partial(
            v.object({
              data: AdGroupBatchResponseDataSchema,
              exceptions: v.array(PinterestLibBatchItemExceptionSchema),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAnalytics: t.procedure
    .input(
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        ad_group_ids: v.pipe(v.array(AdGroupIdTypeSchema), v.minLength(1), v.maxLength(250)),
        columns: v.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        engagement_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        view_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          1,
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        aggregate_report_rows: v.optional(v.boolean(), false),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(v.array(AdGroupsAnalyticsMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdGroupsAudienceSizing: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        auto_targeting_enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Enable auto-targeting for ad group. Default value is True. Also known as [Pinterest Performance+ targeting](https://help.pinterest.com/en/business/article/performance-plus-targeting).',
          ),
        ),
        creative_types: v.optional(
          v.pipe(
            v.nullable(v.array(AdGroupAudienceSizingCreativeTypesSchema)),
            v.description(
              'Pin creative types filter. **Note:** SHOP_THE_PIN has been deprecated. Please use COLLECTION instead.',
            ),
          ),
        ),
        intended_promotion_type: v.optional(
          v.pipe(
            IntendedPromotionTypeSchema,
            v.description(
              'The creative source for ads. Required when objective_type is SALES or CONSIDERATION.',
            ),
          ),
        ),
        keywords: v.optional(
          v.pipe(
            v.nullable(v.array(AdGroupAudienceSizingKeywordSchema)),
            v.description(
              'Array of keyword objects. If the keywords field is missing, all keywords will be targeted.',
            ),
          ),
        ),
        objective_type: v.optional(
          v.pipe(
            DeliveryEstimateObjectiveTypeSchema,
            v.description('Campaign objective type. Affects how audience size is calculated.'),
          ),
        ),
        placement_group: v.pipe(
          v.optional(AdgroupPlacementGroupTypeSchema, 'ALL'),
          v.description('[Placement group](/docs/redoc/#section/Placement-group).'),
        ),
        product_group_ids: v.optional(
          v.pipe(
            v.nullable(v.array(AdGroupAudienceSizingProductGroupIdSchema)),
            v.description(
              'Targeted product group IDs. **Note:** This can only be combined with shopping/catalog sales campaigns. For more information, [click here](https://help.pinterest.com/en/business/article/shopping-ads#section-14571). SHOPPING_RETARGETING must be included in targeting_spec object or this field will be ignored.',
            ),
          ),
        ),
        targeting_spec: v.optional(PlanningTargetingSpecSchema),
      }),
    )
    .output(AdGroupAudienceSizingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsTargetingAnalytics: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_ids: v.pipe(v.array(AdGroupIdTypeSchema), v.minLength(1), v.maxLength(250)),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        targeting_types: v.pipe(
          v.array(AdsAnalyticsAdGroupTargetingTypeSchema),
          v.minLength(1),
          v.maxLength(14),
        ),
        columns: v.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        engagement_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        view_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          1,
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        attribution_types: v.optional(
          v.pipe(v.array(ConversionReportAttributionTypeSchema), v.maxLength(2)),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
        sort_columns: v.optional(v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(2))),
        sort_ascending: v.optional(v.boolean()),
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupId: t.procedure
    .input(
      v.object({
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(AdGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitles: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        request_id: v.pipe(
          v.string(),
          v.description('The request_id returned from the GET uploads endpoint.'),
        ),
      }),
    )
    .output(DynamicTitlesProcessCSVSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsv: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(DynamicTitlesDownloadCSVSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatus: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(DynamicTitlesGetStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploads: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(DynamicTitlesUploadURLSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(PublisherBlocklistFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        excluded_app_bundles: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(1000)),
            v.description(
              'Mobile app bundle IDs excluded from offsite ad delivery. Omit this field to leave the blocklist unchanged, or send an empty array to clear it.',
            ),
            v.metadata({ examples: [['com.example.app', 'com.news.app']] }),
          ),
        ),
      }),
    )
    .output(PublisherBlocklistFieldsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdPreviews: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: AdPreviewRequestSchema,
      }),
    )
    .output(AdPreviewURLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAds: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        campaign_ids: v.optional(
          v.pipe(v.array(CampaignIdTypeSchema), v.minLength(1), v.maxLength(250)),
        ),
        ad_group_ids: v.optional(
          v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(250)),
        ),
        ad_ids: v.optional(
          v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(250)),
        ),
        entity_statuses: v.optional(v.array(EntityStatusSchema), ['ACTIVE', 'PAUSED']),
      }),
    )
    .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AdSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAds: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: AdBatchCreateRequestSchema,
      }),
    )
    .output(AdBatchWriteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAds: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: AdBatchUpdateRequestSchema,
      }),
    )
    .output(AdBatchWriteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsAnalytics: t.procedure
    .input(
      v.object({
        pin_ids: v.optional(v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100))),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        ad_ids: v.optional(
          v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(250)),
        ),
        columns: v.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        engagement_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        view_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          1,
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        campaign_ids: v.optional(
          v.pipe(v.array(CampaignIdTypeSchema), v.minLength(1), v.maxLength(250)),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(v.array(AdsAnalyticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsTargetingAnalytics: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_ids: v.pipe(
          v.array(PinterestLibIntegerFormatTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        targeting_types: v.pipe(
          v.array(AdsAnalyticsAdTargetingTypeSchema),
          v.minLength(1),
          v.maxLength(14),
        ),
        columns: v.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: v.optional(ConversionAttributionWindowDaysSchema, 30),
        engagement_window_days: v.optional(ConversionAttributionWindowDaysSchema, 30),
        view_window_days: v.optional(ConversionAttributionWindowDaysSchema, 1),
        conversion_report_time: v.optional(ConversionReportTimeTypeSchema, 'TIME_OF_AD_ACTION'),
        attribution_types: v.optional(
          v.pipe(v.array(ConversionReportAttributionTypeSchema), v.maxLength(2)),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
        sort_columns: v.optional(v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(2))),
        sort_ascending: v.optional(v.boolean()),
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsAdId: t.procedure
    .input(
      v.object({
        ad_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(AdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsCreditDiscounts: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(AdsCreditDiscountsResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdsCreditRedeem: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        offerCodeHash: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9]*$/)),
          v.description('Takes in a SHA256 hash of the offerCode.'),
          v.metadata({
            examples: ['138e9e0ff7e38cf511b880975eb574c09aa9d5e1657590ab0431040da68caa67'],
          }),
        ),
        validateOnly: v.pipe(
          v.boolean(),
          v.description(
            'If true, only validate if we can redeem offer code. Otherwise it will actually apply the offer code to the account',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(AdsCreditRedeemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(v.object({ items: v.array(AdvertiserDefinedEventSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        items: v.pipe(
          v.pipe(v.array(AdvertiserDefinedEventInputSchema), v.minLength(1)),
          v.description('List of advertiser defined events to create or update'),
        ),
      }),
    )
    .output(v.object({ items: v.array(AdvertiserDefinedEventProcessingRecordSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        event_names: v.array(v.string()),
      }),
    )
    .output(v.object({ items: v.array(AdvertiserDefinedEventProcessingRecordSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        items: v.pipe(
          v.pipe(v.array(AdvertiserDefinedEventInputSchema), v.minLength(1)),
          v.description('List of advertiser defined events to create or update'),
        ),
      }),
    )
    .output(v.object({ items: v.array(AdvertiserDefinedEventProcessingRecordSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAllowedDomains: t.procedure
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(AllowedDomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAnalytics: t.procedure
    .input(
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        columns: v.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        engagement_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        view_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          1,
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(v.array(AdAccountAnalyticsItemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudienceInsights: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        audience_insight_type: AudienceInsightTypeSchema,
      }),
    )
    .output(AudienceInsightsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudiences: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ownership_type: v.optional(AudienceOwnershipTypeSchema, 'OWNED'),
        exclude_nca: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(AdAccountsAudienceSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAudiences: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        audience_type: v.optional(
          v.pipe(
            AudienceTypeSchema,
            v.description(
              '[Audience types](/docs/reference/glossary/#Audience Types): ACTALIKE, ENGAGEMENT, CUSTOMER_LIST and VISITOR',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Audience description.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Audience name.'))),
        rule: v.optional(AdAccountsAudienceRuleSchema),
      }),
    )
    .output(AdAccountsAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAudiencesAdAccountsShared: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        audience_id: v.pipe(
          PinterestLibIntegerFormatTypeSchema,
          v.description('Unique identifier of an audience'),
          v.metadata({ examples: ['2542621871096'] }),
        ),
        operation_type: OperationTypeSchema,
        recipient_account_ids: v.pipe(
          v.array(PinterestLibIntegerFormatTypeSchema),
          v.description(
            'Ad account IDs to share with or revoke from (request) / that received the audience (response).',
          ),
        ),
      }),
    )
    .output(AdAccountToAdAccountSharedAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAudiencesBusinessesShared: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        audience_id: v.pipe(
          PinterestLibIntegerFormatTypeSchema,
          v.description('Unique identifier of an audience'),
          v.metadata({ examples: ['2542621871096'] }),
        ),
        operation_type: OperationTypeSchema,
        recipient_business_ids: v.pipe(
          v.array(PinterestLibIntegerFormatTypeSchema),
          v.description(
            'Business IDs to share with or revoke from (request) / that received the audience (response).',
          ),
        ),
      }),
    )
    .output(AdAccountToBusinessSharedAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudiencesSharedAccounts: t.procedure
    .input(
      v.object({
        audience_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        account_type: v.optional(AudienceAccountTypeSchema, 'AD_ACCOUNT'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(SharedAudienceAccountSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudiencesAudienceId: t.procedure
    .input(
      v.object({
        audience_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(AdAccountsAudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAudiencesAudienceId: t.procedure
    .input(
      v.object({
        audience_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        audience_type: v.optional(
          v.pipe(
            AudienceTypeSchema,
            v.description(
              '[Audience types](/docs/reference/glossary/#Audience Types): ACTALIKE, ENGAGEMENT, CUSTOMER_LIST and VISITOR',
            ),
          ),
        ),
        category: v.optional(v.pipe(v.string(), v.description('Audience category.'))),
        data_source: v.optional(
          v.pipe(PinnerListDataSourceSchema, v.description('Audience data source.')),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Audience description.')),
        ),
        geography: v.optional(
          v.pipe(
            v.array(CountrySchema),
            v.description('Audience geography as ISO 3166-1 alpha-2 country codes.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Audience name.'))),
        operation_type: v.optional(
          v.pipe(
            AudienceUpdateOperationTypeSchema,
            v.description(
              'Audience operation type (update or remove). Only valid in update request body.',
            ),
          ),
        ),
        refresh_cadence: v.optional(
          v.pipe(PinnerListRefreshCadenceSchema, v.description('Audience refresh cadence.')),
        ),
        rule: v.optional(AdAccountsAudienceRuleSchema),
        vertical: v.optional(v.pipe(PinnerListVerticalSchema, v.description('Audience vertical.'))),
      }),
    )
    .output(AdAccountsAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdBidFloor: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bid_floor_specs: v.pipe(
          v.array(BidFloorSpecSchema),
          v.description('List of bid floor specifications.'),
        ),
        targeting_spec: v.optional(
          v.pipe(
            TargetingSpecOptimalSchema,
            v.description(
              'Ad group targeting specification defining the ad group target audience.',
            ),
          ),
        ),
      }),
    )
    .output(BidFloorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownload: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        billing_invoice_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(BillingInvoiceDownloadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBillingInvoices: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        sort: v.optional(BillingInvoiceSortFieldSchema),
        status: v.optional(BillingInvoiceStatusSchema),
        document_type: v.optional(BillingInvoiceDocumentTypeSchema),
        start_due_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_due_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(BillingInvoiceSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBillingProfiles: t.procedure
    .input(
      v.object({
        is_active: v.boolean(),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(BillingProfilesResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdBulkDownload: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        campaign_filter: v.optional(BulkDownloadCampaignFilterSchema),
        entity_ids: v.optional(
          v.pipe(
            v.array(BulkDownloadEntityIdsItemsSchema),
            v.description(
              'All entities specified by these IDs as well as their children and grandchildren will be downloaded if the entity type is one of the types requested to be downloaded.',
            ),
          ),
        ),
        entity_types: v.optional(
          v.pipe(
            v.pipe(v.array(BulkEntityTypeSchema), v.minLength(1), v.maxLength(6)),
            v.description(
              'All entity types specified will be downloaded. Fewer types result in faster downloads.',
            ),
            v.metadata({ examples: [['CAMPAIGN', 'AD_GROUP']] }),
          ),
        ),
        output_format: v.optional(BulkOutputFormatSchema, 'JSON'),
        updated_since: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description(
              'Unix UTC timestamp to retrieve all entities that have changed since this time.',
            ),
            v.metadata({ examples: ['1622848072'] }),
          ),
        ),
      }),
    )
    .output(BulkDownloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdBulkUpsert: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        create: v.optional(BulkUpsertRequestCreateSchema),
        update: v.optional(BulkUpsertRequestUpdateSchema),
      }),
    )
    .output(BulkUpsertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBulkBulkRequestId: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bulk_request_id: v.string(),
        include_details: v.optional(v.boolean(), false),
      }),
    )
    .output(BulkJobDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignAdPreview: t.procedure
    .input(
      v.object({
        ad_group_ids: v.pipe(v.array(AdGroupIdTypeSchema), v.minLength(1), v.maxLength(250)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(v.array(CampaignAdPreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCampaignAdPreview: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: v.array(CampaignAdPreviewCreateItemSchema),
      }),
    )
    .output(
      v.array(
        v.object({
          data: v.pipe(
            v.union([CampaignAdPreviewSchema, v.object({ exceptions: PinterestLibErrorSchema })]),
            v.description('Created/updated resource on success or error details on failure'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdCampaignAdPreview: t.procedure
    .input(
      v.object({
        ad_group_ids: v.pipe(v.array(AdGroupIdTypeSchema), v.minLength(1), v.maxLength(250)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(
      v.array(
        v.object({ status: v.union([PinterestLibStatus204Schema, PinterestLibErrorSchema]) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaigns: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        campaign_ids: v.optional(
          v.pipe(v.array(CampaignIdTypeSchema), v.minLength(1), v.maxLength(250)),
        ),
        entity_statuses: v.optional(v.array(EntityStatusSchema), ['ACTIVE', 'PAUSED']),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(CampaignSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCampaigns: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: CampaignBatchCreateRequestSchema,
      }),
    )
    .output(CampaignBatchWriteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdCampaigns: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: CampaignBatchUpdateRequestSchema,
      }),
    )
    .output(CampaignBatchWriteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignsAnalytics: t.procedure
    .input(
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        campaign_ids: v.pipe(
          v.array(CampaignIdRequiredTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        columns: v.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        engagement_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        view_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          1,
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        aggregate_report_rows: v.optional(v.boolean(), false),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(v.array(CampaignsAnalyticsMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCampaignsDeliveryEstimates: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: CampaignDeliveryEstimatesCampaignRequestSchema,
      }),
    )
    .output(CampaignDeliveryEstimatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignsTargetingAnalytics: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        campaign_ids: v.pipe(
          v.array(CampaignIdRequiredTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        targeting_types: v.pipe(
          v.array(AdsAnalyticsCampaignTargetingTypeSchema),
          v.minLength(1),
          v.maxLength(14),
        ),
        columns: v.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        engagement_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        view_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          1,
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        attribution_types: v.optional(
          v.pipe(v.array(ConversionReportAttributionTypeSchema), v.maxLength(2)),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignsCampaignId: t.procedure
    .input(
      v.object({
        campaign_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionDeletionRequests: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(ConversionDeletionRequestSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdConversionDeletionRequests: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        deletion_targets: v.pipe(
          ConversionDeletionRequestTargetsSchema,
          v.description(
            'Object containing the targets of the conversion deletion request. Users can be identified with user_emails, epiks, or both within the same request.',
          ),
        ),
      }),
    )
    .output(ConversionDeletionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionDeletionRequestsRequestId: t.procedure
    .input(
      v.object({
        request_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(ConversionDeletionRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdConversionDeletionRequestsRequestId: t.procedure
    .input(
      v.object({
        request_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(ConversionDeletionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionEqs: t.procedure
    .input(
      v.object({
        lookback_period: LookbackPeriodOptionsSchema,
        source_platform: v.optional(SourcePlatformOptionsSchema),
        ingestion_source: v.optional(IngestionSourceOptionsSchema),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(v.array(EventQualityScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdConversionSegments: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        catalog_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description(
              'ID of the catalog. If provided, `filters` is required. At least one of `catalog_id` or `product_ids` must be provided.',
            ),
            v.metadata({ examples: ['4836859046874'] }),
          ),
        ),
        conversion_types: v.pipe(
          v.array(ConversionSegmentConversionTypeSchema),
          v.description('Conversion segment types.'),
          v.metadata({ examples: [['SIGNUP', 'PAGE_VISIT']] }),
        ),
        filters: v.optional(
          v.pipe(
            ConversionSegmentFiltersSchema,
            v.description('Product filters that select catalog items for this conversion segment.'),
            v.metadata({
              examples: [
                {
                  operator: 'ALL',
                  conditions: [{ field: 'BRAND', operator: 'IS', values: ['Nike'] }],
                },
              ],
            }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Conversion segment name.'),
          v.metadata({ examples: ['Holiday Campaign Signups'] }),
        ),
        product_ids: v.optional(
          v.pipe(
            v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'List of product IDs. At least one of `product_ids` or `catalog_id` must be provided.',
            ),
            v.metadata({ examples: [['3486', '1580842']] }),
          ),
        ),
      }),
    )
    .output(ConversionSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentId: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .output(ConversionSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdConversionSegmentsConversionSegmentId: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
        catalog_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description(
              'ID of the catalog. If provided, `filters` is required. At least one of `catalog_id` or `product_ids` must be provided.',
            ),
            v.metadata({ examples: ['4836859046874'] }),
          ),
        ),
        conversion_types: v.optional(
          v.pipe(
            v.array(ConversionSegmentConversionTypeSchema),
            v.description('Conversion segment types.'),
            v.metadata({ examples: [['SIGNUP', 'PAGE_VISIT']] }),
          ),
        ),
        filters: v.optional(
          v.pipe(
            ConversionSegmentFiltersUpdateSchema,
            v.description('Product filters that select catalog items for this conversion segment.'),
            v.metadata({
              examples: [
                {
                  operator: 'ALL',
                  conditions: [{ field: 'BRAND', operator: 'IS', values: ['Nike'] }],
                },
              ],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Conversion segment name.'),
            v.metadata({ examples: ['Holiday Campaign Signups'] }),
          ),
        ),
        product_ids: v.optional(
          v.pipe(
            v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'List of product IDs. At least one of `product_ids` or `catalog_id` must be provided.',
            ),
            v.metadata({ examples: [['3486', '1580842']] }),
          ),
        ),
      }),
    )
    .output(ConversionSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTags: t.procedure
    .input(
      v.object({
        filter_deleted: v.optional(v.boolean(), false),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(v.object({ items: v.array(ConversionTagSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdConversionTags: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        aem_db_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether Automatic Enhanced Match birthdate is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            ),
          ),
        ),
        aem_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether Automatic Enhanced Match email is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            ),
          ),
        ),
        aem_external_id_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether Automatic Enhanced Match external ID is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            ),
          ),
        ),
        aem_fnln_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether Automatic Enhanced Match name is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            ),
          ),
        ),
        aem_ge_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether Automatic Enhanced Match gender is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            ),
          ),
        ),
        aem_loc_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether Automatic Enhanced Match location is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            ),
          ),
        ),
        aem_ph_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether Automatic Enhanced Match phone is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            ),
          ),
        ),
        aem_product_metadata_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether Automatic Enhanced Match product metadata is enabled. Product metadata may include details such as product ID, product category, order value, and order ID. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for the current list and more information.',
            ),
          ),
        ),
        md_frequency: v.pipe(
          v.optional(v.nullable(v.number()), 1),
          v.description('Metadata ingestion frequency.'),
          v.metadata({ examples: [0.6] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Conversion tag name.'),
          v.metadata({ examples: ['download_picture'] }),
        ),
      }),
    )
    .output(ConversionTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTagsOcpmEligible: t.procedure
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(ConversionTagsOcpmEligibleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTagsPageVisit: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(ConversionEventResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTagsConversionTagId: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        conversion_tag_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(ConversionTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerLists: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        exclude_nca: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CustomerListSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerLists: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        is_nca: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the list was uploaded for new customer acquisition (expanded matching). Immutable after creation.',
            ),
          ),
        ),
        list_type: v.pipe(
          v.optional(UserListTypeSchema, 'EMAIL'),
          v.description('Type of customer list (e.g., EMAIL, IDFA, MAID).'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Customer list name.'),
          v.metadata({ examples: ['The Glengarry Glen Ross leads'] }),
        ),
        records: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Records list. Can be any combination of emails, MAIDs, or IDFAs. Emails must be lowercase and can be plain text or hashed using SHA1, SHA256, or MD5. MAIDs and IDFAs must be hashed with SHA1, SHA256, or MD5.\n\nProvide exactly one of `records` or `records_v2`.',
            ),
            v.metadata({
              examples: ['email1@pinterest.com,email2@pinterest.com,..<more records>'],
            }),
          ),
        ),
        records_v2: v.optional(
          v.pipe(
            v.array(CustomerListRecordRowSchema),
            v.description(
              '[**Restricted**](/docs/getting-started/using-beta-and-restricted-features/)\n \nMulti-field record format. Array of objects with optional `email`, `maid`, `ip_address`, `user_agent`, `external_id`, `hashed_pinner_id`, `hashed_phone_number`, and `liveramp_envelope` per row. \n\nProvide exactly one of `records` or `records_v2`. \n\nThis parameter is supported only if `is_nca` is set to `true`.',
            ),
          ),
        ),
      }),
    )
    .output(CustomerListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerListsCustomerListId: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(CustomerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdCustomerListsCustomerListId: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        operation_type: v.pipe(
          UserListOperationTypeSchema,
          v.description(
            'Customer list update operation type (add or remove). Only valid in update request body.',
          ),
        ),
        records: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Records list. Can be any combination of emails, MAIDs, or IDFAs. Emails must be lowercase and can be plain text or hashed using SHA1, SHA256, or MD5. MAIDs and IDFAs must be hashed with SHA1, SHA256, or MD5.\n\nProvide exactly one of `records` or `records_v2`.',
            ),
            v.metadata({
              examples: ['email1@pinterest.com,email2@pinterest.com,..<more records>'],
            }),
          ),
        ),
        records_v2: v.optional(
          v.pipe(
            v.array(CustomerListRecordRowSchema),
            v.description(
              '[**Restricted**](/docs/getting-started/using-beta-and-restricted-features/)\n \nMulti-field record format. Array of objects with optional `email`, `maid`, `ip_address`, `user_agent`, `external_id`, `hashed_pinner_id`, `hashed_phone_number`, and `liveramp_envelope` per row. \n\nProvide exactly one of `records` or `records_v2`. \n\nThis parameter is supported only if `is_nca` is set to `true`.',
            ),
          ),
        ),
      }),
    )
    .output(CustomerListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerListsCustomerListIdUploads: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        operation: UserListOperationTypeSchema,
        total_parts: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
          v.description('Number of parts to upload the file in.'),
          v.metadata({ examples: [2] }),
        ),
      }),
    )
    .output(CustomerListUploadCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadId: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .output(CustomerListUploadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRun: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .output(CustomerListUploadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerSegments: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        include_sizing: v.optional(v.boolean(), false),
        search_query: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CustomerSegmentSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerSegments: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        audience_ids: v.pipe(
          v.array(v.string()),
          v.description('Audience IDs included in the customer segment.'),
        ),
        name: v.pipe(v.string(), v.description('Customer segment name.')),
      }),
    )
    .output(CustomerSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdCustomerSegments: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        audience_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Audience IDs to update the customer segment to. Only applicable for UPDATE operations.',
            ),
          ),
        ),
        id: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.description('Customer segment ID.')),
        operation_type: AudienceUpdateOperationTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdEvents: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        test: v.optional(v.boolean()),
        data: v.pipe(
          v.pipe(v.array(ConversionEventsDataItemsSchema), v.minLength(1), v.maxLength(1000)),
          v.description('A list of events (one or more) encapsulated by a data object.'),
          v.metadata({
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
                    external_id: [
                      '6a7a73766627eb611720883d5a11cc62b5bfee237b00a6658d78c50032ec4aee',
                    ],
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
        ),
      }),
    )
    .output(ConversionEventsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdInsightsAudiences: t.procedure
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(v.object({ items: v.array(AudienceDefinitionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdKeywords: t.procedure
    .input(
      v.object({
        campaign_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        ad_group_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        ad_group_ids: v.optional(
          v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(250)),
        ),
        match_types: v.optional(v.pipe(v.array(MatchTypeSchema), v.minLength(1), v.maxLength(5))),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(KeywordSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdKeywords: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        keywords: v.pipe(v.array(KeywordCreateItemSchema), v.description('Keywords')),
        parent_id: v.pipe(v.string(), v.description('Keyword data')),
      }),
    )
    .output(KeywordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdKeywords: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        keywords: v.optional(v.pipe(v.array(KeywordUpdateItemSchema), v.description('Keywords'))),
      }),
    )
    .output(KeywordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdKeywordsMetrics: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        country_code: v.string(),
        keywords: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(2000)),
      }),
    )
    .output(KeywordsMetricsArrayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLabels: t.procedure
    .input(
      v.object({
        campaign_ids: v.optional(
          v.pipe(v.array(CampaignIdTypeSchema), v.minLength(1), v.maxLength(250)),
        ),
        label_ids: v.optional(
          v.pipe(v.array(QueryLabelIdsItemsSchema), v.minLength(1), v.maxLength(250)),
        ),
        entity_statuses: v.optional(v.array(QueryLabelEntityStatusesItemsSchema), ['ACTIVE']),
        label_types: v.optional(v.array(QueryLabelTypesItemsSchema), ['BRAND', 'CUSTOM']),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(LabelSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLabels: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        labels: LabelCreateArraySchema,
      }),
    )
    .output(LabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdLabels: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        labels: v.pipe(
          v.array(LabelUpdateItemSchema),
          v.description('Labels that you are applying to the campaign.'),
        ),
      }),
    )
    .output(LabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLabelsLabelIdApply: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        label_id: v.string(),
        entity_ids: v.pipe(v.array(v.string()), v.description('Entity IDs to apply label to.')),
      }),
    )
    .output(LabeledEntitiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLabelsLabelIdRemove: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        label_id: v.string(),
        entity_ids: v.pipe(v.array(v.string()), v.description('Entity IDs to apply label to.')),
      }),
    )
    .output(LabeledEntitiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadForms: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(LeadFormSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadForms: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: LeadFormsCreateBodySchema,
      }),
    )
    .output(
      v.object({
        items: v.array(
          v.partial(
            v.object({
              data: LeadFormSchema,
              exceptions: v.array(PinterestLibBatchItemExceptionSchema),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdLeadForms: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: LeadFormsUpdateBodySchema,
      }),
    )
    .output(
      v.object({
        items: v.array(
          v.partial(
            v.object({
              data: LeadFormSchema,
              exceptions: v.array(PinterestLibBatchItemExceptionSchema),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadFormsLeadFormId: t.procedure
    .input(
      v.object({
        lead_form_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(LeadFormSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadFormsLeadFormIdTest: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        lead_form_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        answers: v.pipe(
          v.array(v.string()),
          v.description('Test lead answers. Should follow the creation order.'),
          v.metadata({ examples: [['John', 'Doe', 'abc@email.com', '987654321']] }),
        ),
      }),
    )
    .output(LeadFormTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadsSubscriptions: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(LeadSubscriptionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadsSubscriptions: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        partner_access_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Partner access token. Only for clients that requires authentication. We recommend to avoid this param.',
            ),
          ),
        ),
        partner_metadata: v.optional(
          v.pipe(
            PartnerMetadataSchema,
            v.description(
              'Partner metadata. Only for clients that requires special handling. We recommend to avoid this param.',
            ),
          ),
        ),
        partner_refresh_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Partner refresh token. Only for clients that requires authentication. We recommend to avoid this param.',
            ),
          ),
        ),
      }),
    )
    .output(LeadSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        subscription_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(LeadSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        subscription_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(LeadSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadsExport: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_id: v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.description('ID for the ad collecting leads.'),
          v.metadata({ examples: ['687201361754'] }),
        ),
        end_date: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
          v.description('Export leads collected on and before end date (UTC). Format: YYYY-MM-DD.'),
          v.metadata({ examples: ['2020-12-20'] }),
        ),
        start_date: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
          v.description(
            'Export leads collected on and after start date (UTC). Format: YYYY-MM-DD.',
          ),
          v.metadata({ examples: ['2020-12-20'] }),
        ),
      }),
    )
    .output(LeadsExportsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadsExportLeadsExportId: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        leads_export_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(LeadsExportResponseDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdMmmReports: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        token: v.string(),
      }),
    )
    .output(MMMReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdMmmReports: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        advertiser_ids: v.optional(
          v.pipe(v.array(v.string()), v.description('Advertiser IDs for multi-advertiser report')),
        ),
        columns: v.pipe(
          v.array(MMMReportingColumnSchema),
          v.description('Metric and entity columns'),
        ),
        countries: v.optional(
          v.pipe(
            v.array(TargetingAdvertiserCountrySchema),
            v.description('A List of countries for filtering'),
          ),
        ),
        custom_column_ids: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(20)),
            v.description('List of custom column IDs'),
          ),
        ),
        end_date: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
          v.description('Metric report end date (UTC). Format: YYYY-MM-DD'),
          v.metadata({ examples: ['2020-12-20'] }),
        ),
        granularity: v.pipe(
          MMMReportGranularitySchema,
          v.description(
            '  DAY - metrics are broken down daily.\n\n  WEEK - metrics are broken down weekly.',
          ),
        ),
        level: v.pipe(MMMReportLevelSchema, v.description('Level of the report')),
        report_name: v.pipe(
          v.string(),
          v.description('Name of the Marketing Mix Modeling (MMM) report'),
        ),
        start_date: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
          v.description('Metric report start date (UTC). Format: YYYY-MM-DD'),
          v.metadata({ examples: ['2020-12-20'] }),
        ),
        targeting_types: v.pipe(
          v.pipe(v.array(MMMReportingTargetingTypeSchema), v.minLength(1), v.maxLength(7)),
          v.description('List of targeting types'),
          v.metadata({ examples: [['GENDER']] }),
        ),
      }),
    )
    .output(MMMReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdMsotEvents: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        action_timestamps: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description(
              'Timestamp(s) when the ad action(s) happened. Unix timestamp in seconds.',
            ),
            v.metadata({ examples: [[1451410040]] }),
          ),
        ),
        ad_group_id: v.pipe(
          PinterestLibIntegerFormatTypeSchema,
          v.description('The ID of the ad group that was attributed to the conversion event.'),
          v.metadata({ examples: ['2680060704746'] }),
        ),
        attribution_model: v.optional(
          v.pipe(
            AttributionModelSchema,
            v.description('The attribution model used to attribute the conversion event.'),
            v.metadata({ examples: ['multi_touch'] }),
          ),
        ),
        attribution_scope: v.optional(
          v.pipe(
            AttributionScopeSchema,
            v.description('Ad event type.'),
            v.metadata({ examples: ['click'] }),
          ),
        ),
        attribution_score: v.optional(
          v.pipe(
            v.pipe(v.number(), v.gtValue(0), v.maxValue(1)),
            v.description(
              'Credit given to the attributed ad actions. Allowed values are > 0 and <= 1.',
            ),
            v.metadata({ examples: [0.5] }),
          ),
        ),
        campaign_id: v.optional(
          v.pipe(
            PinterestLibIntegerFormatTypeSchema,
            v.description('The ID of the campaign that was attributed to the conversion event.'),
            v.metadata({ examples: ['626736533506'] }),
          ),
        ),
        click_window: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Click window used for attribution (for example, `1d`, `7d`, `30d`, `lifetime`).',
            ),
          ),
        ),
        currency: v.optional(
          v.pipe(
            CurrencySchema,
            v.description(
              'Currency code for the `value` field, required if `value` is present. Currency Codes should be in ISO 4217 standard.',
            ),
          ),
        ),
        event_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'A unique id string that identifies this event. If you are already sending us events through Conversions API,\nthen this id should match the event_id sent through Conversions API.',
          ),
          v.metadata({ examples: ['eventId0001'] }),
        ),
        event_name: v.pipe(
          MsotEventNameSchema,
          v.description('Type of user event.'),
          v.metadata({ examples: ['add_to_cart'] }),
        ),
        event_timestamp: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The time when the event occurred. Unix timestamp in seconds.'),
          v.metadata({ examples: [1451431341] }),
        ),
        total_event_touchpoints: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Total number of ad events including other non-Pinterest ad platforms.'),
            v.metadata({ examples: [2] }),
          ),
        ),
        total_events: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'Deprecated: use `total_events_fractional` instead to avoid rounding errors.\nTotal number of conversion events that are reported in one API call.\n\nIf you are sending one API request for one attributed conversion event then this value should be 1.\nIf you are sending multiple attributed conversion events in one API request then this value should be\nthe total number of attributed conversion events in the request.',
            ),
            v.metadata({ examples: [2], deprecated: true }),
          ),
        ),
        total_events_fractional: v.optional(
          v.pipe(
            v.pipe(v.number(), v.gtValue(0)),
            v.description(
              'Total number of conversion events that are reported in one API call. Use this field instead of\n`total_events` to send precise fractional values.\n\nIf you are sending one API request for one attributed conversion event with full credit, this value should be 1.0.\nFor partial attribution, send the exact fractional value (e.g., 0.5 for half credit).',
            ),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Order value of the conversion event. Required if `event_name` is `add_to_cart` or `checkout`.',
            ),
            v.metadata({ examples: [123.45] }),
          ),
        ),
        view_window: v.optional(
          v.pipe(
            v.string(),
            v.description('View window used for attribution (for example, `1d`, `7d`, `30d`).'),
          ),
        ),
      }),
    )
    .output(ConversionMSOTEventsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdOrderLines: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(OrderLineSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdOrderLinesOrderLineId: t.procedure
    .input(
      v.object({
        order_line_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(OrderLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPinsAnalytics: t.procedure
    .input(
      v.object({
        campaign_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        pin_ids: v.pipe(
          v.array(PinterestLibIntegerFormatTypeSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        columns: v.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        engagement_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        view_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          1,
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(v.array(AdPinAnalyticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdProductGroupPromotions: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        product_group_promotion_ids: v.optional(
          v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(250)),
        ),
        entity_statuses: v.optional(v.array(EntityStatusSchema), ['ACTIVE', 'PAUSED']),
        ad_group_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(ProductGroupPromotionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdProductGroupPromotions: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(
          v.pipe(v.string(), v.regex(/^(AG)?\d+$/)),
          v.description('ID of the ad group the product group promotion belongs to.'),
          v.metadata({ examples: ['2680059592705'] }),
        ),
        product_group_promotion: v.pipe(
          v.array(ProductGroupPromotionSchema),
          v.description('List of product group promotions to create or update.'),
          v.metadata({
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
        ),
      }),
    )
    .output(ProductGroupPromotionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdProductGroupPromotions: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(
          v.pipe(v.string(), v.regex(/^(AG)?\d+$/)),
          v.description('ID of the ad group the product group promotion belongs to.'),
          v.metadata({ examples: ['2680059592705'] }),
        ),
        product_group_promotion: v.pipe(
          v.array(ProductGroupPromotionSchema),
          v.description('List of product group promotions to create or update.'),
          v.metadata({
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
        ),
      }),
    )
    .output(ProductGroupPromotionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionId: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        product_group_promotion_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(ProductGroupPromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdProductGroupsAnalytics: t.procedure
    .input(
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        product_group_ids: v.pipe(
          v.array(ProductGroupIdTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        columns: v.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        engagement_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        view_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          1,
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(v.array(ProductGroupAnalyticsItemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPromotionAppliedEntities: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        promotion_ids: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50)),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AdGroupSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPromotions: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PromotionSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdPromotions: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: PromotionCreateBatchSchema,
      }),
    )
    .output(PromotionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdPromotions: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: PromotionUpdateBatchSchema,
      }),
    )
    .output(PromotionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPromotionsPromotionId: t.procedure
    .input(
      v.object({
        promotion_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(PromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdPromotionsPromotionId: t.procedure
    .input(
      v.object({
        promotion_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(PromotionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPublisherBlocklists: t.procedure
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(PublisherBlocklistFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdPublisherBlocklists: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        excluded_app_bundles: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(1000)),
            v.description(
              'Mobile app bundle IDs excluded from offsite ad delivery. Omit this field to leave the blocklist unchanged, or send an empty array to clear it.',
            ),
            v.metadata({ examples: [['com.example.app', 'com.news.app']] }),
          ),
        ),
      }),
    )
    .output(PublisherBlocklistFieldsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdReports: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        token: v.string(),
      }),
    )
    .output(AdsAnalyticsGetAsyncResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdReports: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_ids: v.optional(
          v.pipe(
            v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(500)),
            v.description('List of ad group ids'),
          ),
        ),
        ad_group_statuses: v.optional(
          v.pipe(
            v.pipe(v.array(AdGroupSummaryStatusSchema), v.minLength(1), v.maxLength(6)),
            v.description('List of values for filtering'),
          ),
        ),
        ad_ids: v.optional(
          v.pipe(
            v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(500)),
            v.description(
              'List of ad ids. This parameter is not supported for Product Item level reports.',
            ),
          ),
        ),
        ad_statuses: v.optional(
          v.pipe(
            v.pipe(v.array(PinPromotionSummaryStatusSchema), v.minLength(1), v.maxLength(6)),
            v.description(
              'List of values for filtering. This parameter is not supported for Product Item level reports.',
            ),
          ),
        ),
        attribution_types: v.optional(
          v.pipe(
            v.array(ConversionReportAttributionTypeSchema),
            v.description('List of attribution types for the conversion report.'),
          ),
        ),
        campaign_brand_label: v.optional(
          v.pipe(v.string(), v.description('Campaign brand label for filtering.')),
        ),
        campaign_custom_label: v.optional(
          v.pipe(v.string(), v.description('Campaign custom label for filtering.')),
        ),
        campaign_ids: v.optional(
          v.pipe(
            v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(500)),
            v.description('List of campaign ids'),
          ),
        ),
        campaign_objective_types: v.optional(
          v.pipe(
            v.pipe(v.array(CampaignObjectiveTypeSchema), v.minLength(1), v.maxLength(7)),
            v.description(
              'List of values for filtering. ["WEB_SESSIONS"] and ["VIDEO_VIEW"] are DEPRECATED.',
            ),
          ),
        ),
        campaign_statuses: v.optional(
          v.pipe(
            v.pipe(v.array(CampaignSummaryStatusSchema), v.minLength(1), v.maxLength(6)),
            v.description('List of status values for filtering'),
          ),
        ),
        click_window_days: v.pipe(
          v.optional(ConversionAttributionWindowDaysSchema, 30),
          v.description(
            'Number of days to use as the conversion attribution window for a pin click action.',
          ),
        ),
        columns: v.pipe(
          v.array(ReportingColumnAsyncSchema),
          v.description(
            'Metric and entity columns. Pin promotion and ad related columns are not supported for Product Item level reports.',
          ),
        ),
        combine_targeting_types: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Determines if the targeting types included in the request should be consolidated into a single breakdown.',
          ),
        ),
        conversion_report_time: v.pipe(
          v.optional(ConversionReportTimeTypeSchema, 'TIME_OF_AD_ACTION'),
          v.description('Date dimension for conversion metrics.'),
        ),
        custom_conversion_event_metrics: v.optional(
          v.pipe(
            v.array(CustomConversionEventMetricsSchema),
            v.description(
              'List of advertiser-defined custom conversion event metrics to include in the report',
            ),
          ),
        ),
        end_date: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
          v.description('Metric report end date (UTC). Format: YYYY-MM-DD'),
        ),
        end_hour: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
            v.description(
              'Which hour of the end date to stop the report (inclusive). Only allowed for hourly reports.',
            ),
          ),
        ),
        engagement_window_days: v.pipe(
          v.optional(ConversionAttributionWindowDaysSchema, 30),
          v.description(
            'Number of days to use as the conversion attribution window for an engagement action.',
          ),
        ),
        granularity: v.pipe(
          GranularitySchema,
          v.description(
            '  TOTAL - metrics are aggregated over the specified date range.\n  DAY - metrics are broken down daily.\n  HOUR - metrics are broken down hourly.\n  WEEKLY - metrics are broken down weekly.\n  MONTHLY - metrics are broken down monthly.',
          ),
        ),
        level: v.pipe(MetricsReportingLevelSchema, v.description('Level of the report')),
        metrics_filters: v.optional(
          v.pipe(
            v.pipe(v.array(AdsAnalyticsMetricsFilterSchema), v.minLength(1)),
            v.description('List of metrics filters'),
          ),
        ),
        primary_sort: v.optional(PrimarySortSchema, 'BY_ID'),
        product_group_ids: v.optional(
          v.pipe(
            v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(500)),
            v.description('List of product group ids'),
          ),
        ),
        product_group_statuses: v.optional(
          v.pipe(
            v.pipe(v.array(ProductGroupSummaryStatusSchema), v.minLength(1), v.maxLength(6)),
            v.description('List of values for filtering'),
          ),
        ),
        product_item_ids: v.optional(
          v.pipe(
            v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(500)),
            v.description('List of product item ids'),
          ),
        ),
        report_format: v.optional(DataOutputFormatSchema, 'JSON'),
        reporting_timezone: v.optional(
          v.pipe(
            ReportingTimeZoneSchema,
            v.description(
              'Specify the timezone to be applied for the reporting. Defaults to PINTEREST_TIME_ZONE (UTC). AD_ACCOUNT_TIME_ZONE requires the ad account to have a time_zone configured; otherwise the request fails with a 400.',
            ),
          ),
        ),
        start_date: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
          v.description('Metric report start date (UTC). Format: YYYY-MM-DD'),
        ),
        start_hour: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
            v.description(
              'Which hour of the start date to begin the report. Only allowed for hourly reports.',
            ),
          ),
        ),
        targeting_types: v.optional(
          v.pipe(
            v.pipe(
              v.array(AdAdsAnalyticsAsyncTargetingTypesSchema),
              v.minLength(1),
              v.maxLength(5),
            ),
            v.description(
              'List of targeting types. Requires `level` to be a value ending in `_TARGETING`.',
            ),
          ),
        ),
        view_window_days: v.pipe(
          v.optional(ConversionAttributionWindowDaysSchema, 1),
          v.description(
            'Number of days to use as the conversion attribution window for a view action.',
          ),
        ),
      }),
    )
    .output(AdsAnalyticsCreateAsyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdReportsBrandCategorySku: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        token: v.string(),
      }),
    )
    .output(ConversionProductReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdReportsBrandCategorySku: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_ids: v.optional(
          v.pipe(
            v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(500)),
            v.description(
              '  List of ad group ids.\n  Only support ad_group_ids field when level of the report is AD_GROUP.',
            ),
            v.metadata({ examples: [['12345678']] }),
          ),
        ),
        campaign_ids: v.optional(
          v.pipe(
            v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1), v.maxLength(500)),
            v.description(
              '  List of campaign ids.\n  Only support campaign_ids field when level of the report is CAMPAIGN.',
            ),
            v.metadata({ examples: [['12345678']] }),
          ),
        ),
        campaign_objective_types: v.optional(
          v.pipe(
            v.pipe(v.array(ConversionObjectiveTypeSchema), v.minLength(1), v.maxLength(7)),
            v.description(
              "List of values for filtering. Default is ['CONSIDERATION','AWARENESS','WEB_CONVERSION','VIDEO_COMPLETION'].",
            ),
          ),
        ),
        click_window_days: v.pipe(
          v.optional(ConversionAttributionWindowDaysSchema, 30),
          v.description(
            'Number of days to use as the conversion attribution window for a pin click action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `30` days.',
          ),
        ),
        columns: v.pipe(
          v.array(ConversionProductReportingColumnSchema),
          v.description('Metric and entity columns'),
        ),
        conversion_product_attribution_type: v.pipe(
          v.optional(ConversionProductAttributionTypeSchema, 'DEFAULT'),
          v.description(
            '  Required attribution type of the B/C/S report.\n  When the attribution type is BRAND_ATTRIBUTION, start_date for the report must be after 2025-04-01.',
          ),
        ),
        conversion_product_breakdown: v.pipe(
          v.optional(ConversionProductReportBreakdownTypeSchema, 'PRODUCT_BRAND'),
          v.description(
            'Report breakdown type. This is used to specify the breakdown of the report by brand, category, or SKU.',
          ),
        ),
        conversion_report_time: v.pipe(
          v.optional(ConversionReportTimeTypeSchema, 'TIME_OF_AD_ACTION'),
          v.description(
            'The date by which the conversion metrics returned from this endpoint will be reported. There are two dates associated with a conversion event: the date that the user interacted with the ad, and the date that the user completed a conversion event.',
          ),
        ),
        end_date: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
          v.description(
            '  Metric report end date (UTC). Format: YYYY-MM-DD.\n  A max of 1 year is allowed between the start and end date for reports.',
          ),
          v.metadata({ examples: ['2024-04-23'] }),
        ),
        granularity: v.pipe(
          ConversionProductReportGranularitySchema,
          v.description('Report granularity for time-based metric aggregation'),
        ),
        level: v.pipe(ConversionProductReportLevelSchema, v.description('Level of the report')),
        product_sku_ids: v.optional(
          v.pipe(
            v.pipe(
              v.array(PinterestLibAlphaNumericFormatTypeSchema),
              v.minLength(2),
              v.maxLength(30000),
            ),
            v.description(
              '  List of SKU ids.\n  Only support product_sku_ids field when report breakdown type is PRODUCT_SKU_GROUP.',
            ),
            v.metadata({ examples: [['WBC45678', 'WBC45679']] }),
          ),
        ),
        report_name: v.pipe(v.string(), v.description('Name of the conversion product report')),
        start_date: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
          v.description(
            '  Metric report start date (UTC). Format: YYYY-MM-DD.\n  Start date must be after 2024-03-16. 7 day minimum time window for report is required.',
          ),
          v.metadata({ examples: ['2024-04-17'] }),
        ),
        view_window_days: v.pipe(
          v.optional(ConversionAttributionWindowDaysSchema, 30),
          v.description(
            'Number of days to use as the conversion attribution window for a view action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `1` day.',
          ),
        ),
      }),
    )
    .output(ConversionProductReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdSandbox: t.procedure
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSchedules: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        schedule_statuses: v.optional(v.array(ScheduleStatusSchema)),
        schedule_type: v.optional(ScheduleTypeSchema),
        entity_ids: v.pipe(v.array(EntityIdSchema), v.minLength(1)),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(ScheduleSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdSchedules: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: v.array(ScheduleCreateSchema),
      }),
    )
    .output(
      v.array(
        v.object({
          data: v.pipe(
            v.union([
              ScheduleSchema,
              v.object({
                id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
                schedule_id: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d+$/)),
                  v.description('Schedule ID.'),
                ),
                exceptions: PinterestLibErrorSchema,
              }),
            ]),
            v.description('Created/updated resource on success or error details on failure'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdSchedules: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        body: v.array(ScheduleBatchUpdateSchema),
      }),
    )
    .output(
      v.array(
        v.object({
          data: v.pipe(
            v.union([
              ScheduleSchema,
              v.object({
                id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
                schedule_id: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d+$/)),
                  v.description('Schedule ID.'),
                ),
                exceptions: PinterestLibErrorSchema,
              }),
            ]),
            v.description('Created/updated resource on success or error details on failure'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioAccounts: t.procedure
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(SSIOAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdSsioInsertionOrders: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        accepted_terms_id: v.pipe(v.string(), v.description('The SFDC id for the terms')),
        accepted_terms_time: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The UTC timestamp (to the nearest sec) of when terms were accepted'),
          ),
        ),
        agency_link: v.optional(v.pipe(v.string(), v.description('URL link for agency'))),
        billing_contact_email: v.pipe(v.string(), v.description('The billing contact email')),
        billing_contact_firstname: v.pipe(
          v.string(),
          v.description('The billing contact first name'),
        ),
        billing_contact_lastname: v.pipe(
          v.string(),
          v.description('The billing contact last name'),
        ),
        billto_billing_address_id: v.pipe(
          v.string(),
          v.description('The bill-to billing address id'),
        ),
        billto_business_address_id: v.pipe(
          v.string(),
          v.description('The bill-to business address id'),
        ),
        billto_company_id: v.pipe(v.string(), v.description('The bill-to company id')),
        budget_amount: v.optional(
          v.pipe(v.number(), v.description('If Budget order line, the budget amount.')),
        ),
        currency_info: CurrencySchema,
        end_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
            v.description('End date of time period. Format: YYYY-MM-DD'),
          ),
        ),
        estimated_monthly_spend: v.optional(
          v.pipe(
            v.number(),
            v.description('If Ongoing (perpetual) order line, the estimated monthly spend'),
          ),
        ),
        media_contact_email: v.pipe(v.string(), v.description('The media contact email')),
        media_contact_firstname: v.pipe(v.string(), v.description('The media contact first name')),
        media_contact_lastname: v.pipe(v.string(), v.description('The media contact last name')),
        order_line_type: v.pipe(
          SSIOOrderLineTypeSchema,
          v.description('Type can be Budget or Perpetual'),
        ),
        order_name: v.pipe(v.string(), v.description('The order name')),
        pmp_id: v.pipe(v.string(), v.description('The pmp id')),
        po_number: v.pipe(v.string(), v.description('The po number')),
        start_date: v.pipe(
          v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
          v.description('Starting date of time period. Format: YYYY-MM-DD'),
        ),
        user_email: v.optional(
          v.pipe(v.string(), v.description('The email of user submitting the insertion order')),
        ),
      }),
    )
    .output(SSIOInsertionOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdSsioInsertionOrders: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ads_manager_order_line_id: v.optional(
          v.pipe(v.string(), v.description('Ads manager OrderLineId')),
        ),
        agency_link: v.optional(v.pipe(v.string(), v.description('URL link for agency'))),
        billing_contact_email: v.optional(
          v.pipe(v.string(), v.description('The billing contact email')),
        ),
        billing_contact_firstname: v.optional(
          v.pipe(v.string(), v.description('The billing contact first name')),
        ),
        billing_contact_lastname: v.optional(
          v.pipe(v.string(), v.description('The billing contact last name')),
        ),
        budget_amount: v.optional(
          v.pipe(v.number(), v.description('If Budget order line, the budget amount.')),
        ),
        end_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
            v.description('End date of time period. Format: YYYY-MM-DD'),
          ),
        ),
        media_contact_email: v.optional(
          v.pipe(v.string(), v.description('The media contact email')),
        ),
        media_contact_firstname: v.optional(
          v.pipe(v.string(), v.description('The media contact first name')),
        ),
        media_contact_lastname: v.optional(
          v.pipe(v.string(), v.description('The media contact last name')),
        ),
        oracle_line_id: v.optional(v.pipe(v.string(), v.description('LineId in the Oracle DB'))),
        po_number: v.optional(v.pipe(v.string(), v.description('The po number'))),
        salesforce_order_id: v.optional(v.pipe(v.string(), v.description('OrderId in SFDC'))),
        salesforce_order_line_id: v.optional(
          v.pipe(v.string(), v.description('OrderLineId in SFDC')),
        ),
        start_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
            v.description('Starting date of time period. Format: YYYY-MM-DD'),
          ),
        ),
        user_email: v.optional(
          v.pipe(v.string(), v.description('The email of user submitting the insertion order')),
        ),
      }),
    )
    .output(SSIOInsertionOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioInsertionOrdersStatus: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(SSIOInsertionOrderStatusSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatus: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        pin_order_id: v.string(),
      }),
    )
    .output(SSIOInsertionOrderStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioOrderLines: t.procedure
    .input(
      v.object({
        pin_order_id: v.optional(v.string()),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(SSIOOrderLineSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTargetingAnalytics: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        targeting_types: v.pipe(
          v.array(AdsAnalyticsAccountTargetingTypeSchema),
          v.minLength(1),
          v.maxLength(15),
        ),
        columns: v.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        engagement_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          30,
        ),
        view_window_days: v.optional(
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(7),
            v.literal(14),
            v.literal(30),
            v.literal(60),
          ]),
          1,
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        attribution_types: v.optional(
          v.pipe(v.array(ConversionReportAttributionTypeSchema), v.maxLength(2)),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTargetingTemplates: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        include_sizing: v.optional(v.boolean(), false),
        search_query: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(TargetingTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdTargetingTemplates: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        auto_targeting_enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Enable auto-targeting for ad group. Also known as ["expanded targeting"](https://help.pinterest.com/en/business/article/expanded-targeting).',
          ),
        ),
        keywords: v.optional(v.array(TargetingTemplateKeywordSchema)),
        name: v.pipe(v.string(), v.description('targeting template name')),
        placement_group: v.optional(PlacementGroupTypeSchema),
        targeting_attributes: v.pipe(
          TargetingSpecOptimalSchema,
          v.description('targeting profile attributes'),
        ),
        tracking_urls: v.optional(TrackingUrlsSchema),
      }),
    )
    .output(TargetingTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdTargetingTemplates: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.description('Targeting template ID'),
          v.metadata({ examples: ['643'] }),
        ),
        operation_type: AudienceUpdateOperationTypeSchema,
        targeting_attributes: v.optional(
          v.pipe(TargetingSpecOptimalSchema, v.description('targeting profile attributes')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTemplates: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        order: v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING'),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(AccountTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdTemplatesTemplateIdReports: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        template_id: v.pipe(v.string(), v.maxCodePoints(18)),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        granularity: v.optional(GranularitySchema),
      }),
    )
    .output(TemplateBasedReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTermsOfService: t.procedure
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        include_html: v.optional(v.boolean(), false),
        tos_type: v.optional(v.string()),
      }),
    )
    .output(TermsOfServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
