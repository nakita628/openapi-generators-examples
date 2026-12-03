import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_shared_accounts: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(AdAccountSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(AdAccountCreateSchema))
    .output(Schema.toStandardSchemaV1(AdAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsEntityHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          entity_id: Schema.String,
          entity_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          start_time: Schema.Number.check(Schema.isInt()),
          end_time: Schema.Number.check(Schema.isInt()),
          user_id_filter: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          field_filters: Schema.optionalKey(Schema.Array(Schema.String)),
          advertiser_id: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(OrderSchema),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(EntityHistorySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAbTests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(AbTestSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAbTests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: Schema.Array(AbTestCreateSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              data: Schema.optionalKey(AbTestSchema),
              exceptions: Schema.optionalKey(Schema.Array(PinterestLibBatchItemExceptionSchema)),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAbTests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: Schema.Array(AbTestBatchUpdateSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              data: Schema.optionalKey(AbTestSchema),
              exceptions: Schema.optionalKey(Schema.Array(PinterestLibBatchItemExceptionSchema)),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAbTestsAbTestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ab_test_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AbTestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          campaign_ids: Schema.optionalKey(
            Schema.Array(CampaignIdTypeSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(250),
            ),
          ),
          ad_group_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(250),
            ),
          ),
          entity_statuses: Schema.Array(EntityStatusSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['ACTIVE', 'PAUSED'])),
          ),
          translate_interests_to_names: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(AdGroupSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: AdGroupBatchCreateRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              data: Schema.optionalKey(AdGroupBatchResponseDataSchema),
              exceptions: Schema.optionalKey(Schema.Array(PinterestLibBatchItemExceptionSchema)),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: AdGroupBatchUpdateRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              data: Schema.optionalKey(AdGroupBatchResponseDataSchema),
              exceptions: Schema.optionalKey(Schema.Array(PinterestLibBatchItemExceptionSchema)),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          ad_group_ids: Schema.Array(AdGroupIdTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(250),
          ),
          columns: Schema.Array(ReportingColumnSyncSchema),
          granularity: GranularitySchema,
          click_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          engagement_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          view_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          aggregate_report_rows: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AdGroupsAnalyticsMetricsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdGroupsAudienceSizing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          auto_targeting_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Enable auto-targeting for ad group. Default value is True. Also known as [Pinterest Performance+ targeting](https://help.pinterest.com/en/business/article/performance-plus-targeting).',
          }),
          creative_types: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AdGroupAudienceSizingCreativeTypesSchema)).annotate({
              description:
                'Pin creative types filter. **Note:** SHOP_THE_PIN has been deprecated. Please use COLLECTION instead.',
            }),
          ),
          intended_promotion_type: Schema.optionalKey(
            IntendedPromotionTypeSchema.annotate({
              description:
                'The creative source for ads. Required when objective_type is SALES or CONSIDERATION.',
            }),
          ),
          keywords: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AdGroupAudienceSizingKeywordSchema)).annotate({
              description:
                'Array of keyword objects. If the keywords field is missing, all keywords will be targeted.',
            }),
          ),
          objective_type: Schema.optionalKey(
            DeliveryEstimateObjectiveTypeSchema.annotate({
              description: 'Campaign objective type. Affects how audience size is calculated.',
            }),
          ),
          placement_group: AdgroupPlacementGroupTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ).annotate({ description: '[Placement group](/docs/redoc/#section/Placement-group).' }),
          product_group_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(AdGroupAudienceSizingProductGroupIdSchema)).annotate({
              description:
                'Targeted product group IDs. **Note:** This can only be combined with shopping/catalog sales campaigns. For more information, [click here](https://help.pinterest.com/en/business/article/shopping-ads#section-14571). SHOPPING_RETARGETING must be included in targeting_spec object or this field will be ignored.',
            }),
          ),
          targeting_spec: Schema.optionalKey(PlanningTargetingSpecSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdGroupAudienceSizingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsTargetingAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_ids: Schema.Array(AdGroupIdTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(250),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          targeting_types: Schema.Array(AdsAnalyticsAdGroupTargetingTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(14),
          ),
          columns: Schema.Array(ReportingColumnSyncSchema),
          granularity: GranularitySchema,
          click_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          engagement_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          view_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          attribution_types: Schema.optionalKey(
            Schema.Array(ConversionReportAttributionTypeSchema).check(Schema.isMaxLength(2)),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
          sort_columns: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(2)),
          ),
          sort_ascending: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'The request_id returned from the GET uploads endpoint.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicTitlesProcessCSVSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicTitlesDownloadCSVSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicTitlesGetStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicTitlesUploadURLSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublisherBlocklistFieldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          excluded_app_bundles: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(1000))
              .annotate({
                description:
                  'Mobile app bundle IDs excluded from offsite ad delivery. Omit this field to leave the blocklist unchanged, or send an empty array to clear it.',
                jsonSchemaExamples: [['com.example.app', 'com.news.app']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublisherBlocklistFieldsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdPreviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: AdPreviewRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdPreviewURLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          campaign_ids: Schema.optionalKey(
            Schema.Array(CampaignIdTypeSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(250),
            ),
          ),
          ad_group_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(250),
            ),
          ),
          ad_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(250),
            ),
          ),
          entity_statuses: Schema.Array(EntityStatusSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['ACTIVE', 'PAUSED'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(AdSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: AdBatchCreateRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdBatchWriteResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: AdBatchUpdateRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdBatchWriteResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_ids: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          ad_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(250),
            ),
          ),
          columns: Schema.Array(ReportingColumnSyncSchema),
          granularity: GranularitySchema,
          click_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          engagement_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          view_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          campaign_ids: Schema.optionalKey(
            Schema.Array(CampaignIdTypeSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(250),
            ),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AdsAnalyticsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsTargetingAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_ids: Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(250),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          targeting_types: Schema.Array(AdsAnalyticsAdTargetingTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(14),
          ),
          columns: Schema.Array(ReportingColumnSyncSchema),
          granularity: GranularitySchema,
          click_window_days: ConversionAttributionWindowDaysSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          engagement_window_days: ConversionAttributionWindowDaysSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          view_window_days: ConversionAttributionWindowDaysSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          conversion_report_time: ConversionReportTimeTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          attribution_types: Schema.optionalKey(
            Schema.Array(ConversionReportAttributionTypeSchema).check(Schema.isMaxLength(2)),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
          sort_columns: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(2)),
          ),
          sort_ascending: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsAdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdsCreditDiscounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(AdsCreditDiscountsResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdsCreditRedeem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          offerCodeHash: Schema.String.check(Schema.isPattern(/^[a-z0-9]*$/)).annotate({
            description: 'Takes in a SHA256 hash of the offerCode.',
            jsonSchemaExamples: [
              '138e9e0ff7e38cf511b880975eb574c09aa9d5e1657590ab0431040da68caa67',
            ],
          }),
          validateOnly: Schema.Boolean.annotate({
            description:
              'If true, only validate if we can redeem offer code. Otherwise it will actually apply the offer code to the account',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdsCreditRedeemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ items: Schema.Array(AdvertiserDefinedEventSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          items: Schema.Array(AdvertiserDefinedEventInputSchema)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'List of advertiser defined events to create or update' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ items: Schema.Array(AdvertiserDefinedEventProcessingRecordSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          event_names: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ items: Schema.Array(AdvertiserDefinedEventProcessingRecordSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAdvertiserDefinedEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          items: Schema.Array(AdvertiserDefinedEventInputSchema)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'List of advertiser defined events to create or update' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ items: Schema.Array(AdvertiserDefinedEventProcessingRecordSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAllowedDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllowedDomainsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          columns: Schema.Array(ReportingColumnSyncSchema),
          granularity: GranularitySchema,
          click_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          engagement_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          view_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AdAccountAnalyticsItemsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudienceInsights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          audience_insight_type: AudienceInsightTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudienceInsightsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudiences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ownership_type: AudienceOwnershipTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('OWNED')),
          ),
          exclude_nca: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(AdAccountsAudienceSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdAudiences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          audience_type: Schema.optionalKey(
            AudienceTypeSchema.annotate({
              description:
                '[Audience types](/docs/reference/glossary/#Audience Types): ACTALIKE, ENGAGEMENT, CUSTOMER_LIST and VISITOR',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Audience description.' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Audience name.' })),
          rule: Schema.optionalKey(AdAccountsAudienceRuleSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdAccountsAudienceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAudiencesAdAccountsShared: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          audience_id: PinterestLibIntegerFormatTypeSchema.annotate({
            description: 'Unique identifier of an audience',
            jsonSchemaExamples: ['2542621871096'],
          }),
          operation_type: OperationTypeSchema,
          recipient_account_ids: Schema.Array(PinterestLibIntegerFormatTypeSchema).annotate({
            description:
              'Ad account IDs to share with or revoke from (request) / that received the audience (response).',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdAccountToAdAccountSharedAudienceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAudiencesBusinessesShared: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          audience_id: PinterestLibIntegerFormatTypeSchema.annotate({
            description: 'Unique identifier of an audience',
            jsonSchemaExamples: ['2542621871096'],
          }),
          operation_type: OperationTypeSchema,
          recipient_business_ids: Schema.Array(PinterestLibIntegerFormatTypeSchema).annotate({
            description:
              'Business IDs to share with or revoke from (request) / that received the audience (response).',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdAccountToBusinessSharedAudienceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudiencesSharedAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          account_type: AudienceAccountTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('AD_ACCOUNT')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(SharedAudienceAccountSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdAudiencesAudienceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdAccountsAudienceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdAudiencesAudienceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          audience_type: Schema.optionalKey(
            AudienceTypeSchema.annotate({
              description:
                '[Audience types](/docs/reference/glossary/#Audience Types): ACTALIKE, ENGAGEMENT, CUSTOMER_LIST and VISITOR',
            }),
          ),
          category: Schema.optionalKey(
            Schema.String.annotate({ description: 'Audience category.' }),
          ),
          data_source: Schema.optionalKey(
            PinnerListDataSourceSchema.annotate({ description: 'Audience data source.' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Audience description.' }),
          ),
          geography: Schema.optionalKey(
            Schema.Array(CountrySchema).annotate({
              description: 'Audience geography as ISO 3166-1 alpha-2 country codes.',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Audience name.' })),
          operation_type: Schema.optionalKey(
            AudienceUpdateOperationTypeSchema.annotate({
              description:
                'Audience operation type (update or remove). Only valid in update request body.',
            }),
          ),
          refresh_cadence: Schema.optionalKey(
            PinnerListRefreshCadenceSchema.annotate({ description: 'Audience refresh cadence.' }),
          ),
          rule: Schema.optionalKey(AdAccountsAudienceRuleSchema),
          vertical: Schema.optionalKey(
            PinnerListVerticalSchema.annotate({ description: 'Audience vertical.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdAccountsAudienceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdBidFloor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bid_floor_specs: Schema.Array(BidFloorSpecSchema).annotate({
            description: 'List of bid floor specifications.',
          }),
          targeting_spec: Schema.optionalKey(
            TargetingSpecOptimalSchema.annotate({
              description:
                'Ad group targeting specification defining the ad group target audience.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BidFloorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          billing_invoice_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingInvoiceDownloadResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBillingInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          sort: Schema.optionalKey(BillingInvoiceSortFieldSchema),
          status: Schema.optionalKey(BillingInvoiceStatusSchema),
          document_type: Schema.optionalKey(BillingInvoiceDocumentTypeSchema),
          start_due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end_due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(BillingInvoiceSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBillingProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_active: Schema.Boolean,
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(BillingProfilesResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdBulkDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          campaign_filter: Schema.optionalKey(BulkDownloadCampaignFilterSchema),
          entity_ids: Schema.optionalKey(
            Schema.Array(BulkDownloadEntityIdsItemsSchema).annotate({
              description:
                'All entities specified by these IDs as well as their children and grandchildren will be downloaded if the entity type is one of the types requested to be downloaded.',
            }),
          ),
          entity_types: Schema.optionalKey(
            Schema.Array(BulkEntityTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(6))
              .annotate({
                description:
                  'All entity types specified will be downloaded. Fewer types result in faster downloads.',
                jsonSchemaExamples: [['CAMPAIGN', 'AD_GROUP']],
              }),
          ),
          output_format: BulkOutputFormatSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('JSON')),
          ),
          updated_since: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
              description:
                'Unix UTC timestamp to retrieve all entities that have changed since this time.',
              jsonSchemaExamples: ['1622848072'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkDownloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdBulkUpsert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          create: Schema.optionalKey(BulkUpsertRequestCreateSchema),
          update: Schema.optionalKey(BulkUpsertRequestUpdateSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkUpsertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdBulkBulkRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bulk_request_id: Schema.String,
          include_details: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkJobDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignAdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_ids: Schema.Array(AdGroupIdTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(250),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CampaignAdPreviewSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCampaignAdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: Schema.Array(CampaignAdPreviewCreateItemSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            data: Schema.Union([
              CampaignAdPreviewSchema,
              Schema.Struct({ exceptions: PinterestLibErrorSchema }),
            ]).annotate({
              description: 'Created/updated resource on success or error details on failure',
            }),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdCampaignAdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_ids: Schema.Array(AdGroupIdTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(250),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            status: Schema.Union([PinterestLibStatus204Schema, PinterestLibErrorSchema]),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          campaign_ids: Schema.optionalKey(
            Schema.Array(CampaignIdTypeSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(250),
            ),
          ),
          entity_statuses: Schema.Array(EntityStatusSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['ACTIVE', 'PAUSED'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(CampaignSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: CampaignBatchCreateRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignBatchWriteResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: CampaignBatchUpdateRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignBatchWriteResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignsAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          campaign_ids: Schema.Array(CampaignIdRequiredTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(250),
          ),
          columns: Schema.Array(ReportingColumnSyncSchema),
          granularity: GranularitySchema,
          click_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          engagement_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          view_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          aggregate_report_rows: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CampaignsAnalyticsMetricsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCampaignsDeliveryEstimates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: CampaignDeliveryEstimatesCampaignRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignDeliveryEstimatesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignsTargetingAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          campaign_ids: Schema.Array(CampaignIdRequiredTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(250),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          targeting_types: Schema.Array(AdsAnalyticsCampaignTargetingTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(14),
          ),
          columns: Schema.Array(ReportingColumnSyncSchema),
          granularity: GranularitySchema,
          click_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          engagement_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          view_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          attribution_types: Schema.optionalKey(
            Schema.Array(ConversionReportAttributionTypeSchema).check(Schema.isMaxLength(2)),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCampaignsCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionDeletionRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(ConversionDeletionRequestSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdConversionDeletionRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          deletion_targets: ConversionDeletionRequestTargetsSchema.annotate({
            description:
              'Object containing the targets of the conversion deletion request. Users can be identified with user_emails, epiks, or both within the same request.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionDeletionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionDeletionRequestsRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionDeletionRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdConversionDeletionRequestsRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionDeletionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionEqs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lookback_period: LookbackPeriodOptionsSchema,
          source_platform: Schema.optionalKey(SourcePlatformOptionsSchema),
          ingestion_source: Schema.optionalKey(IngestionSourceOptionsSchema),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventQualityScoreSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdConversionSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          catalog_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
              description:
                'ID of the catalog. If provided, `filters` is required. At least one of `catalog_id` or `product_ids` must be provided.',
              jsonSchemaExamples: ['4836859046874'],
            }),
          ),
          conversion_types: Schema.Array(ConversionSegmentConversionTypeSchema).annotate({
            description: 'Conversion segment types.',
            jsonSchemaExamples: [['SIGNUP', 'PAGE_VISIT']],
          }),
          filters: Schema.optionalKey(
            ConversionSegmentFiltersSchema.annotate({
              description: 'Product filters that select catalog items for this conversion segment.',
              jsonSchemaExamples: [
                {
                  operator: 'ALL',
                  conditions: [{ field: 'BRAND', operator: 'IS', values: ['Nike'] }],
                },
              ],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Conversion segment name.',
            jsonSchemaExamples: ['Holiday Campaign Signups'],
          }),
          product_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(200))
              .annotate({
                description:
                  'List of product IDs. At least one of `product_ids` or `catalog_id` must be provided.',
                jsonSchemaExamples: [['3486', '1580842']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionSegmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionSegmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdConversionSegmentsConversionSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
          catalog_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
              description:
                'ID of the catalog. If provided, `filters` is required. At least one of `catalog_id` or `product_ids` must be provided.',
              jsonSchemaExamples: ['4836859046874'],
            }),
          ),
          conversion_types: Schema.optionalKey(
            Schema.Array(ConversionSegmentConversionTypeSchema).annotate({
              description: 'Conversion segment types.',
              jsonSchemaExamples: [['SIGNUP', 'PAGE_VISIT']],
            }),
          ),
          filters: Schema.optionalKey(
            ConversionSegmentFiltersUpdateSchema.annotate({
              description: 'Product filters that select catalog items for this conversion segment.',
              jsonSchemaExamples: [
                {
                  operator: 'ALL',
                  conditions: [{ field: 'BRAND', operator: 'IS', values: ['Nike'] }],
                },
              ],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Conversion segment name.',
              jsonSchemaExamples: ['Holiday Campaign Signups'],
            }),
          ),
          product_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(200))
              .annotate({
                description:
                  'List of product IDs. At least one of `product_ids` or `catalog_id` must be provided.',
                jsonSchemaExamples: [['3486', '1580842']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionSegmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter_deleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ items: Schema.Array(ConversionTagSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdConversionTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          aem_db_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether Automatic Enhanced Match birthdate is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            }),
          ),
          aem_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether Automatic Enhanced Match email is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            }),
          ),
          aem_external_id_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether Automatic Enhanced Match external ID is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            }),
          ),
          aem_fnln_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether Automatic Enhanced Match name is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            }),
          ),
          aem_ge_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether Automatic Enhanced Match gender is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            }),
          ),
          aem_loc_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether Automatic Enhanced Match location is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            }),
          ),
          aem_ph_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether Automatic Enhanced Match phone is enabled. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for more information.',
            }),
          ),
          aem_product_metadata_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether Automatic Enhanced Match product metadata is enabled. Product metadata may include details such as product ID, product category, order value, and order ID. See [Enhanced match](https://help.pinterest.com/en/business/article/enhanced-match) for the current list and more information.',
            }),
          ),
          md_frequency: Schema.NullOr(Schema.Number)
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Metadata ingestion frequency.', jsonSchemaExamples: [0.6] }),
          name: Schema.String.annotate({
            description: 'Conversion tag name.',
            jsonSchemaExamples: ['download_picture'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTagsOcpmEligible: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionTagsOcpmEligibleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTagsPageVisit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(ConversionEventResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdConversionTagsConversionTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          conversion_tag_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          exclude_nca: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(CustomerListSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          is_nca: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the list was uploaded for new customer acquisition (expanded matching). Immutable after creation.',
            }),
          ),
          list_type: UserListTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('EMAIL')),
          ).annotate({ description: 'Type of customer list (e.g., EMAIL, IDFA, MAID).' }),
          name: Schema.String.annotate({
            description: 'Customer list name.',
            jsonSchemaExamples: ['The Glengarry Glen Ross leads'],
          }),
          records: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Records list. Can be any combination of emails, MAIDs, or IDFAs. Emails must be lowercase and can be plain text or hashed using SHA1, SHA256, or MD5. MAIDs and IDFAs must be hashed with SHA1, SHA256, or MD5.\n\nProvide exactly one of `records` or `records_v2`.',
              jsonSchemaExamples: ['email1@pinterest.com,email2@pinterest.com,..<more records>'],
            }),
          ),
          records_v2: Schema.optionalKey(
            Schema.Array(CustomerListRecordRowSchema).annotate({
              description:
                '[**Restricted**](/docs/getting-started/using-beta-and-restricted-features/)\n \nMulti-field record format. Array of objects with optional `email`, `maid`, `ip_address`, `user_agent`, `external_id`, `hashed_pinner_id`, `hashed_phone_number`, and `liveramp_envelope` per row. \n\nProvide exactly one of `records` or `records_v2`. \n\nThis parameter is supported only if `is_nca` is set to `true`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerListsCustomerListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdCustomerListsCustomerListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          operation_type: UserListOperationTypeSchema.annotate({
            description:
              'Customer list update operation type (add or remove). Only valid in update request body.',
          }),
          records: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Records list. Can be any combination of emails, MAIDs, or IDFAs. Emails must be lowercase and can be plain text or hashed using SHA1, SHA256, or MD5. MAIDs and IDFAs must be hashed with SHA1, SHA256, or MD5.\n\nProvide exactly one of `records` or `records_v2`.',
              jsonSchemaExamples: ['email1@pinterest.com,email2@pinterest.com,..<more records>'],
            }),
          ),
          records_v2: Schema.optionalKey(
            Schema.Array(CustomerListRecordRowSchema).annotate({
              description:
                '[**Restricted**](/docs/getting-started/using-beta-and-restricted-features/)\n \nMulti-field record format. Array of objects with optional `email`, `maid`, `ip_address`, `user_agent`, `external_id`, `hashed_pinner_id`, `hashed_phone_number`, and `liveramp_envelope` per row. \n\nProvide exactly one of `records` or `records_v2`. \n\nThis parameter is supported only if `is_nca` is set to `true`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerListsCustomerListIdUploads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          operation: UserListOperationTypeSchema,
          total_parts: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10),
          ).annotate({
            description: 'Number of parts to upload the file in.',
            jsonSchemaExamples: [2],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerListUploadCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerListUploadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerListUploadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdCustomerSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          include_sizing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          search_query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(CustomerSegmentSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdCustomerSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          audience_ids: Schema.Array(Schema.String).annotate({
            description: 'Audience IDs included in the customer segment.',
          }),
          name: Schema.String.annotate({ description: 'Customer segment name.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerSegmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdCustomerSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          audience_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Audience IDs to update the customer segment to. Only applicable for UPDATE operations.',
            }),
          ),
          id: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
            description: 'Customer segment ID.',
          }),
          operation_type: AudienceUpdateOperationTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          test: Schema.optionalKey(Schema.Boolean),
          data: Schema.Array(ConversionEventsDataItemsSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
            .annotate({
              description: 'A list of events (one or more) encapsulated by a data object.',
              jsonSchemaExamples: [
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionEventsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdInsightsAudiences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ items: Schema.Array(AudienceDefinitionSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdKeywords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          ad_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          ad_group_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(250),
            ),
          ),
          match_types: Schema.optionalKey(
            Schema.Array(MatchTypeSchema).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(KeywordSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdKeywords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          keywords: Schema.Array(KeywordCreateItemSchema).annotate({ description: 'Keywords' }),
          parent_id: Schema.String.annotate({ description: 'Keyword data' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeywordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdKeywords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          keywords: Schema.optionalKey(
            Schema.Array(KeywordUpdateItemSchema).annotate({ description: 'Keywords' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeywordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdKeywordsMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          country_code: Schema.String,
          keywords: Schema.Array(Schema.String).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(2000),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeywordsMetricsArrayResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_ids: Schema.optionalKey(
            Schema.Array(CampaignIdTypeSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(250),
            ),
          ),
          label_ids: Schema.optionalKey(
            Schema.Array(QueryLabelIdsItemsSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(250),
            ),
          ),
          entity_statuses: Schema.Array(QueryLabelEntityStatusesItemsSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['ACTIVE'])),
          ),
          label_types: Schema.Array(QueryLabelTypesItemsSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['BRAND', 'CUSTOM'])),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(LabelSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          labels: LabelCreateArraySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          labels: Schema.Array(LabelUpdateItemSchema).annotate({
            description: 'Labels that you are applying to the campaign.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLabelsLabelIdApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          label_id: Schema.String,
          entity_ids: Schema.Array(Schema.String).annotate({
            description: 'Entity IDs to apply label to.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabeledEntitiesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLabelsLabelIdRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          label_id: Schema.String,
          entity_ids: Schema.Array(Schema.String).annotate({
            description: 'Entity IDs to apply label to.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabeledEntitiesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadForms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(LeadFormSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadForms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: LeadFormsCreateBodySchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              data: Schema.optionalKey(LeadFormSchema),
              exceptions: Schema.optionalKey(Schema.Array(PinterestLibBatchItemExceptionSchema)),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdLeadForms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: LeadFormsUpdateBodySchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              data: Schema.optionalKey(LeadFormSchema),
              exceptions: Schema.optionalKey(Schema.Array(PinterestLibBatchItemExceptionSchema)),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadFormsLeadFormId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lead_form_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeadFormSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadFormsLeadFormIdTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          lead_form_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          answers: Schema.Array(Schema.String).annotate({
            description: 'Test lead answers. Should follow the creation order.',
            jsonSchemaExamples: [['John', 'Doe', 'abc@email.com', '987654321']],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeadFormTestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadsSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(LeadSubscriptionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadsSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          partner_access_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Partner access token. Only for clients that requires authentication. We recommend to avoid this param.',
            }),
          ),
          partner_metadata: Schema.optionalKey(
            PartnerMetadataSchema.annotate({
              description:
                'Partner metadata. Only for clients that requires special handling. We recommend to avoid this param.',
            }),
          ),
          partner_refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Partner refresh token. Only for clients that requires authentication. We recommend to avoid this param.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeadSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          subscription_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeadSubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          subscription_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeadSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdLeadsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_id: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
            description: 'ID for the ad collecting leads.',
            jsonSchemaExamples: ['687201361754'],
          }),
          end_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
            description: 'Export leads collected on and before end date (UTC). Format: YYYY-MM-DD.',
            jsonSchemaExamples: ['2020-12-20'],
          }),
          start_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
            description:
              'Export leads collected on and after start date (UTC). Format: YYYY-MM-DD.',
            jsonSchemaExamples: ['2020-12-20'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeadsExportsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdLeadsExportLeadsExportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          leads_export_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeadsExportResponseDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdMmmReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          token: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MMMReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdMmmReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          advertiser_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Advertiser IDs for multi-advertiser report',
            }),
          ),
          columns: Schema.Array(MMMReportingColumnSchema).annotate({
            description: 'Metric and entity columns',
          }),
          countries: Schema.optionalKey(
            Schema.Array(TargetingAdvertiserCountrySchema).annotate({
              description: 'A List of countries for filtering',
            }),
          ),
          custom_column_ids: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(20))
              .annotate({ description: 'List of custom column IDs' }),
          ),
          end_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
            description: 'Metric report end date (UTC). Format: YYYY-MM-DD',
            jsonSchemaExamples: ['2020-12-20'],
          }),
          granularity: MMMReportGranularitySchema.annotate({
            description:
              '  DAY - metrics are broken down daily.\n\n  WEEK - metrics are broken down weekly.',
          }),
          level: MMMReportLevelSchema.annotate({ description: 'Level of the report' }),
          report_name: Schema.String.annotate({
            description: 'Name of the Marketing Mix Modeling (MMM) report',
          }),
          start_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
            description: 'Metric report start date (UTC). Format: YYYY-MM-DD',
            jsonSchemaExamples: ['2020-12-20'],
          }),
          targeting_types: Schema.Array(MMMReportingTargetingTypeSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(7))
            .annotate({ description: 'List of targeting types', jsonSchemaExamples: [['GENDER']] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MMMReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdMsotEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          action_timestamps: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description:
                'Timestamp(s) when the ad action(s) happened. Unix timestamp in seconds.',
              jsonSchemaExamples: [[1451410040]],
            }),
          ),
          ad_group_id: PinterestLibIntegerFormatTypeSchema.annotate({
            description: 'The ID of the ad group that was attributed to the conversion event.',
            jsonSchemaExamples: ['2680060704746'],
          }),
          attribution_model: Schema.optionalKey(
            AttributionModelSchema.annotate({
              description: 'The attribution model used to attribute the conversion event.',
              jsonSchemaExamples: ['multi_touch'],
            }),
          ),
          attribution_scope: Schema.optionalKey(
            AttributionScopeSchema.annotate({
              description: 'Ad event type.',
              jsonSchemaExamples: ['click'],
            }),
          ),
          attribution_score: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(1)).annotate({
              description:
                'Credit given to the attributed ad actions. Allowed values are > 0 and <= 1.',
              jsonSchemaExamples: [0.5],
            }),
          ),
          campaign_id: Schema.optionalKey(
            PinterestLibIntegerFormatTypeSchema.annotate({
              description: 'The ID of the campaign that was attributed to the conversion event.',
              jsonSchemaExamples: ['626736533506'],
            }),
          ),
          click_window: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Click window used for attribution (for example, `1d`, `7d`, `30d`, `lifetime`).',
            }),
          ),
          currency: Schema.optionalKey(
            CurrencySchema.annotate({
              description:
                'Currency code for the `value` field, required if `value` is present. Currency Codes should be in ISO 4217 standard.',
            }),
          ),
          event_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'A unique id string that identifies this event. If you are already sending us events through Conversions API,\nthen this id should match the event_id sent through Conversions API.',
            jsonSchemaExamples: ['eventId0001'],
          }),
          event_name: MsotEventNameSchema.annotate({
            description: 'Type of user event.',
            jsonSchemaExamples: ['add_to_cart'],
          }),
          event_timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'The time when the event occurred. Unix timestamp in seconds.',
              jsonSchemaExamples: [1451431341],
            }),
          total_event_touchpoints: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'Total number of ad events including other non-Pinterest ad platforms.',
              jsonSchemaExamples: [2],
            }),
          ),
          total_events: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'Deprecated: use `total_events_fractional` instead to avoid rounding errors.\nTotal number of conversion events that are reported in one API call.\n\nIf you are sending one API request for one attributed conversion event then this value should be 1.\nIf you are sending multiple attributed conversion events in one API request then this value should be\nthe total number of attributed conversion events in the request.',
              jsonSchemaExamples: [2],
              jsonSchemaDeprecated: true,
            }),
          ),
          total_events_fractional: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThan(0)).annotate({
              description:
                'Total number of conversion events that are reported in one API call. Use this field instead of\n`total_events` to send precise fractional values.\n\nIf you are sending one API request for one attributed conversion event with full credit, this value should be 1.0.\nFor partial attribution, send the exact fractional value (e.g., 0.5 for half credit).',
            }),
          ),
          value: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Order value of the conversion event. Required if `event_name` is `add_to_cart` or `checkout`.',
              jsonSchemaExamples: [123.45],
            }),
          ),
          view_window: Schema.optionalKey(
            Schema.String.annotate({
              description: 'View window used for attribution (for example, `1d`, `7d`, `30d`).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionMSOTEventsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdOrderLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(OrderLineSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdOrderLinesOrderLineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_line_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderLineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPinsAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          pin_ids: Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          columns: Schema.Array(ReportingColumnSyncSchema),
          granularity: GranularitySchema,
          click_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          engagement_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          view_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AdPinAnalyticsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdProductGroupPromotions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          product_group_promotion_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(250),
            ),
          ),
          entity_statuses: Schema.Array(EntityStatusSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['ACTIVE', 'PAUSED'])),
          ),
          ad_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(ProductGroupPromotionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdProductGroupPromotions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(Schema.isPattern(/^(AG)?\d+$/)).annotate({
            description: 'ID of the ad group the product group promotion belongs to.',
            jsonSchemaExamples: ['2680059592705'],
          }),
          product_group_promotion: Schema.Array(ProductGroupPromotionSchema).annotate({
            description: 'List of product group promotions to create or update.',
            jsonSchemaExamples: [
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductGroupPromotionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdProductGroupPromotions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_id: Schema.String.check(Schema.isPattern(/^(AG)?\d+$/)).annotate({
            description: 'ID of the ad group the product group promotion belongs to.',
            jsonSchemaExamples: ['2680059592705'],
          }),
          product_group_promotion: Schema.Array(ProductGroupPromotionSchema).annotate({
            description: 'List of product group promotions to create or update.',
            jsonSchemaExamples: [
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductGroupPromotionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          product_group_promotion_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductGroupPromotionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdProductGroupsAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          product_group_ids: Schema.Array(ProductGroupIdTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(250),
          ),
          columns: Schema.Array(ReportingColumnSyncSchema),
          granularity: GranularitySchema,
          click_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          engagement_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          view_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProductGroupAnalyticsItemsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPromotionAppliedEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          promotion_ids: Schema.Array(Schema.String).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(50),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(AdGroupSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPromotions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(PromotionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdPromotions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: PromotionCreateBatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromotionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdPromotions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: PromotionUpdateBatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromotionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPromotionsPromotionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promotion_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromotionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdPromotionsPromotionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promotion_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromotionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdPublisherBlocklists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublisherBlocklistFieldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdPublisherBlocklists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          excluded_app_bundles: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(1000))
              .annotate({
                description:
                  'Mobile app bundle IDs excluded from offsite ad delivery. Omit this field to leave the blocklist unchanged, or send an empty array to clear it.',
                jsonSchemaExamples: [['com.example.app', 'com.news.app']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublisherBlocklistFieldsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          token: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdsAnalyticsGetAsyncResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(500))
              .annotate({ description: 'List of ad group ids' }),
          ),
          ad_group_statuses: Schema.optionalKey(
            Schema.Array(AdGroupSummaryStatusSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(6))
              .annotate({ description: 'List of values for filtering' }),
          ),
          ad_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(500))
              .annotate({
                description:
                  'List of ad ids. This parameter is not supported for Product Item level reports.',
              }),
          ),
          ad_statuses: Schema.optionalKey(
            Schema.Array(PinPromotionSummaryStatusSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(6))
              .annotate({
                description:
                  'List of values for filtering. This parameter is not supported for Product Item level reports.',
              }),
          ),
          attribution_types: Schema.optionalKey(
            Schema.Array(ConversionReportAttributionTypeSchema).annotate({
              description: 'List of attribution types for the conversion report.',
            }),
          ),
          campaign_brand_label: Schema.optionalKey(
            Schema.String.annotate({ description: 'Campaign brand label for filtering.' }),
          ),
          campaign_custom_label: Schema.optionalKey(
            Schema.String.annotate({ description: 'Campaign custom label for filtering.' }),
          ),
          campaign_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(500))
              .annotate({ description: 'List of campaign ids' }),
          ),
          campaign_objective_types: Schema.optionalKey(
            Schema.Array(CampaignObjectiveTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(7))
              .annotate({
                description:
                  'List of values for filtering. ["WEB_SESSIONS"] and ["VIDEO_VIEW"] are DEPRECATED.',
              }),
          ),
          campaign_statuses: Schema.optionalKey(
            Schema.Array(CampaignSummaryStatusSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(6))
              .annotate({ description: 'List of status values for filtering' }),
          ),
          click_window_days: ConversionAttributionWindowDaysSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ).annotate({
            description:
              'Number of days to use as the conversion attribution window for a pin click action.',
          }),
          columns: Schema.Array(ReportingColumnAsyncSchema).annotate({
            description:
              'Metric and entity columns. Pin promotion and ad related columns are not supported for Product Item level reports.',
          }),
          combine_targeting_types: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Determines if the targeting types included in the request should be consolidated into a single breakdown.',
          }),
          conversion_report_time: ConversionReportTimeTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ).annotate({ description: 'Date dimension for conversion metrics.' }),
          custom_conversion_event_metrics: Schema.optionalKey(
            Schema.Array(CustomConversionEventMetricsSchema).annotate({
              description:
                'List of advertiser-defined custom conversion event metrics to include in the report',
            }),
          ),
          end_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
            description: 'Metric report end date (UTC). Format: YYYY-MM-DD',
          }),
          end_hour: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(23),
            ).annotate({
              description:
                'Which hour of the end date to stop the report (inclusive). Only allowed for hourly reports.',
            }),
          ),
          engagement_window_days: ConversionAttributionWindowDaysSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ).annotate({
            description:
              'Number of days to use as the conversion attribution window for an engagement action.',
          }),
          granularity: GranularitySchema.annotate({
            description:
              '  TOTAL - metrics are aggregated over the specified date range.\n  DAY - metrics are broken down daily.\n  HOUR - metrics are broken down hourly.\n  WEEKLY - metrics are broken down weekly.\n  MONTHLY - metrics are broken down monthly.',
          }),
          level: MetricsReportingLevelSchema.annotate({ description: 'Level of the report' }),
          metrics_filters: Schema.optionalKey(
            Schema.Array(AdsAnalyticsMetricsFilterSchema)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'List of metrics filters' }),
          ),
          primary_sort: PrimarySortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('BY_ID'))),
          product_group_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(500))
              .annotate({ description: 'List of product group ids' }),
          ),
          product_group_statuses: Schema.optionalKey(
            Schema.Array(ProductGroupSummaryStatusSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(6))
              .annotate({ description: 'List of values for filtering' }),
          ),
          product_item_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(500))
              .annotate({ description: 'List of product item ids' }),
          ),
          report_format: DataOutputFormatSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('JSON')),
          ),
          reporting_timezone: Schema.optionalKey(
            ReportingTimeZoneSchema.annotate({
              description:
                'Specify the timezone to be applied for the reporting. Defaults to PINTEREST_TIME_ZONE (UTC). AD_ACCOUNT_TIME_ZONE requires the ad account to have a time_zone configured; otherwise the request fails with a 400.',
            }),
          ),
          start_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
            description: 'Metric report start date (UTC). Format: YYYY-MM-DD',
          }),
          start_hour: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(23),
            ).annotate({
              description:
                'Which hour of the start date to begin the report. Only allowed for hourly reports.',
            }),
          ),
          targeting_types: Schema.optionalKey(
            Schema.Array(AdAdsAnalyticsAsyncTargetingTypesSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(5))
              .annotate({
                description:
                  'List of targeting types. Requires `level` to be a value ending in `_TARGETING`.',
              }),
          ),
          view_window_days: ConversionAttributionWindowDaysSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ).annotate({
            description:
              'Number of days to use as the conversion attribution window for a view action.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdsAnalyticsCreateAsyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdReportsBrandCategorySku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          token: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionProductReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdReportsBrandCategorySku: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ad_group_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(500))
              .annotate({
                description:
                  '  List of ad group ids.\n  Only support ad_group_ids field when level of the report is AD_GROUP.',
                jsonSchemaExamples: [['12345678']],
              }),
          ),
          campaign_ids: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(500))
              .annotate({
                description:
                  '  List of campaign ids.\n  Only support campaign_ids field when level of the report is CAMPAIGN.',
                jsonSchemaExamples: [['12345678']],
              }),
          ),
          campaign_objective_types: Schema.optionalKey(
            Schema.Array(ConversionObjectiveTypeSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(7))
              .annotate({
                description:
                  "List of values for filtering. Default is ['CONSIDERATION','AWARENESS','WEB_CONVERSION','VIDEO_COMPLETION'].",
              }),
          ),
          click_window_days: ConversionAttributionWindowDaysSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ).annotate({
            description:
              'Number of days to use as the conversion attribution window for a pin click action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `30` days.',
          }),
          columns: Schema.Array(ConversionProductReportingColumnSchema).annotate({
            description: 'Metric and entity columns',
          }),
          conversion_product_attribution_type: ConversionProductAttributionTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('DEFAULT')),
          ).annotate({
            description:
              '  Required attribution type of the B/C/S report.\n  When the attribution type is BRAND_ATTRIBUTION, start_date for the report must be after 2025-04-01.',
          }),
          conversion_product_breakdown: ConversionProductReportBreakdownTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('PRODUCT_BRAND')),
          ).annotate({
            description:
              'Report breakdown type. This is used to specify the breakdown of the report by brand, category, or SKU.',
          }),
          conversion_report_time: ConversionReportTimeTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ).annotate({
            description:
              'The date by which the conversion metrics returned from this endpoint will be reported. There are two dates associated with a conversion event: the date that the user interacted with the ad, and the date that the user completed a conversion event.',
          }),
          end_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
            description:
              '  Metric report end date (UTC). Format: YYYY-MM-DD.\n  A max of 1 year is allowed between the start and end date for reports.',
            jsonSchemaExamples: ['2024-04-23'],
          }),
          granularity: ConversionProductReportGranularitySchema.annotate({
            description: 'Report granularity for time-based metric aggregation',
          }),
          level: ConversionProductReportLevelSchema.annotate({
            description: 'Level of the report',
          }),
          product_sku_ids: Schema.optionalKey(
            Schema.Array(PinterestLibAlphaNumericFormatTypeSchema)
              .check(Schema.isMinLength(2), Schema.isMaxLength(30000))
              .annotate({
                description:
                  '  List of SKU ids.\n  Only support product_sku_ids field when report breakdown type is PRODUCT_SKU_GROUP.',
                jsonSchemaExamples: [['WBC45678', 'WBC45679']],
              }),
          ),
          report_name: Schema.String.annotate({
            description: 'Name of the conversion product report',
          }),
          start_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
            description:
              '  Metric report start date (UTC). Format: YYYY-MM-DD.\n  Start date must be after 2024-03-16. 7 day minimum time window for report is required.',
            jsonSchemaExamples: ['2024-04-17'],
          }),
          view_window_days: ConversionAttributionWindowDaysSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ).annotate({
            description:
              'Number of days to use as the conversion attribution window for a view action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `1` day.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionProductReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdAccountsAdAccountIdSandbox: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          schedule_statuses: Schema.optionalKey(Schema.Array(ScheduleStatusSchema)),
          schedule_type: Schema.optionalKey(ScheduleTypeSchema),
          entity_ids: Schema.Array(EntityIdSchema).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(ScheduleSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: Schema.Array(ScheduleCreateSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            data: Schema.Union([
              ScheduleSchema,
              Schema.Struct({
                id: Schema.String.check(
                  Schema.isPattern(/^\d+$/),
                  Schema.makeFilter((input) => [...input].length <= 18, {
                    expected: 'a string of at most 18 characters',
                  }),
                ),
                schedule_id: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
                  description: 'Schedule ID.',
                }),
                exceptions: PinterestLibErrorSchema,
              }),
            ]).annotate({
              description: 'Created/updated resource on success or error details on failure',
            }),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          body: Schema.Array(ScheduleBatchUpdateSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            data: Schema.Union([
              ScheduleSchema,
              Schema.Struct({
                id: Schema.String.check(
                  Schema.isPattern(/^\d+$/),
                  Schema.makeFilter((input) => [...input].length <= 18, {
                    expected: 'a string of at most 18 characters',
                  }),
                ),
                schedule_id: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
                  description: 'Schedule ID.',
                }),
                exceptions: PinterestLibErrorSchema,
              }),
            ]).annotate({
              description: 'Created/updated resource on success or error details on failure',
            }),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SSIOAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdSsioInsertionOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          accepted_terms_id: Schema.String.annotate({ description: 'The SFDC id for the terms' }),
          accepted_terms_time: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The UTC timestamp (to the nearest sec) of when terms were accepted',
            }),
          ),
          agency_link: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL link for agency' }),
          ),
          billing_contact_email: Schema.String.annotate({
            description: 'The billing contact email',
          }),
          billing_contact_firstname: Schema.String.annotate({
            description: 'The billing contact first name',
          }),
          billing_contact_lastname: Schema.String.annotate({
            description: 'The billing contact last name',
          }),
          billto_billing_address_id: Schema.String.annotate({
            description: 'The bill-to billing address id',
          }),
          billto_business_address_id: Schema.String.annotate({
            description: 'The bill-to business address id',
          }),
          billto_company_id: Schema.String.annotate({ description: 'The bill-to company id' }),
          budget_amount: Schema.optionalKey(
            Schema.Number.annotate({ description: 'If Budget order line, the budget amount.' }),
          ),
          currency_info: CurrencySchema,
          end_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
              description: 'End date of time period. Format: YYYY-MM-DD',
            }),
          ),
          estimated_monthly_spend: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'If Ongoing (perpetual) order line, the estimated monthly spend',
            }),
          ),
          media_contact_email: Schema.String.annotate({ description: 'The media contact email' }),
          media_contact_firstname: Schema.String.annotate({
            description: 'The media contact first name',
          }),
          media_contact_lastname: Schema.String.annotate({
            description: 'The media contact last name',
          }),
          order_line_type: SSIOOrderLineTypeSchema.annotate({
            description: 'Type can be Budget or Perpetual',
          }),
          order_name: Schema.String.annotate({ description: 'The order name' }),
          pmp_id: Schema.String.annotate({ description: 'The pmp id' }),
          po_number: Schema.String.annotate({ description: 'The po number' }),
          start_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
            description: 'Starting date of time period. Format: YYYY-MM-DD',
          }),
          user_email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email of user submitting the insertion order',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SSIOInsertionOrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdSsioInsertionOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          ads_manager_order_line_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Ads manager OrderLineId' }),
          ),
          agency_link: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL link for agency' }),
          ),
          billing_contact_email: Schema.optionalKey(
            Schema.String.annotate({ description: 'The billing contact email' }),
          ),
          billing_contact_firstname: Schema.optionalKey(
            Schema.String.annotate({ description: 'The billing contact first name' }),
          ),
          billing_contact_lastname: Schema.optionalKey(
            Schema.String.annotate({ description: 'The billing contact last name' }),
          ),
          budget_amount: Schema.optionalKey(
            Schema.Number.annotate({ description: 'If Budget order line, the budget amount.' }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
              description: 'End date of time period. Format: YYYY-MM-DD',
            }),
          ),
          media_contact_email: Schema.optionalKey(
            Schema.String.annotate({ description: 'The media contact email' }),
          ),
          media_contact_firstname: Schema.optionalKey(
            Schema.String.annotate({ description: 'The media contact first name' }),
          ),
          media_contact_lastname: Schema.optionalKey(
            Schema.String.annotate({ description: 'The media contact last name' }),
          ),
          oracle_line_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'LineId in the Oracle DB' }),
          ),
          po_number: Schema.optionalKey(Schema.String.annotate({ description: 'The po number' })),
          salesforce_order_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'OrderId in SFDC' }),
          ),
          salesforce_order_line_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'OrderLineId in SFDC' }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
              description: 'Starting date of time period. Format: YYYY-MM-DD',
            }),
          ),
          user_email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email of user submitting the insertion order',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SSIOInsertionOrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioInsertionOrdersStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(SSIOInsertionOrderStatusSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          pin_order_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SSIOInsertionOrderStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdSsioOrderLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pin_order_id: Schema.optionalKey(Schema.String),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(SSIOOrderLineSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTargetingAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          targeting_types: Schema.Array(AdsAnalyticsAccountTargetingTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(15),
          ),
          columns: Schema.Array(ReportingColumnSyncSchema),
          granularity: GranularitySchema,
          click_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          engagement_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          view_window_days: Schema.Literals([0, 1, 7, 14, 30, 60]).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          attribution_types: Schema.optionalKey(
            Schema.Array(ConversionReportAttributionTypeSchema).check(Schema.isMaxLength(2)),
          ),
          reporting_timezone: Schema.optionalKey(ReportingTimeZoneSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTargetingTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          include_sizing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          search_query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(TargetingTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdTargetingTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          auto_targeting_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Enable auto-targeting for ad group. Also known as ["expanded targeting"](https://help.pinterest.com/en/business/article/expanded-targeting).',
          }),
          keywords: Schema.optionalKey(Schema.Array(TargetingTemplateKeywordSchema)),
          name: Schema.String.annotate({ description: 'targeting template name' }),
          placement_group: Schema.optionalKey(PlacementGroupTypeSchema),
          targeting_attributes: TargetingSpecOptimalSchema.annotate({
            description: 'targeting profile attributes',
          }),
          tracking_urls: Schema.optionalKey(TrackingUrlsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TargetingTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdAccountsAdAccountIdTargetingTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          id: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
            description: 'Targeting template ID',
            jsonSchemaExamples: ['643'],
          }),
          operation_type: AudienceUpdateOperationTypeSchema,
          targeting_attributes: Schema.optionalKey(
            TargetingSpecOptimalSchema.annotate({ description: 'targeting profile attributes' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          order: PinterestLibPaginationOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(AccountTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdAccountsAdAccountIdTemplatesTemplateIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          template_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          granularity: Schema.optionalKey(GranularitySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateBasedReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdAccountsAdAccountIdTermsOfService: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          include_html: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tos_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TermsOfServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
