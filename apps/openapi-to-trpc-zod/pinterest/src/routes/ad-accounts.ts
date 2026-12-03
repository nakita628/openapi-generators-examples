import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        include_shared_accounts: z.boolean().default(true).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(AdAccountSchema),
      }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        entity_id: z.string(),
        entity_ids: z.array(z.string()).exactOptional(),
        start_time: z.int(),
        end_time: z.int(),
        user_id_filter: z.int().exactOptional(),
        field_filters: z.array(z.string()).exactOptional(),
        advertiser_id: z.string().exactOptional(),
        order: OrderSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(EntityHistorySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountId: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
    .output(AdAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAbTests: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AbTestSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAbTests: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: z.array(AbTestCreateSchema),
      }),
    )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAbTests: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: z.array(AbTestBatchUpdateSchema),
      }),
    )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAbTestsAbTestId: t.procedure
    .input(
      z.object({
        ab_test_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(AbTestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroups: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        campaign_ids: z.array(CampaignIdTypeSchema).min(1).max(250).exactOptional(),
        ad_group_ids: z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250).exactOptional(),
        entity_statuses: z.array(EntityStatusSchema).default(['ACTIVE', 'PAUSED']).exactOptional(),
        translate_interests_to_names: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AdGroupSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdGroups: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: AdGroupBatchCreateRequestSchema,
      }),
    )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAdGroups: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: AdGroupBatchUpdateRequestSchema,
      }),
    )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAnalytics: t.procedure
    .input(
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        ad_group_ids: z.array(AdGroupIdTypeSchema).min(1).max(250),
        columns: z.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        view_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        aggregate_report_rows: z.boolean().default(false).exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(z.array(AdGroupsAnalyticsMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdGroupsAudienceSizing: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsTargetingAnalytics: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_ids: z.array(AdGroupIdTypeSchema).min(1).max(250),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        targeting_types: z.array(AdsAnalyticsAdGroupTargetingTypeSchema).min(1).max(14),
        columns: z.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        view_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        attribution_types: z.array(ConversionReportAttributionTypeSchema).max(2).exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
        sort_columns: z.array(z.string()).min(1).max(2).exactOptional(),
        sort_ascending: z.boolean().exactOptional(),
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupId: t.procedure
    .input(
      z.object({
        ad_group_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(AdGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsv: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(DynamicTitlesDownloadCSVSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatus: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(DynamicTitlesGetStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploads: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(DynamicTitlesUploadURLSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(PublisherBlocklistFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdPreviews: t.procedure
    .input(
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), body: AdPreviewRequestSchema }),
    )
    .output(AdPreviewURLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAds: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        campaign_ids: z.array(CampaignIdTypeSchema).min(1).max(250).exactOptional(),
        ad_group_ids: z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250).exactOptional(),
        ad_ids: z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250).exactOptional(),
        entity_statuses: z.array(EntityStatusSchema).default(['ACTIVE', 'PAUSED']).exactOptional(),
      }),
    )
    .output(z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AdSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAds: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: AdBatchCreateRequestSchema,
      }),
    )
    .output(AdBatchWriteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAds: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: AdBatchUpdateRequestSchema,
      }),
    )
    .output(AdBatchWriteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsAnalytics: t.procedure
    .input(
      z.object({
        pin_ids: z.array(z.string()).min(1).max(100).exactOptional(),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        ad_ids: z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250).exactOptional(),
        columns: z.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        view_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        campaign_ids: z.array(CampaignIdTypeSchema).min(1).max(250).exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(z.array(AdsAnalyticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsTargetingAnalytics: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_ids: z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        targeting_types: z.array(AdsAnalyticsAdTargetingTypeSchema).min(1).max(14),
        columns: z.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: ConversionAttributionWindowDaysSchema.default(30).exactOptional(),
        engagement_window_days: ConversionAttributionWindowDaysSchema.default(30).exactOptional(),
        view_window_days: ConversionAttributionWindowDaysSchema.default(1).exactOptional(),
        conversion_report_time:
          ConversionReportTimeTypeSchema.default('TIME_OF_AD_ACTION').exactOptional(),
        attribution_types: z.array(ConversionReportAttributionTypeSchema).max(2).exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
        sort_columns: z.array(z.string()).min(1).max(2).exactOptional(),
        sort_ascending: z.boolean().exactOptional(),
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsAdId: t.procedure
    .input(
      z.object({
        ad_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(AdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsCreditDiscounts: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(AdsCreditDiscountsResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdsCreditRedeem: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
    .output(z.object({ items: z.array(AdvertiserDefinedEventSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        event_names: z.array(z.string()),
      }),
    )
    .output(z.object({ items: z.array(AdvertiserDefinedEventProcessingRecordSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAllowedDomains: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
    .output(AllowedDomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAnalytics: t.procedure
    .input(
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        columns: z.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        view_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(z.array(AdAccountAnalyticsItemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudienceInsights: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        audience_insight_type: AudienceInsightTypeSchema,
      }),
    )
    .output(AudienceInsightsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudiences: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ownership_type: AudienceOwnershipTypeSchema.default('OWNED').exactOptional(),
        exclude_nca: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(AdAccountsAudienceSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAudiences: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAudiencesAdAccountsShared: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAudiencesBusinessesShared: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudiencesSharedAccounts: t.procedure
    .input(
      z.object({
        audience_id: z.string().regex(/^\d+$/).max(18),
        account_type: AudienceAccountTypeSchema.default('AD_ACCOUNT'),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(SharedAudienceAccountSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudiencesAudienceId: t.procedure
    .input(
      z.object({
        audience_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(AdAccountsAudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAudiencesAudienceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdBidFloor: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownload: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        billing_invoice_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(BillingInvoiceDownloadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBillingInvoices: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBillingProfiles: t.procedure
    .input(
      z.object({
        is_active: z.boolean(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(BillingProfilesResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdBulkDownload: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdBulkUpsert: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        create: BulkUpsertRequestCreateSchema.exactOptional(),
        update: BulkUpsertRequestUpdateSchema.exactOptional(),
      }),
    )
    .output(BulkUpsertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBulkBulkRequestId: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bulk_request_id: z.string(),
        include_details: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(BulkJobDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignAdPreview: t.procedure
    .input(
      z.object({
        ad_group_ids: z.array(AdGroupIdTypeSchema).min(1).max(250),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(z.array(CampaignAdPreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCampaignAdPreview: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: z.array(CampaignAdPreviewCreateItemSchema),
      }),
    )
    .output(
      z.array(
        z.object({
          data: z
            .xor([CampaignAdPreviewSchema, z.object({ exceptions: PinterestLibErrorSchema })])
            .meta({
              description: 'Created/updated resource on success or error details on failure',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdCampaignAdPreview: t.procedure
    .input(
      z.object({
        ad_group_ids: z.array(AdGroupIdTypeSchema).min(1).max(250),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(
      z.array(z.object({ status: z.xor([PinterestLibStatus204Schema, PinterestLibErrorSchema]) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaigns: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        campaign_ids: z.array(CampaignIdTypeSchema).min(1).max(250).exactOptional(),
        entity_statuses: z.array(EntityStatusSchema).default(['ACTIVE', 'PAUSED']).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(CampaignSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCampaigns: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: CampaignBatchCreateRequestSchema,
      }),
    )
    .output(CampaignBatchWriteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdCampaigns: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: CampaignBatchUpdateRequestSchema,
      }),
    )
    .output(CampaignBatchWriteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignsAnalytics: t.procedure
    .input(
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        campaign_ids: z.array(CampaignIdRequiredTypeSchema).min(1).max(250),
        columns: z.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        view_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        aggregate_report_rows: z.boolean().default(false).exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(z.array(CampaignsAnalyticsMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCampaignsDeliveryEstimates: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: CampaignDeliveryEstimatesCampaignRequestSchema,
      }),
    )
    .output(CampaignDeliveryEstimatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignsTargetingAnalytics: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        campaign_ids: z.array(CampaignIdRequiredTypeSchema).min(1).max(250),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        targeting_types: z.array(AdsAnalyticsCampaignTargetingTypeSchema).min(1).max(14),
        columns: z.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        view_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        attribution_types: z.array(ConversionReportAttributionTypeSchema).max(2).exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignsCampaignId: t.procedure
    .input(
      z.object({
        campaign_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionDeletionRequests: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(ConversionDeletionRequestSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdConversionDeletionRequests: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionDeletionRequestsRequestId: t.procedure
    .input(
      z.object({
        request_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(ConversionDeletionRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdConversionDeletionRequestsRequestId: t.procedure
    .input(
      z.object({
        request_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(ConversionDeletionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionEqs: t.procedure
    .input(
      z.object({
        lookback_period: LookbackPeriodOptionsSchema,
        source_platform: SourcePlatformOptionsSchema.exactOptional(),
        ingestion_source: IngestionSourceOptionsSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(z.array(EventQualityScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdConversionSegments: t.procedure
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
          .meta({
            description: 'Conversion segment name.',
            examples: ['Holiday Campaign Signups'],
          }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentId: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .output(ConversionSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdConversionSegmentsConversionSegmentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTags: t.procedure
    .input(
      z.object({
        filter_deleted: z.boolean().default(false).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(z.object({ items: z.array(ConversionTagSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdConversionTags: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTagsOcpmEligible: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
    .output(ConversionTagsOcpmEligibleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTagsPageVisit: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(ConversionEventResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTagsConversionTagId: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        conversion_tag_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(ConversionTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerLists: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        exclude_nca: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CustomerListSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerLists: t.procedure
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
          .meta({
            description: 'Customer list name.',
            examples: ['The Glengarry Glen Ross leads'],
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerListsCustomerListId: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        customer_list_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(CustomerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdCustomerListsCustomerListId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerListsCustomerListIdUploads: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadId: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        customer_list_id: z.string().regex(/^\d+$/).max(18),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .output(CustomerListUploadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRun: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        customer_list_id: z.string().regex(/^\d+$/).max(18),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .output(CustomerListUploadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerSegments: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        include_sizing: z.boolean().default(false).exactOptional(),
        search_query: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CustomerSegmentSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerSegments: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdCustomerSegments: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdEvents: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        test: z.boolean().exactOptional(),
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
      }),
    )
    .output(ConversionEventsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdInsightsAudiences: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
    .output(z.object({ items: z.array(AudienceDefinitionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdKeywords: t.procedure
    .input(
      z.object({
        campaign_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        ad_group_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        ad_group_ids: z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(250).exactOptional(),
        match_types: z.array(MatchTypeSchema).min(1).max(5).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(KeywordSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdKeywords: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        keywords: z.array(KeywordCreateItemSchema).meta({ description: 'Keywords' }),
        parent_id: z.string().meta({ description: 'Keyword data' }),
      }),
    )
    .output(KeywordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdKeywords: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        keywords: z
          .array(KeywordUpdateItemSchema)
          .meta({ description: 'Keywords' })
          .exactOptional(),
      }),
    )
    .output(KeywordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdKeywordsMetrics: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        country_code: z.string(),
        keywords: z.array(z.string()).min(1).max(2000),
      }),
    )
    .output(KeywordsMetricsArrayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLabels: t.procedure
    .input(
      z.object({
        campaign_ids: z.array(CampaignIdTypeSchema).min(1).max(250).exactOptional(),
        label_ids: z.array(QueryLabelIdsItemsSchema).min(1).max(250).exactOptional(),
        entity_statuses: z
          .array(QueryLabelEntityStatusesItemsSchema)
          .default(['ACTIVE'])
          .exactOptional(),
        label_types: z
          .array(QueryLabelTypesItemsSchema)
          .default(['BRAND', 'CUSTOM'])
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(LabelSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLabels: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        labels: LabelCreateArraySchema,
      }),
    )
    .output(LabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdLabels: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        labels: z
          .array(LabelUpdateItemSchema)
          .meta({ description: 'Labels that you are applying to the campaign.' }),
      }),
    )
    .output(LabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLabelsLabelIdApply: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        label_id: z.string(),
        entity_ids: z.array(z.string()).meta({ description: 'Entity IDs to apply label to.' }),
      }),
    )
    .output(LabeledEntitiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLabelsLabelIdRemove: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        label_id: z.string(),
        entity_ids: z.array(z.string()).meta({ description: 'Entity IDs to apply label to.' }),
      }),
    )
    .output(LabeledEntitiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadForms: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(LeadFormSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadForms: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: LeadFormsCreateBodySchema,
      }),
    )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdLeadForms: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: LeadFormsUpdateBodySchema,
      }),
    )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadFormsLeadFormId: t.procedure
    .input(
      z.object({
        lead_form_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(LeadFormSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadFormsLeadFormIdTest: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadsSubscriptions: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(LeadSubscriptionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadsSubscriptions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        subscription_id: z.string().regex(/^\d+$/),
      }),
    )
    .output(LeadSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        subscription_id: z.string().regex(/^\d+$/),
      }),
    )
    .output(LeadSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadsExport: t.procedure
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
            description:
              'Export leads collected on and after start date (UTC). Format: YYYY-MM-DD.',
            examples: ['2020-12-20'],
          }),
      }),
    )
    .output(LeadsExportsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadsExportLeadsExportId: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        leads_export_id: z.string().regex(/^\d+$/),
      }),
    )
    .output(LeadsExportResponseDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdMmmReports: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), token: z.string() }))
    .output(MMMReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdMmmReports: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        advertiser_ids: z
          .array(z.string())
          .meta({ description: 'Advertiser IDs for multi-advertiser report' })
          .exactOptional(),
        columns: z
          .array(MMMReportingColumnSchema)
          .meta({ description: 'Metric and entity columns' }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdMsotEvents: t.procedure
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
          .meta({
            description: 'View window used for attribution (for example, `1d`, `7d`, `30d`).',
          })
          .exactOptional(),
      }),
    )
    .output(ConversionMSOTEventsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdOrderLines: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(OrderLineSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdOrderLinesOrderLineId: t.procedure
    .input(
      z.object({
        order_line_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(OrderLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPinsAnalytics: t.procedure
    .input(
      z.object({
        campaign_id: z.string().regex(/^\d+$/).max(18),
        pin_ids: z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(100),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        columns: z.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        view_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(z.array(AdPinAnalyticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdProductGroupPromotions: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        product_group_promotion_ids: z
          .array(PinterestLibIntegerFormatTypeSchema)
          .min(1)
          .max(250)
          .exactOptional(),
        entity_statuses: z.array(EntityStatusSchema).default(['ACTIVE', 'PAUSED']).exactOptional(),
        ad_group_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(ProductGroupPromotionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdProductGroupPromotions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdProductGroupPromotions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionId: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        product_group_promotion_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(ProductGroupPromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdProductGroupsAnalytics: t.procedure
    .input(
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        product_group_ids: z.array(ProductGroupIdTypeSchema).min(1).max(250),
        columns: z.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        view_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(z.array(ProductGroupAnalyticsItemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPromotionAppliedEntities: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        promotion_ids: z.array(z.string()).min(1).max(50),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AdGroupSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPromotions: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(PromotionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdPromotions: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: PromotionCreateBatchSchema,
      }),
    )
    .output(PromotionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdPromotions: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: PromotionUpdateBatchSchema,
      }),
    )
    .output(PromotionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPromotionsPromotionId: t.procedure
    .input(
      z.object({
        promotion_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(PromotionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdPromotionsPromotionId: t.procedure
    .input(
      z.object({
        promotion_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(PromotionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPublisherBlocklists: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
    .output(PublisherBlocklistFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdPublisherBlocklists: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdReports: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), token: z.string() }))
    .output(AdsAnalyticsGetAsyncResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdReports: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdReportsBrandCategorySku: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), token: z.string() }))
    .output(ConversionProductReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdReportsBrandCategorySku: t.procedure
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
        conversion_product_attribution_type: ConversionProductAttributionTypeSchema.default(
          'DEFAULT',
        )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdSandbox: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSchedules: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        schedule_statuses: z.array(ScheduleStatusSchema).exactOptional(),
        schedule_type: ScheduleTypeSchema.exactOptional(),
        entity_ids: z.array(EntityIdSchema).min(1),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(ScheduleSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdSchedules: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: z.array(ScheduleCreateSchema),
      }),
    )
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
            .meta({
              description: 'Created/updated resource on success or error details on failure',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdSchedules: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        body: z.array(ScheduleBatchUpdateSchema),
      }),
    )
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
            .meta({
              description: 'Created/updated resource on success or error details on failure',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioAccounts: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
    .output(SSIOAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdSsioInsertionOrders: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        accepted_terms_id: z.string().meta({ description: 'The SFDC id for the terms' }),
        accepted_terms_time: z
          .int()
          .meta({
            description: 'The UTC timestamp (to the nearest sec) of when terms were accepted',
          })
          .exactOptional(),
        agency_link: z.string().meta({ description: 'URL link for agency' }).exactOptional(),
        billing_contact_email: z.string().meta({ description: 'The billing contact email' }),
        billing_contact_firstname: z
          .string()
          .meta({ description: 'The billing contact first name' }),
        billing_contact_lastname: z.string().meta({ description: 'The billing contact last name' }),
        billto_billing_address_id: z
          .string()
          .meta({ description: 'The bill-to billing address id' }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdSsioInsertionOrders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioInsertionOrdersStatus: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(SSIOInsertionOrderStatusSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatus: t.procedure
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), pin_order_id: z.string() }))
    .output(SSIOInsertionOrderStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioOrderLines: t.procedure
    .input(
      z.object({
        pin_order_id: z.string().exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(SSIOOrderLineSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTargetingAnalytics: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        targeting_types: z.array(AdsAnalyticsAccountTargetingTypeSchema).min(1).max(15),
        columns: z.array(ReportingColumnSyncSchema),
        granularity: GranularitySchema,
        click_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        engagement_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(30)
          .exactOptional(),
        view_window_days: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(7),
            z.literal(14),
            z.literal(30),
            z.literal(60),
          ])
          .default(1)
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        attribution_types: z.array(ConversionReportAttributionTypeSchema).max(2).exactOptional(),
        reporting_timezone: ReportingTimeZoneSchema.exactOptional(),
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTargetingTemplates: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        include_sizing: z.boolean().default(false).exactOptional(),
        search_query: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(TargetingTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdTargetingTemplates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdTargetingTemplates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTemplates: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(AccountTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdTemplatesTemplateIdReports: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTermsOfService: t.procedure
    .input(
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        include_html: z.boolean().default(false).exactOptional(),
        tos_type: z.string().exactOptional(),
      }),
    )
    .output(TermsOfServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
