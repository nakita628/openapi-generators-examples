import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AbTestSchema,
  AccountSchema,
  AccountTemplateSchema,
  AdAccountAnalyticsItemsSchema,
  AdAccountCreateSchema,
  AdAccountSchema,
  AdAccountToAdAccountSharedAudienceSchema,
  AdAccountToBusinessSharedAudienceSchema,
  AdAccountsAudienceRuleSchema,
  AdAccountsAudienceSchema,
  AdAccountsCountrySchema,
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
  AdvancedAuctionItemsSchema,
  AdvancedAuctionItemsSubmitRecordSchema,
  AdvancedAuctionKeySchema,
  AdvancedAuctionProcessedItemsSchema,
  AdvertiserDefinedEventInputSchema,
  AdvertiserDefinedEventProcessingRecordSchema,
  AdvertiserDefinedEventSchema,
  AgeTrendsBucketSchema,
  AgencyOwnedAdAccountPermissionSchema,
  AgencyOwnedAdAccountRequestDirectionSchema,
  AgencyOwnedAdAccountRequestSchema,
  AgencyOwnedAdAccountRequestStatusSchema,
  AgencyOwnedPartnerAdAccountRequestSchema,
  AiDisclosuresSchema,
  AiDisclosuresUpdateSchema,
  AllowedDomainsSchema,
  AnalyticsResponseSchema,
  AssetGroupBindingSchema,
  AssetGroupDeletionSchema,
  AssetGroupInputSchema,
  AssetGroupModificationSchema,
  AssetGroupTypesCreateSchema,
  AssetGroupUpdateErrorSchema,
  AssetGroupUpdateItemReadOrUpdateItemSchema,
  AssetPermissionTypeSchema,
  AssetSearchBySchema,
  AssetSortBySchema,
  AssetSourceSchema,
  AttributionModelSchema,
  AttributionScopeSchema,
  AudienceAccountTypeSchema,
  AudienceDefinitionSchema,
  AudienceInsightTypeSchema,
  AudienceInsightsSchema,
  AudienceOwnershipTypeSchema,
  AudienceSchema,
  AudienceTypeSchema,
  AudienceUpdateOperationTypeSchema,
  AuthRespondInvitesBodySchema,
  BaseBusinessAssetsSchema,
  BidFloorSchema,
  BidFloorSpecSchema,
  BillingInvoiceDocumentTypeSchema,
  BillingInvoiceDownloadResponseSchema,
  BillingInvoiceSchema,
  BillingInvoiceSortFieldSchema,
  BillingInvoiceStatusSchema,
  BillingProfilesResponseSchema,
  BoardPrivacyFilterSchema,
  BoardPrivacySchema,
  BoardSchema,
  BoardSectionSchema,
  BoardUpdatePrivacySchema,
  BoardWithUpdatePrivacySchema,
  BookClosedSchema,
  BrandAcceptanceDetailsCreateSchema,
  BrandAccountProfileImageSchema,
  BrandAccountProfileImageUpdateSchema,
  BrandAccountProfilePlaceSchema,
  BrandAccountSchema,
  BrandInviteDetailsCreateSchema,
  BulkDownloadCampaignFilterSchema,
  BulkDownloadEntityIdsItemsSchema,
  BulkDownloadSchema,
  BulkEntityTypeSchema,
  BulkJobDataSchema,
  BulkOutputFormatSchema,
  BulkUpsertRequestCreateSchema,
  BulkUpsertRequestUpdateSchema,
  BulkUpsertSchema,
  BusinessAggregatedTimelineAnalyticsSchema,
  BusinessAnalyticsSchema,
  BusinessAssetsGetResponseSchema,
  BusinessInviteActionSchema,
  BusinessInviteOrPartnerIdSchema,
  BusinessMemberAssetsGetResponseSchema,
  BusinessPartnerIdTypeSchema,
  BusinessPartnerTypeSchema,
  BusinessPartnersGetResponseSchema,
  BusinessRoleForInviteSchema,
  BusinessToAdAccountSharedAudienceSchema,
  BusinessToBusinessSharedAudienceSchema,
  CampaignAdPreviewSchema,
  CampaignBatchWriteResponseModelSchema,
  CampaignDeliveryEstimatesResponseSchema,
  CampaignIdRequiredTypeSchema,
  CampaignIdTypeSchema,
  CampaignObjectiveTypeSchema,
  CampaignSchema,
  CampaignSummaryStatusSchema,
  CampaignsAnalyticsMetricsSchema,
  CancelInvitesResponseSchema,
  CarouselSlotSchema,
  CatalogSchema,
  CatalogsAutoLocalizationConfigResponseSchema,
  CatalogsAutoLocalizationRoundingRuleSchema,
  CatalogsAutoLocalizationSourceFeedSchema,
  CatalogsAvailableFilterValuesSchema,
  CatalogsCountryLocaleEntrySchema,
  CatalogsCountryLocaleMappingSchema,
  CatalogsCreateReportResponseSchema,
  CatalogsFeedIngestionSchema,
  CatalogsFeedProcessingResultSchema,
  CatalogsFeedSchema,
  CatalogsItemValidationIssueSchema,
  CatalogsItemValidationIssuesSchema,
  CatalogsItemsBatchSchema,
  CatalogsItemsPostFiltersSchema,
  CatalogsLocaleSchema,
  CatalogsProductGroupProductCountsVerticalSchema,
  CatalogsProductGroupsCreateManyResponse201ItemsSchema,
  CatalogsProductSchema,
  CatalogsReportSchema,
  CatalogsReportStatsParametersSchema,
  CatalogsReportStatsSchema,
  CatalogsSupplementalFeedSchema,
  CatalogsSupplementalFeedTypeSchema,
  CatalogsSupplementalFeedVariantsSchema,
  CatalogsSupplementalFeedVariantsUpdateSchema,
  CatalogsTranslationApprovalResponseSchema,
  CatalogsTranslationApprovalScopeSchema,
  CatalogsTranslationItemSchema,
  CatalogsTranslationItemStatusSchema,
  CatalogsTranslationReviewStatusSchema,
  CatalogsTypeSchema,
  CatalogsVerticalProductGroupSchema,
  CollaborativeCatalogFiltersSchema,
  CollaborativeCatalogSchema,
  ConversionAccessTokenSchema,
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
  CreateAssetAccessRequestItemSchema,
  CreateAssetAccessRequestResponseSchema,
  CreateAssetInvitesRequestItemSchema,
  CreateInvitesResultsResponseArraySchema,
  CreativeTypeSchema,
  CurrencySchema,
  CustomConversionEventMetricsSchema,
  CustomerListRecordRowSchema,
  CustomerListSchema,
  CustomerListUploadCreateResponseSchema,
  CustomerListUploadSchema,
  CustomerSegmentSchema,
  DataOutputFormatSchema,
  DeleteBusinessMembershipMemberSchema,
  DeleteBusinessPartnersSchema,
  DeleteMemberAccessResultsResponseArraySchema,
  DeleteMemberAssetAccessItemSchema,
  DeletePartnerAssetAccessItemSchema,
  DeletePartnerAssetAccessResultsResponseArraySchema,
  DeliveryEstimateObjectiveTypeSchema,
  DeliveryMetricsResponseItemsItemsSchema,
  DynamicTitlesDownloadCSVSchema,
  DynamicTitlesGetStatusSchema,
  DynamicTitlesProcessCSVSchema,
  DynamicTitlesUploadURLSchema,
  EntityHistorySchema,
  EntityIdSchema,
  EntityStatusSchema,
  EventQualityScoreSchema,
  FeaturedTrendSchema,
  FollowUserSchema,
  GenderBucketSchema,
  GranularitySchema,
  IngestionSourceOptionsSchema,
  IntegrationLogsRequestCreateSchema,
  IntegrationMetadataCreateSchema,
  IntegrationMetadataSchema,
  IntegrationRecordSchema,
  IntendedPromotionTypeSchema,
  InterestSchema,
  InterestsEnumSchema,
  InviteFilterStatusSchema,
  InviteResponseSchema,
  InviteTypeSchema,
  ItemIdStoreCodePairSchema,
  ItemResponseSchema,
  KeywordCreateItemSchema,
  KeywordListSchema,
  KeywordSchema,
  KeywordUpdateItemSchema,
  KeywordsMetricsArrayResponseSchema,
  KeywordsSchema,
  LabelCreateArraySchema,
  LabelSchema,
  LabelUpdateItemSchema,
  LabeledEntitiesSchema,
  LabelsResponseSchema,
  LanguageSchema,
  LeadFormSchema,
  LeadFormTestSchema,
  LeadSubscriptionSchema,
  LeadsExportResponseDataSchema,
  LeadsExportsSchema,
  LinkedBusinessSchema,
  LocalInventoryItemsGetSchema,
  LocalInventoryOperationSchema,
  LocalStoreIdSchema,
  LocalStoreSchema,
  LookbackPeriodOptionsSchema,
  MMMReportGranularitySchema,
  MMMReportLevelSchema,
  MMMReportSchema,
  MMMReportingColumnSchema,
  MMMReportingTargetingTypeSchema,
  MatchTypeSchema,
  MediaLibraryAssetCreateEntrySchema,
  MediaLibraryAssetSchema,
  MediaLibraryAssetTypeSchema,
  MediaLibraryAssetUpdateEntrySchema,
  MediaLibraryAssetsCreateResultSchema,
  MediaLibraryAssetsDeleteResultSchema,
  MediaLibraryAssetsListResponseSchema,
  MediaLibraryAssetsUpdateResultSchema,
  MediaLibrarySortOrderSchema,
  MediaSchema,
  MediaUploadCreateRequestSchema,
  MediaUploadSchema,
  MemberBusinessRoleSchema,
  MerchantStatusResponseSchema,
  MessageResponseSchema,
  MetricsCampaignSummaryStatusSchema,
  MetricsObjectiveTypeSchema,
  MetricsReportingLevelSchema,
  MetricsResponseSchema,
  MsotEventNameSchema,
  MultiPinsAnalyticsMetricTypesItemSchema,
  NonDraftEntityStatusSchema,
  NotificationPostRequestSchema,
  NotificationResponseSchema,
  NullablePartnerTypeSchema,
  OauthAccessTokenSchema,
  OperationTypeSchema,
  OrderLineSchema,
  OrderSchema,
  OverlayAssignmentRuleCreateSchema,
  OverlayAssignmentRuleFiltersUpdateSchema,
  OverlayAssignmentRuleSchema,
  OverlayCreateSchema,
  OverlayImagesRequestUpdateSchema,
  OverlaySchema,
  PartnerMetadataSchema,
  PartnerTypeSchema,
  PermissionsWithOwnerSchema,
  PinAnalyticsResponseSchema,
  PinFilterSchema,
  PinMediaSourceSchema,
  PinPromotionSummaryStatusSchema,
  PinReadSchema,
  PinSchema,
  PinTypeSchema,
  PinnerListDataSourceSchema,
  PinnerListRefreshCadenceSchema,
  PinnerListVerticalSchema,
  PinterestLibAlphaNumericFormatTypeSchema,
  PinterestLibBatchItemExceptionSchema,
  PinterestLibErrorSchema,
  PinterestLibISO8601DateFormatSchema,
  PinterestLibIntegerFormatTypeSchema,
  PinterestLibPaginationOrderSchema,
  PinterestLibStatus204Schema,
  PlacementGroupTypeSchema,
  PlanningTargetingSpecSchema,
  PrimarySortSchema,
  ProductCategoriesEngagementTypeSchema,
  ProductCategoryDetailLookbackWindowSchema,
  ProductCategoryDetailsSchema,
  ProductCategoryEnumSchema,
  ProductCategoryRegionSchema,
  ProductGroupAnalyticsItemsSchema,
  ProductGroupIdTypeSchema,
  ProductGroupPromotionSchema,
  ProductGroupPromotionsSchema,
  ProductGroupSummaryStatusSchema,
  ProductTagItemSchema,
  ProductTagsResponseSchema,
  PromotionSchema,
  PromotionsResponseSchema,
  PublicTargetingTypeSchema,
  PublisherBlocklistFieldsSchema,
  QueryLabelEntityStatusesItemsSchema,
  QueryLabelIdsItemsSchema,
  QueryLabelTypesItemsSchema,
  QuerymetrictypesItemsSchema,
  QuerypinanalyticsmetrictypesItemsSchema,
  QueryvideopinmetrictypesItemsSchema,
  RelatedTermsSchema,
  ReportTypeSchema,
  ReportingColumnAsyncSchema,
  ReportingColumnSchema,
  ReportingColumnSyncSchema,
  ReportingTimeZoneSchema,
  RespondToInvitesResponseArraySchema,
  RmnAcceptanceDetailsCreateSchema,
  RmnBillingContractHistoryEntrySchema,
  RmnBillingContractSchema,
  RmnInviteDetailsCreateSchema,
  RmnPartnershipInviteSchema,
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
  SingleInterestTargetingOptionSchema,
  SourcePlatformOptionsSchema,
  SummaryPinSchema,
  SupplementalItemsBatchResponseSchema,
  TargetingAdvertiserCountrySchema,
  TargetingOptionSchema,
  TargetingSpecOptimalSchema,
  TargetingTemplateKeywordSchema,
  TargetingTemplateSchema,
  TemplateBasedReportSchema,
  TermsOfServiceSchema,
  TermsSuggestedResponseSchema,
  TopPinsAnalyticsResponseSchema,
  TopPinsSortBySchema,
  TopVideoPinsAnalyticsResponseSchema,
  TopVideoPinsSortBySchema,
  TrackingUrlsSchema,
  TrendTypeSchema,
  TrendingKeywordsResponseSchema,
  TrendingProductCategorySchema,
  TrendsAgeBucketSchema,
  TrendsEditorialSchema,
  TrendsGenderFilterSchema,
  TrendsL1InterestSchema,
  TrendsSupportedRegionSchema,
  UpdateBusinessMembershipsResponseSchema,
  UpdateInvitesResultsResponseArraySchema,
  UpdateMemberAssetAccessItemSchema,
  UpdateMemberAssetsResultsResponseArraySchema,
  UpdatePartnerAssetAccessItemSchema,
  UpdatePartnerAssetsResultsResponseArraySchema,
  UserBusinessRoleBindingSchema,
  UserFollowingFeedTypeSchema,
  UserListOperationTypeSchema,
  UserListTypeSchema,
  UserSingleAssetBindingSchema,
  UserWebsiteSchema,
  UserWebsiteVerificationSchema,
  VerticalProductCategorySchema,
  WebsiteVerificationMethodSchema,
} from './components'

export const contract = {
  getAdAccounts: oc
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
      v.object({
        include_shared_accounts: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AdAccountSchema) }),
    ),
  postAdAccounts: oc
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
    .output(AdAccountSchema),
  getAdAccountsEntityHistory: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        entity_id: v.string(),
        entity_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        user_id_filter: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        field_filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        advertiser_id: v.optional(v.string()),
        order: v.optional(OrderSchema),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(EntityHistorySchema),
      }),
    ),
  getAdAccountsAdAccountId: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}',
      tags: ['ad_accounts'],
      summary: 'Get ad account',
      description: 'Get an ad account',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(AdAccountSchema),
  getAdAccountsAdAccountIdAbTests: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AbTestSchema) }),
    ),
  postAdAccountsAdAccountIdAbTests: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/ab_tests',
      tags: ['ab_tests'],
      summary: 'Create AB test and associate experiment campaigns',
      description:
        'Create a new ab test and an experiment according to the test version configuration.\nAssociate the given campaigns on version groups.\n\nAccepts an array and returns per-item `{ data, exceptions }` results, matching V4: a request\ncan partially succeed, and callers rely on the per-item `error_code` to distinguish blocking\nvalidation failures from non-blocking warnings.\n\nReused for external partner integrations too, keeping the batch\n`{items: [{data, exceptions}]}` envelope as-is for every caller.\n\n`validate_only=true` validates without persisting anything, returning the same envelope\nwith a placeholder item (`id`/`created_time`/`updated_time` are placeholders, not a real\nrecord) on success, or the normal `exceptions` on failure.\n\n**Rate limit**: [WRITE](/docs/redoc/#tag/Rate-Limits).',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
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
    ),
  patchAdAccountsAdAccountIdAbTests: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/ab_tests',
      tags: ['ab_tests'],
      summary: 'Update AB test',
      description:
        "Update an existing ab test and, when versions change, its experiment cell / campaign associations.\nSetting the status to COMPLETED or CANCELLED schedules the associated experiment for deletion.\nSetting the status of a DRAFT test to ACTIVE publishes it: the experiment is provisioned and the\nfull create validation runs.\n\nAccepts an array and returns per-item `{ data, exceptions }` results, matching V4: a request\ncan partially succeed, and callers rely on the per-item `error_code` to distinguish blocking\nvalidation failures from non-blocking warnings.\n\nReused for external partner integrations too -- gatedFeature dropped at the operation\nlevel. Keeps the batch envelope as-is; not attempting to also replicate the TDD's\nsingle-object external design here (a shape change, not a field-visibility one).\n\n**Rate limit**: [WRITE](/docs/redoc/#tag/Rate-Limits).",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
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
    ),
  getAdAccountsAdAccountIdAbTestsAbTestId: oc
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
      v.object({
        ab_test_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(AbTestSchema),
  getAdAccountsAdAccountIdAdGroups: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
        campaign_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CampaignIdTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        ad_group_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        entity_statuses: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EntityStatusSchema),
            ),
            ['ACTIVE', 'PAUSED'],
          ),
        ),
        translate_interests_to_names: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AdGroupSchema) }),
    ),
  postAdAccountsAdAccountIdAdGroups: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/ad_groups',
      tags: ['ad_groups'],
      summary: 'Create ad groups',
      description:
        "Create multiple new ad groups. All ads in a given ad group will have the same budget, bid, run dates, targeting, and placement (search, browse, other).\n\nFor more information, [click here](https://help.pinterest.com/en/business/article/campaign-structure).\n\n**Notes:**\n- `bid_in_micro_currency` and `budget_in_micro_currency` should be expressed in microcurrency amounts based on the currency field set in the advertiser's profile.\n\nMicrocurrency is used to track very small transactions, based on the currency set in the advertiser's profile. A microcurrency unit is 10^(-6) of the standard unit of currency selected in the advertiser's profile.\n\n**Equivalency equations**, using dollars as an example currency:\n- $1 = 1,000,000 microdollars\n- 1 microdollar = $0.000001\n\n**To convert between currency and microcurrency**, using dollars as an example currency:\n- To convert dollars to microdollars, multiply dollars by 1,000,000\n- To convert microdollars to dollars, divide microdollars by 1,000,000\n\n- Ad groups belong to ad campaigns. Some types of campaigns (e.g. budget optimization) have limits on the number of ad groups they can hold. If you exceed those limits, you will get an error message.\n- Certain organizations with [closed beta](/docs/getting-started/using-beta-and-restricted-features/) access can set `start_time` and `end_time` at the ad group level for campaigns with Campaign Budget Optimization (CBO) objectives: `TRAFFIC`, `AWARENESS`, `WEB_CONVERSIONS`, and `CATALOG_SALES`. All other organizations can set these scheduling parameters for non-CBO campaigns only.\n- If the parent ad campaign has start and end times set, ad group start and end times must occur within the parent campaign schedule.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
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
    ),
  patchAdAccountsAdAccountIdAdGroups: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/ad_groups',
      tags: ['ad_groups'],
      summary: 'Update ad groups',
      description: 'Update multiple existing ad groups.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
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
    ),
  getAdAccountsAdAccountIdAdGroupsAnalytics: oc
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
        ad_group_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdGroupIdTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        engagement_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        view_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        conversion_report_time: v.optional(
          v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
        ),
        aggregate_report_rows: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    )
    .output(v.array(AdGroupsAnalyticsMetricsSchema)),
  postAdAccountsAdAccountIdAdGroupsAudienceSizing: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        auto_targeting_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Enable auto-targeting for ad group. Default value is True. Also known as [Pinterest Performance+ targeting](https://help.pinterest.com/en/business/article/performance-plus-targeting).',
            ),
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
        placement_group: v.optional(
          v.pipe(
            v.optional(AdgroupPlacementGroupTypeSchema, 'ALL'),
            v.description('[Placement group](/docs/redoc/#section/Placement-group).'),
          ),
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
    .output(AdGroupAudienceSizingSchema),
  getAdAccountsAdAccountIdAdGroupsTargetingAnalytics: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdGroupIdTypeSchema),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdsAnalyticsAdGroupTargetingTypeSchema),
          v.minLength(1),
          v.maxLength(14),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        engagement_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        view_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        conversion_report_time: v.optional(
          v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
        ),
        attribution_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConversionReportAttributionTypeSchema),
            v.maxLength(2),
          ),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
        sort_columns: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(2),
          ),
        ),
        sort_ascending: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(MetricsResponseSchema),
  getAdAccountsAdAccountIdAdGroupsAdGroupId: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/ad_groups/{ad_group_id}',
      tags: ['ad_groups'],
      summary: 'Get ad group',
      description: 'Get a specific ad group given the ad group ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(AdGroupSchema),
  postAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitles: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        request_id: v.pipe(
          v.string(),
          v.description('The request_id returned from the GET uploads endpoint.'),
        ),
      }),
    )
    .output(DynamicTitlesProcessCSVSchema),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsv: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(DynamicTitlesDownloadCSVSchema),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatus: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(DynamicTitlesGetStatusSchema),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploads: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(DynamicTitlesUploadURLSchema),
  getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(PublisherBlocklistFieldsSchema),
  patchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklists: oc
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
    .output(PublisherBlocklistFieldsSchema),
  postAdAccountsAdAccountIdAdPreviews: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/ad_previews',
      tags: ['ads'],
      summary: 'Create ad preview with pin or image',
      description:
        'Create an ad preview given an ad account ID and either an existing organic pin ID or the URL for an image to be used to create the Pin and the ad.\n\nIf you are creating a preview from an existing Pin, that Pin must be promotable: that is, it must have a clickthrough link and meet other requirements. (See [Ads Overview](https://help.pinterest.com/en/business/article/promoted-pins-overview).)\n\nYou can view the returned preview URL on a webpage or iframe for 7 days, after which the URL expires. Collection ads are not currently supported ad preview.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(AdPreviewURLResponseSchema),
  getAdAccountsAdAccountIdAds: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
        campaign_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CampaignIdTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        ad_group_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        ad_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        entity_statuses: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EntityStatusSchema),
            ),
            ['ACTIVE', 'PAUSED'],
          ),
        ),
      }),
    )
    .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AdSchema) })),
  postAdAccountsAdAccountIdAds: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/ads',
      tags: ['ads'],
      summary: 'Create ads',
      description:
        'Create multiple new ads. Request must contain ad_group_id, creative_type, and the source Pin pin_id.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(AdBatchWriteResponseModelSchema),
  patchAdAccountsAdAccountIdAds: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/ads',
      tags: ['ads'],
      summary: 'Update ads',
      description: 'Update multiple existing ads',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(AdBatchWriteResponseModelSchema),
  getAdAccountsAdAccountIdAdsAnalytics: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        pin_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(100),
          ),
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
        ad_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        engagement_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        view_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        conversion_report_time: v.optional(
          v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
        ),
        campaign_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CampaignIdTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    )
    .output(v.array(AdsAnalyticsSchema)),
  getAdAccountsAdAccountIdAdsTargetingAnalytics: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdsAnalyticsAdTargetingTypeSchema),
          v.minLength(1),
          v.maxLength(14),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.pipe(
            v.optional(ConversionAttributionWindowDaysSchema, '30'),
            v.metadata({ default: 30 }),
          ),
        ),
        engagement_window_days: v.optional(
          v.pipe(
            v.optional(ConversionAttributionWindowDaysSchema, '30'),
            v.metadata({ default: 30 }),
          ),
        ),
        view_window_days: v.optional(
          v.pipe(
            v.optional(ConversionAttributionWindowDaysSchema, '1'),
            v.metadata({ default: 1 }),
          ),
        ),
        conversion_report_time: v.optional(
          v.optional(ConversionReportTimeTypeSchema, 'TIME_OF_AD_ACTION'),
        ),
        attribution_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConversionReportAttributionTypeSchema),
            v.maxLength(2),
          ),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
        sort_columns: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(2),
          ),
        ),
        sort_ascending: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(MetricsResponseSchema),
  getAdAccountsAdAccountIdAdsAdId: oc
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
      v.object({
        ad_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(AdSchema),
  getAdAccountsAdAccountIdAdsCreditDiscounts: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(AdsCreditDiscountsResponseSchema),
      }),
    ),
  postAdAccountsAdAccountIdAdsCreditRedeem: oc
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
    .output(AdsCreditRedeemSchema),
  getAdAccountsAdAccountIdAdvertiserDefinedEvents: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/advertiser_defined_events',
      tags: ['conversions'],
      summary: 'Get advertiser defined events',
      description: 'Get advertiser defined events for the given ad account.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(v.object({ items: v.array(AdvertiserDefinedEventSchema) })),
  postAdAccountsAdAccountIdAdvertiserDefinedEvents: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/advertiser_defined_events',
      tags: ['conversions'],
      summary: 'Create advertiser defined events',
      description: 'Map advertiser defined events to standard events for the given ad account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        items: v.pipe(
          v.pipe(v.array(AdvertiserDefinedEventInputSchema), v.minLength(1)),
          v.description('List of advertiser defined events to create or update'),
        ),
      }),
    )
    .output(v.object({ items: v.array(AdvertiserDefinedEventProcessingRecordSchema) })),
  deleteAdAccountsAdAccountIdAdvertiserDefinedEvents: oc
    .route({
      method: 'DELETE',
      path: '/ad_accounts/{ad_account_id}/advertiser_defined_events',
      tags: ['conversions'],
      summary: 'Delete advertiser defined events',
      description: 'Untrack advertiser defined events for the given ad account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        event_names: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.object({ items: v.array(AdvertiserDefinedEventProcessingRecordSchema) })),
  patchAdAccountsAdAccountIdAdvertiserDefinedEvents: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/advertiser_defined_events',
      tags: ['conversions'],
      summary: 'Update advertiser defined events',
      description: 'Update advertiser defined event names or mappings for the given ad account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        items: v.pipe(
          v.pipe(v.array(AdvertiserDefinedEventInputSchema), v.minLength(1)),
          v.description('List of advertiser defined events to create or update'),
        ),
      }),
    )
    .output(v.object({ items: v.array(AdvertiserDefinedEventProcessingRecordSchema) })),
  getAdAccountsAdAccountIdAllowedDomains: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/allowed_domains',
      tags: ['business_access_misc'],
      summary: 'Get RMN allowed url domains for advertiser',
      description:
        'Get a list of the RMN allowed url domains for ads created by the specified advertiser.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(AllowedDomainsSchema),
  getAdAccountsAdAccountIdAnalytics: oc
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
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        engagement_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        view_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        conversion_report_time: v.optional(
          v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    )
    .output(v.array(AdAccountAnalyticsItemsSchema)),
  getAdAccountsAdAccountIdAudienceInsights: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        audience_insight_type: AudienceInsightTypeSchema,
      }),
    )
    .output(AudienceInsightsSchema),
  getAdAccountsAdAccountIdAudiences: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/audiences',
      tags: ['audiences'],
      summary: 'List audiences',
      description: 'Get list of audiences for the ad account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
        ownership_type: v.optional(v.optional(AudienceOwnershipTypeSchema, 'OWNED')),
        exclude_nca: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(AdAccountsAudienceSchema),
      }),
    ),
  postAdAccountsAdAccountIdAudiences: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/audiences',
      tags: ['audiences'],
      summary: 'Create audience',
      description: 'Create a new audience for the ad account.',
      successDescription: 'The request has succeeded.',
    })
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
    .output(AdAccountsAudienceSchema),
  patchAdAccountsAdAccountIdAudiencesAdAccountsShared: oc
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
    .output(AdAccountToAdAccountSharedAudienceSchema),
  patchAdAccountsAdAccountIdAudiencesBusinessesShared: oc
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
    .output(AdAccountToBusinessSharedAudienceSchema),
  getAdAccountsAdAccountIdAudiencesSharedAccounts: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        audience_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        account_type: v.optional(AudienceAccountTypeSchema, 'AD_ACCOUNT'),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(SharedAudienceAccountSchema),
      }),
    ),
  getAdAccountsAdAccountIdAudiencesAudienceId: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/audiences/{audience_id}',
      tags: ['audiences'],
      summary: 'Get audience',
      description: 'Get a specific audience given the audience ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        audience_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(AdAccountsAudienceSchema),
  patchAdAccountsAdAccountIdAudiencesAudienceId: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/audiences/{audience_id}',
      tags: ['audiences'],
      summary: 'Update audience',
      description: 'Update an existing audience for the ad account.',
      successDescription: 'The request has succeeded.',
    })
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
    .output(AdAccountsAudienceSchema),
  postAdAccountsAdAccountIdBidFloor: oc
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
    .output(BidFloorSchema),
  getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownload: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/billing_invoice/{billing_invoice_id}/download',
      tags: ['billing'],
      summary: 'Get download url for a billing invoice',
      description: 'Get download url for a billing invoice.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        billing_invoice_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(BillingInvoiceDownloadResponseSchema),
  getAdAccountsAdAccountIdBillingInvoices: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/billing_invoices',
      tags: ['billing'],
      summary: 'Get billing invoices',
      description: 'Get billing invoices in the advertiser account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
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
    ),
  getAdAccountsAdAccountIdBillingProfiles: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        is_active: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(BillingProfilesResponseSchema),
      }),
    ),
  postAdAccountsAdAccountIdBulkDownload: oc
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
        output_format: v.optional(v.optional(BulkOutputFormatSchema, 'JSON')),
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
    .output(BulkDownloadSchema),
  postAdAccountsAdAccountIdBulkUpsert: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        create: v.optional(BulkUpsertRequestCreateSchema),
        update: v.optional(BulkUpsertRequestUpdateSchema),
      }),
    )
    .output(BulkUpsertSchema),
  getAdAccountsAdAccountIdBulkBulkRequestId: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bulk_request_id: v.string(),
        include_details: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(BulkJobDataSchema),
  getAdAccountsAdAccountIdCampaignAdPreview: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdGroupIdTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
      }),
    )
    .output(v.array(CampaignAdPreviewSchema)),
  postAdAccountsAdAccountIdCampaignAdPreview: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/campaign_ad_preview',
      tags: ['ads'],
      summary: 'Create ad preview records for one or more ad groups',
      description:
        'Create ad preview records for one or more ad groups that can be shared.\nEach ad group is processed independently; individual failures do not block other previews.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(
      v.array(
        v.object({
          data: v.pipe(
            v.union([CampaignAdPreviewSchema, v.object({ exceptions: PinterestLibErrorSchema })]),
            v.description('Created/updated resource on success or error details on failure'),
          ),
        }),
      ),
    ),
  deleteAdAccountsAdAccountIdCampaignAdPreview: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_group_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdGroupIdTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
      }),
    )
    .output(
      v.array(
        v.object({ status: v.union([PinterestLibStatus204Schema, PinterestLibErrorSchema]) }),
      ),
    ),
  getAdAccountsAdAccountIdCampaigns: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
        campaign_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CampaignIdTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        entity_statuses: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EntityStatusSchema),
            ),
            ['ACTIVE', 'PAUSED'],
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(CampaignSchema) }),
    ),
  postAdAccountsAdAccountIdCampaigns: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/campaigns',
      tags: ['campaigns'],
      summary: 'Create campaigns',
      description:
        "\nCreate multiple new campaigns. Every campaign has its own campaign_id and houses one or more ad groups, which contain one or more ads.\n\nFor more, see [Set up your campaign](https://help.pinterest.com/en/business/article/set-up-your-campaign/).\n\n**Campaign objective types are changing!**\n\nAs part of objective simplification, `WEB_CONVERSION` and `CATALOG_SALES` objectives are being deprecated and replaced by `SALES` and `LEADS`. A new optional `intended_promotion_type` parameter is also being introduced, allowing you to create ads from either Pins or product catalog under the `SALES` and `CONSIDERATION` objectives. Legacy objectives remain available until **February 1, 2027**, after which you will need to migrate your campaigns to the new objectives. Get [full details and the migration timeline for objective simplification](/docs/work-with-ads/try-out-campaign-objective-type-simplification/).\n\n\n**Note:**\n- The values for `lifetime_spend_cap` and `daily_spend_cap` are microcurrency amounts based on the currency field set in the advertiser's profile (e.g. USD).\n\nMicrocurrency is used to track very small transactions, based on the currency set in the advertiser's profile.\n\nA microcurrency unit is 10^(-6) of the standard unit of currency selected in the advertiser's profile.\n\n**Equivalency equations**, using dollars as an example currency:\n\n- $1 = 1,000,000 microdollars\n- 1 microdollar = $0.000001\n\n**To convert between currency and microcurrency**, using dollars as an example currency:\n\n- To convert dollars to microdollars, multiply dollars by 1,000,000\n- To convert microdollars to dollars, divide microdollars by 1,000,000",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(CampaignBatchWriteResponseModelSchema),
  patchAdAccountsAdAccountIdCampaigns: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/campaigns',
      tags: ['campaigns'],
      summary: 'Update campaigns',
      description:
        "Update multiple ad campaigns based on campaign_ids.\n\n**Campaign objective types are changing!**\n\nAs part of objective simplification, `WEB_CONVERSION` and `CATALOG_SALES` objectives are being deprecated and replaced by `SALES` and `LEADS`. A new optional `intended_promotion_type` parameter is also being introduced, allowing you to create ads from either Pins or product catalog under the `SALES` and `CONSIDERATION` objectives. Legacy objectives remain available until **February 1, 2027**, after which you will need to migrate your campaigns to the new objectives. Get [full details and the migration timeline for objective simplification](/docs/work-with-ads/try-out-campaign-objective-type-simplification/).\n\n**Note:**\n- The values for `lifetime_spend_cap` and `daily_spend_cap` are microcurrency amounts based on the currency field set in the advertiser's profile (e.g. USD).\n\nMicrocurrency is used to track very small transactions, based on the currency set in the advertiser's profile.\n\nA microcurrency unit is 10^(-6) of the standard unit of currency selected in the advertiser's profile.\n\n**Equivalency equations**, using dollars as an example currency:\n\n- $1 = 1,000,000 microdollars\n- 1 microdollar = $0.000001\n\n**To convert between currency and microcurrency**, using dollars as an example currency:\n\n- To convert dollars to microdollars, multiply dollars by 1,000,000\n- To convert microdollars to dollars, divide microdollars by 1,000,000",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(CampaignBatchWriteResponseModelSchema),
  getAdAccountsAdAccountIdCampaignsAnalytics: oc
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
        campaign_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CampaignIdRequiredTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        engagement_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        view_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        conversion_report_time: v.optional(
          v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
        ),
        aggregate_report_rows: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    )
    .output(v.array(CampaignsAnalyticsMetricsSchema)),
  postAdAccountsAdAccountIdCampaignsDeliveryEstimates: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/campaigns/delivery_estimates',
      tags: ['campaigns'],
      summary: 'Get campaign delivery estimates',
      description:
        'Get delivery estimates for an ads campaign\n\n**This endpoint is currently in beta and is not available to all apps [Learn more](/docs/new/about-beta-access/).**',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(CampaignDeliveryEstimatesResponseSchema),
  getAdAccountsAdAccountIdCampaignsTargetingAnalytics: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        campaign_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdsAnalyticsCampaignTargetingTypeSchema),
          v.minLength(1),
          v.maxLength(14),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        engagement_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        view_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        conversion_report_time: v.optional(
          v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
        ),
        attribution_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConversionReportAttributionTypeSchema),
            v.maxLength(2),
          ),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    )
    .output(MetricsResponseSchema),
  getAdAccountsAdAccountIdCampaignsCampaignId: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/campaigns/{campaign_id}',
      tags: ['campaigns'],
      summary: 'Get campaign',
      description: 'Get a specific campaign given the campaign ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        campaign_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(CampaignSchema),
  getAdAccountsAdAccountIdConversionDeletionRequests: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(ConversionDeletionRequestSchema),
      }),
    ),
  postAdAccountsAdAccountIdConversionDeletionRequests: oc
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
    .output(ConversionDeletionRequestSchema),
  getAdAccountsAdAccountIdConversionDeletionRequestsRequestId: oc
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
      v.object({
        request_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(ConversionDeletionRequestSchema),
  deleteAdAccountsAdAccountIdConversionDeletionRequestsRequestId: oc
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
      v.object({
        request_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(ConversionDeletionRequestSchema),
  getAdAccountsAdAccountIdConversionEqs: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        lookback_period: LookbackPeriodOptionsSchema,
        source_platform: v.optional(SourcePlatformOptionsSchema),
        ingestion_source: v.optional(IngestionSourceOptionsSchema),
      }),
    )
    .output(v.array(EventQualityScoreSchema)),
  postAdAccountsAdAccountIdConversionSegments: oc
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
    .output(ConversionSegmentSchema),
  deleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentId: oc
    .route({
      method: 'DELETE',
      path: '/ad_accounts/{ad_account_id}/conversion_segments/{conversion_segment_id}',
      tags: ['conversion_segments'],
      summary: 'Delete conversion segment',
      description: 'Delete a conversion segment.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        conversion_segment_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .output(ConversionSegmentSchema),
  patchAdAccountsAdAccountIdConversionSegmentsConversionSegmentId: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/conversion_segments/{conversion_segment_id}',
      tags: ['conversion_segments'],
      summary: 'Update conversion segment',
      description: 'Update a conversion segment.',
      successDescription: 'The request has succeeded.',
    })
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
    .output(ConversionSegmentSchema),
  getAdAccountsAdAccountIdConversionTags: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/conversion_tags',
      tags: ['conversion_tags'],
      summary: 'List conversion tags',
      description: 'List conversion tags associated with an ad account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        filter_deleted: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.object({ items: v.array(ConversionTagSchema) })),
  postAdAccountsAdAccountIdConversionTags: oc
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
        md_frequency: v.optional(
          v.pipe(
            v.optional(v.nullable(v.number()), 1),
            v.description('Metadata ingestion frequency.'),
            v.metadata({ examples: [0.6] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Conversion tag name.'),
          v.metadata({ examples: ['download_picture'] }),
        ),
      }),
    )
    .output(ConversionTagSchema),
  getAdAccountsAdAccountIdConversionTagsOcpmEligible: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/conversion_tags/ocpm_eligible',
      tags: ['conversion_tags'],
      summary: 'Get Ocpm eligible conversion tags',
      description: 'Get Ocpm eligible conversion tag events for an ad account.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(ConversionTagsOcpmEligibleResponseSchema),
  getAdAccountsAdAccountIdConversionTagsPageVisit: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/conversion_tags/page_visit',
      tags: ['conversion_tags'],
      summary: 'Get page visit conversion tags',
      description: 'Get all page visit conversion tag events for an ad account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(ConversionEventResponseSchema),
      }),
    ),
  getAdAccountsAdAccountIdConversionTagsConversionTagId: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/conversion_tags/{conversion_tag_id}',
      tags: ['conversion_tags'],
      summary: 'Get conversion tag',
      description: 'Get information about an existing conversion tag.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        conversion_tag_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(ConversionTagSchema),
  getAdAccountsAdAccountIdCustomerLists: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
        exclude_nca: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CustomerListSchema),
      }),
    ),
  postAdAccountsAdAccountIdCustomerLists: oc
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
        list_type: v.optional(
          v.pipe(
            v.optional(UserListTypeSchema, 'EMAIL'),
            v.description('Type of customer list (e.g., EMAIL, IDFA, MAID).'),
          ),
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
    .output(CustomerListSchema),
  getAdAccountsAdAccountIdCustomerListsCustomerListId: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}',
      tags: ['customer_lists'],
      summary: 'Get customer list',
      description: 'Gets a specific customer list given the customer list ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(CustomerListSchema),
  patchAdAccountsAdAccountIdCustomerListsCustomerListId: oc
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
    .output(CustomerListSchema),
  postAdAccountsAdAccountIdCustomerListsCustomerListIdUploads: oc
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
    .output(CustomerListUploadCreateResponseSchema),
  getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadId: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}/uploads/{customer_list_upload_id}',
      tags: ['customer_list_uploads'],
      summary: 'Get customer list upload',
      description: 'Get the metadata for a given upload by its ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .output(CustomerListUploadSchema),
  postAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRun: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/customer_lists/{customer_list_id}/uploads/{customer_list_upload_id}/run',
      tags: ['customer_list_uploads'],
      summary: 'Run customer list upload',
      description: 'Begin processing a customer list upload.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        customer_list_upload_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .output(CustomerListUploadSchema),
  getAdAccountsAdAccountIdCustomerSegments: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/customer_segments',
      tags: ['customer_segment'],
      summary: 'List customer segments',
      description: 'Get a list of the customer segments in the specified `ad_account_id`.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
        include_sizing: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        search_query: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CustomerSegmentSchema),
      }),
    ),
  postAdAccountsAdAccountIdCustomerSegments: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        audience_ids: v.pipe(
          v.array(v.string()),
          v.description('Audience IDs included in the customer segment.'),
        ),
        name: v.pipe(v.string(), v.description('Customer segment name.')),
      }),
    )
    .output(CustomerSegmentSchema),
  patchAdAccountsAdAccountIdCustomerSegments: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/customer_segments',
      tags: ['customer_segment'],
      summary: 'Update customer segments',
      description: 'Update the customer segment given advertiser ID and customer segment ID',
      successDescription: 'The request has succeeded.',
    })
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
    ),
  postAdAccountsAdAccountIdEvents: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        test: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .output(ConversionEventsSchema),
  getAdAccountsAdAccountIdInsightsAudiences: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/insights/audiences',
      tags: ['audience_insights'],
      summary: 'Get audience insights scope and type',
      description:
        'Get the scope and type of available audiences, which along with a date, is an audience that has recently had an interaction (referred to here as a type) on pins. Interacted pins can belong to at least the most common **partner** or **Pinterest** scopes. This means that user interactions made on advertiser or partner pins will have the **partner** scope. You can also have user interactions performed in general on Pinterest with the **Pinterest** scope. In that case, you can then use the returned type and scope values together on requests to other endpoints to retrieve insight metrics for a desired audience.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(v.object({ items: v.array(AudienceDefinitionSchema) })),
  getAdAccountsAdAccountIdKeywords: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        campaign_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        ad_group_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        ad_group_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        match_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MatchTypeSchema),
            v.minLength(1),
            v.maxLength(5),
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(KeywordSchema) }),
    ),
  postAdAccountsAdAccountIdKeywords: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        keywords: v.pipe(v.array(KeywordCreateItemSchema), v.description('Keywords')),
        parent_id: v.pipe(v.string(), v.description('Keyword data')),
      }),
    )
    .output(KeywordsSchema),
  patchAdAccountsAdAccountIdKeywords: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        keywords: v.optional(v.pipe(v.array(KeywordUpdateItemSchema), v.description('Keywords'))),
      }),
    )
    .output(KeywordsSchema),
  getAdAccountsAdAccountIdKeywordsMetrics: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        country_code: v.string(),
        keywords: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(2000),
        ),
      }),
    )
    .output(KeywordsMetricsArrayResponseSchema),
  getAdAccountsAdAccountIdLabels: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        campaign_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CampaignIdTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        label_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QueryLabelIdsItemsSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        entity_statuses: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(QueryLabelEntityStatusesItemsSchema),
            ),
            ['ACTIVE'],
          ),
        ),
        label_types: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(QueryLabelTypesItemsSchema),
            ),
            ['BRAND', 'CUSTOM'],
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(LabelSchema) }),
    ),
  postAdAccountsAdAccountIdLabels: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        labels: LabelCreateArraySchema,
      }),
    )
    .output(LabelsResponseSchema),
  patchAdAccountsAdAccountIdLabels: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        labels: v.pipe(
          v.array(LabelUpdateItemSchema),
          v.description('Labels that you are applying to the campaign.'),
        ),
      }),
    )
    .output(LabelsResponseSchema),
  postAdAccountsAdAccountIdLabelsLabelIdApply: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        label_id: v.string(),
        entity_ids: v.pipe(v.array(v.string()), v.description('Entity IDs to apply label to.')),
      }),
    )
    .output(LabeledEntitiesSchema),
  postAdAccountsAdAccountIdLabelsLabelIdRemove: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        label_id: v.string(),
        entity_ids: v.pipe(v.array(v.string()), v.description('Entity IDs to apply label to.')),
      }),
    )
    .output(LabeledEntitiesSchema),
  getAdAccountsAdAccountIdLeadForms: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(LeadFormSchema) }),
    ),
  postAdAccountsAdAccountIdLeadForms: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/lead_forms',
      tags: ['lead_forms'],
      summary: 'Create lead forms',
      description:
        "**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nCreate lead forms. Lead forms are used in lead ads and allow you to control what text appears on the lead form's description, questions and confirmation sections.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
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
    ),
  patchAdAccountsAdAccountIdLeadForms: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/lead_forms',
      tags: ['lead_forms'],
      summary: 'Update lead forms',
      description:
        "**This feature is currently in beta and not available to all apps, if you're interested in joining the beta, please reach out to your Pinterest account manager.**\n\nUpdate lead forms. Lead ads help you reach people who are actively looking for, and interested in, your goods and services. The lead form can be associated with an ad to allow people to fill out the form.\n\nFor more, see [Lead ads](https://help.pinterest.com/en/business/article/lead-ads).",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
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
    ),
  getAdAccountsAdAccountIdLeadFormsLeadFormId: oc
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
      v.object({
        lead_form_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(LeadFormSchema),
  postAdAccountsAdAccountIdLeadFormsLeadFormIdTest: oc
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
    .output(LeadFormTestSchema),
  getAdAccountsAdAccountIdLeadsSubscriptions: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(LeadSubscriptionSchema),
      }),
    ),
  postAdAccountsAdAccountIdLeadsSubscriptions: oc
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
    .output(LeadSubscriptionSchema),
  getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        subscription_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(LeadSubscriptionSchema),
  deleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionId: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        subscription_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(LeadSubscriptionSchema),
  postAdAccountsAdAccountIdLeadsExport: oc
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
    .output(LeadsExportsSchema),
  getAdAccountsAdAccountIdLeadsExportLeadsExportId: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        leads_export_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(LeadsExportResponseDataSchema),
  getAdAccountsAdAccountIdMmmReports: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        token: v.string(),
      }),
    )
    .output(MMMReportSchema),
  postAdAccountsAdAccountIdMmmReports: oc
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
    .output(MMMReportSchema),
  postAdAccountsAdAccountIdMsotEvents: oc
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
    ),
  getAdAccountsAdAccountIdOrderLines: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/order_lines',
      tags: ['order_lines'],
      summary: 'Get order lines.',
      description: 'List existing order lines associated with an ad account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(OrderLineSchema) }),
    ),
  getAdAccountsAdAccountIdOrderLinesOrderLineId: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/order_lines/{order_line_id}',
      tags: ['order_lines'],
      summary: 'Get order line',
      description: 'Get a specific existing order line associated with an ad account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        order_line_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(OrderLineSchema),
  getAdAccountsAdAccountIdPinsAnalytics: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        campaign_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        pin_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        engagement_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        view_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        conversion_report_time: v.optional(
          v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
        ),
      }),
    )
    .output(v.array(AdPinAnalyticsSchema)),
  getAdAccountsAdAccountIdProductGroupPromotions: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
        product_group_promotion_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.minLength(1),
            v.maxLength(250),
          ),
        ),
        entity_statuses: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EntityStatusSchema),
            ),
            ['ACTIVE', 'PAUSED'],
          ),
        ),
        ad_group_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(ProductGroupPromotionSchema),
      }),
    ),
  postAdAccountsAdAccountIdProductGroupPromotions: oc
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
    .output(ProductGroupPromotionsSchema),
  patchAdAccountsAdAccountIdProductGroupPromotions: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/product_group_promotions',
      tags: ['product_group_promotions'],
      summary: 'Update product group promotions',
      description: 'Update multiple existing Product Group Promotions (by product_group_id)',
      successDescription: 'The request has succeeded.',
    })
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
    .output(ProductGroupPromotionsSchema),
  getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionId: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/product_group_promotions/{product_group_promotion_id}',
      tags: ['product_group_promotions'],
      summary: 'Get a product group promotion by id',
      description: 'Get a product group promotion by id',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        product_group_promotion_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(ProductGroupPromotionSchema),
  getAdAccountsAdAccountIdProductGroupsAnalytics: oc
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
        product_group_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ProductGroupIdTypeSchema),
          v.minLength(1),
          v.maxLength(250),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        engagement_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        view_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        conversion_report_time: v.optional(
          v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    )
    .output(v.array(ProductGroupAnalyticsItemsSchema)),
  getAdAccountsAdAccountIdPromotionAppliedEntities: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/promotion_applied_entities',
      tags: ['ad_groups'],
      summary: 'List of ad groups using promotions IDs.',
      description: '  Get a list of ad groups that are associated with those promotion ids',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
        promotion_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AdGroupSchema) }),
    ),
  getAdAccountsAdAccountIdPromotions: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PromotionSchema) }),
    ),
  postAdAccountsAdAccountIdPromotions: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/promotions',
      tags: ['promotions'],
      summary: 'Create promotions',
      description: 'Create multiple new promotions.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(PromotionsResponseSchema),
  patchAdAccountsAdAccountIdPromotions: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/promotions',
      tags: ['promotions'],
      summary: 'Update promotions',
      description: 'Update multiple promotions.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(PromotionsResponseSchema),
  getAdAccountsAdAccountIdPromotionsPromotionId: oc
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
      v.object({
        promotion_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(PromotionSchema),
  deleteAdAccountsAdAccountIdPromotionsPromotionId: oc
    .route({
      method: 'DELETE',
      path: '/ad_accounts/{ad_account_id}/promotions/{promotion_id}',
      tags: ['promotions'],
      summary: 'Delete promotion by id',
      description: 'Delete a promotion within Pinterest.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        promotion_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      }),
    )
    .output(PromotionSchema),
  getAdAccountsAdAccountIdPublisherBlocklists: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/publisher_blocklists',
      tags: ['publisher_blocklists'],
      summary: 'Get ad account publisher blocklist',
      description:
        'Get the publisher blocklist for an ad account included in the offsite placement advertiser allowlist.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(PublisherBlocklistFieldsSchema),
  patchAdAccountsAdAccountIdPublisherBlocklists: oc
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
    .output(PublisherBlocklistFieldsSchema),
  getAdAccountsAdAccountIdReports: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        token: v.string(),
      }),
    )
    .output(AdsAnalyticsGetAsyncResponseSchema),
  postAdAccountsAdAccountIdReports: oc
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
        click_window_days: v.optional(
          v.pipe(
            v.optional(ConversionAttributionWindowDaysSchema, 30),
            v.description(
              'Number of days to use as the conversion attribution window for a pin click action.',
            ),
          ),
        ),
        columns: v.pipe(
          v.array(ReportingColumnAsyncSchema),
          v.description(
            'Metric and entity columns. Pin promotion and ad related columns are not supported for Product Item level reports.',
          ),
        ),
        combine_targeting_types: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Determines if the targeting types included in the request should be consolidated into a single breakdown.',
            ),
          ),
        ),
        conversion_report_time: v.optional(
          v.pipe(
            v.optional(ConversionReportTimeTypeSchema, 'TIME_OF_AD_ACTION'),
            v.description('Date dimension for conversion metrics.'),
          ),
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
        engagement_window_days: v.optional(
          v.pipe(
            v.optional(ConversionAttributionWindowDaysSchema, 30),
            v.description(
              'Number of days to use as the conversion attribution window for an engagement action.',
            ),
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
        primary_sort: v.optional(v.optional(PrimarySortSchema, 'BY_ID')),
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
        report_format: v.optional(v.optional(DataOutputFormatSchema, 'JSON')),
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
        view_window_days: v.optional(
          v.pipe(
            v.optional(ConversionAttributionWindowDaysSchema, 1),
            v.description(
              'Number of days to use as the conversion attribution window for a view action.',
            ),
          ),
        ),
      }),
    )
    .output(AdsAnalyticsCreateAsyncResponseSchema),
  getAdAccountsAdAccountIdReportsBrandCategorySku: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        token: v.string(),
      }),
    )
    .output(ConversionProductReportSchema),
  postAdAccountsAdAccountIdReportsBrandCategorySku: oc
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
        click_window_days: v.optional(
          v.pipe(
            v.optional(ConversionAttributionWindowDaysSchema, 30),
            v.description(
              'Number of days to use as the conversion attribution window for a pin click action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `30` days.',
            ),
          ),
        ),
        columns: v.pipe(
          v.array(ConversionProductReportingColumnSchema),
          v.description('Metric and entity columns'),
        ),
        conversion_product_attribution_type: v.optional(
          v.pipe(
            v.optional(ConversionProductAttributionTypeSchema, 'DEFAULT'),
            v.description(
              '  Required attribution type of the B/C/S report.\n  When the attribution type is BRAND_ATTRIBUTION, start_date for the report must be after 2025-04-01.',
            ),
          ),
        ),
        conversion_product_breakdown: v.optional(
          v.pipe(
            v.optional(ConversionProductReportBreakdownTypeSchema, 'PRODUCT_BRAND'),
            v.description(
              'Report breakdown type. This is used to specify the breakdown of the report by brand, category, or SKU.',
            ),
          ),
        ),
        conversion_report_time: v.optional(
          v.pipe(
            v.optional(ConversionReportTimeTypeSchema, 'TIME_OF_AD_ACTION'),
            v.description(
              'The date by which the conversion metrics returned from this endpoint will be reported. There are two dates associated with a conversion event: the date that the user interacted with the ad, and the date that the user completed a conversion event.',
            ),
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
        view_window_days: v.optional(
          v.pipe(
            v.optional(ConversionAttributionWindowDaysSchema, 30),
            v.description(
              'Number of days to use as the conversion attribution window for a view action. Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows. If not specified, defaults to `1` day.',
            ),
          ),
        ),
      }),
    )
    .output(ConversionProductReportSchema),
  deleteAdAccountsAdAccountIdSandbox: oc
    .route({
      method: 'DELETE',
      path: '/ad_accounts/{ad_account_id}/sandbox',
      tags: ['ad_accounts'],
      summary: 'Delete ads data for ad account in API Sandbox',
      description:
        'Delete an ad account and all the ads data associated with that account.\nA string message is returned indicating the status of the delete operation.\n\nNote: This endpoint is only allowed in the Pinterest API Sandbox (https://api-sandbox.pinterest.com/v5).\nGo to /docs/developer-tools/sandbox/ for more information.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(v.string()),
  getAdAccountsAdAccountIdSchedules: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/schedules',
      tags: ['schedules'],
      summary: 'Get Schedules',
      description: 'Get schedules for a specific advertiser',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
        schedule_statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ScheduleStatusSchema),
          ),
        ),
        schedule_type: v.optional(ScheduleTypeSchema),
        entity_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EntityIdSchema),
          v.minLength(1),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(ScheduleSchema) }),
    ),
  postAdAccountsAdAccountIdSchedules: oc
    .route({
      method: 'POST',
      path: '/ad_accounts/{ad_account_id}/schedules',
      tags: ['schedules'],
      summary: 'Create schedules',
      description: 'Batch create schedules',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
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
    ),
  patchAdAccountsAdAccountIdSchedules: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/schedules',
      tags: ['schedules'],
      summary: 'Update schedules',
      description: 'Update one or more schedules',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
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
    ),
  getAdAccountsAdAccountIdSsioAccounts: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/ssio/accounts',
      tags: ['billing'],
      summary: 'Get Salesforce account details including bill-to information.',
      description:
        "  Get Salesforce account details including bill-to information to be used in insertion orders process for `ad_account_id`.\n  - The token's `user_account` must either be the owner of the specified ad account, or have one of the necessary roles granted via [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts): Admin, Finance, Campaign.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(SSIOAccountSchema),
  postAdAccountsAdAccountIdSsioInsertionOrders: oc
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
    .output(SSIOInsertionOrderSchema),
  patchAdAccountsAdAccountIdSsioInsertionOrders: oc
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
    .output(SSIOInsertionOrderSchema),
  getAdAccountsAdAccountIdSsioInsertionOrdersStatus: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(SSIOInsertionOrderStatusSchema),
      }),
    ),
  getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatus: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        pin_order_id: v.string(),
      }),
    )
    .output(SSIOInsertionOrderStatusResponseSchema),
  getAdAccountsAdAccountIdSsioOrderLines: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        pin_order_id: v.optional(v.string()),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(SSIOOrderLineSchema),
      }),
    ),
  getAdAccountsAdAccountIdTargetingAnalytics: oc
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdsAnalyticsAccountTargetingTypeSchema),
          v.minLength(1),
          v.maxLength(15),
        ),
        columns: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSyncSchema),
        ),
        granularity: GranularitySchema,
        click_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        engagement_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        view_window_days: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', enum: [0, 1, 7, 14, 30, 60] }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(7),
                  v.literal(14),
                  v.literal(30),
                  v.literal(60),
                ]),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        conversion_report_time: v.optional(
          v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
        ),
        attribution_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConversionReportAttributionTypeSchema),
            v.maxLength(2),
          ),
        ),
        reporting_timezone: v.optional(ReportingTimeZoneSchema),
      }),
    )
    .output(MetricsResponseSchema),
  getAdAccountsAdAccountIdTargetingTemplates: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/targeting_templates',
      tags: ['targeting_template'],
      summary: 'List targeting templates',
      description: 'Get a list of the targeting templates in the specified `ad_account_id`',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
        include_sizing: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        search_query: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(TargetingTemplateSchema),
      }),
    ),
  postAdAccountsAdAccountIdTargetingTemplates: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        auto_targeting_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Enable auto-targeting for ad group. Also known as ["expanded targeting"](https://help.pinterest.com/en/business/article/expanded-targeting).',
            ),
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
    .output(TargetingTemplateSchema),
  patchAdAccountsAdAccountIdTargetingTemplates: oc
    .route({
      method: 'PATCH',
      path: '/ad_accounts/{ad_account_id}/targeting_templates',
      tags: ['targeting_template'],
      summary: 'Update targeting templates',
      description: 'Update the targeting template given advertiser ID and targeting template ID',
      successDescription: 'The request has succeeded.',
    })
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
    ),
  getAdAccountsAdAccountIdTemplates: oc
    .route({
      method: 'GET',
      path: '/ad_accounts/{ad_account_id}/templates',
      tags: ['ad_accounts'],
      summary: 'List templates',
      description: 'Gets all Templates associated with an ad account ID.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        order: v.optional(v.optional(PinterestLibPaginationOrderSchema, 'ASCENDING')),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(AccountTemplateSchema),
      }),
    ),
  postAdAccountsAdAccountIdTemplatesTemplateIdReports: oc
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
    .output(TemplateBasedReportSchema),
  getAdAccountsAdAccountIdTermsOfService: oc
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
      v.object({
        ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        include_html: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tos_type: v.optional(v.string()),
      }),
    )
    .output(TermsOfServiceSchema),
  postAdvancedAuctionItemsGet: oc
    .route({
      method: 'POST',
      path: '/advanced_auction/items/get',
      tags: ['advanced_auction'],
      summary: 'Get item bid options (POST)',
      description:
        'Get the bid options for a batch of retail catalog items.\n\nThe catalog must be owned by the "operation user_account". [See detailed documentation here.](/docs/api-features/shopping-overview/#Update%20items%20in%20batch) By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: `Owner`, `Admin`.\n\nThis endpoint is not available to all users.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        catalog_id: v.pipe(
          PinterestLibIntegerFormatTypeSchema,
          v.description('Catalog id pertaining to the retail item'),
          v.metadata({ examples: ['2680059592705'] }),
        ),
        items: v.pipe(
          v.pipe(v.array(AdvancedAuctionKeySchema), v.minLength(1), v.maxLength(10000)),
          v.description('A list of retail catalog items to fetch bid options for'),
        ),
      }),
    )
    .output(AdvancedAuctionItemsSchema),
  postAdvancedAuctionItemsSubmit: oc
    .route({
      method: 'POST',
      path: '/advanced_auction/items/submit',
      tags: ['advanced_auction'],
      summary: 'Operate on item level bid options',
      description:
        'This endpoint supports multiple operations on a set of one or more bid options (bid price and bid adjustments for targeting categories) for retail catalog items. These advanced auction settings are applied in campaigns using objective_type `CATALOG_SALES` and ad groups using bid_strategy_type `MAX_BID`.\n\nThe catalog must be owned by the "operation user_account". [See detailed documentation here.](/docs/api-features/modify-items-in-batch/) By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: `Owner`, `Admin`.\n\nThis endpoint is not available to all users.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        catalog_id: v.pipe(
          PinterestLibIntegerFormatTypeSchema,
          v.description('Catalog id pertaining to all items'),
          v.metadata({ examples: ['2680059592705'] }),
        ),
        items: v.pipe(
          v.pipe(
            v.array(AdvancedAuctionItemsSubmitRecordSchema),
            v.minLength(1),
            v.maxLength(10000),
          ),
          v.description('Array of item bid option operations'),
        ),
      }),
    )
    .output(AdvancedAuctionProcessedItemsSchema),
  getBoards: oc
    .route({
      method: 'GET',
      path: '/boards',
      tags: ['boards'],
      summary: 'List boards',
      description:
        'Get a list of the boards owned by the "operation user_account" + group boards where this account is a collaborator\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\nOptional: Specify a privacy type (public, protected, or secret) to indicate which boards to return.\n* If no privacy is specified, all boards that can be returned (based on the scopes of the token and ad_account role if applicable) will be returned.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        privacy: v.optional(BoardPrivacyFilterSchema),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(BoardSchema) }),
    ),
  postBoards: oc
    .route({
      method: 'POST',
      path: '/boards',
      tags: ['boards'],
      summary: 'Create board',
      description:
        'Create a board owned by the "operation user_account".\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My favorite summer recipes'] })),
        ),
        is_ads_only: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If set to `true`, the board will be ad-only and can store ad-only Pins.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
          ),
          v.metadata({ examples: ['Summer recipes'] }),
        ),
        privacy: v.optional(
          v.pipe(
            v.optional(BoardPrivacySchema, 'PUBLIC'),
            v.description(
              '    Privacy setting for a board. Learn more about [secret](https://help.pinterest.com/en/article/secret-boards)\n    boards and [protected](https://help.pinterest.com/en/business/article/protected-boards) boards.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the `privacy` settng automatically becomes `PROTECTED`. ',
            ),
          ),
        ),
      }),
    )
    .output(BoardSchema),
  getBoardsBoardId: oc
    .route({
      method: 'GET',
      path: '/boards/{board_id}',
      tags: ['boards'],
      summary: 'Get board',
      description:
        'Get a board owned by the operation user_account - or a group board that has been shared with this account.\n* Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(BoardSchema),
  deleteBoardsBoardId: oc
    .route({
      method: 'DELETE',
      path: '/boards/{board_id}',
      tags: ['boards'],
      summary: 'Delete board',
      description:
        'Delete a board owned by the "operation user_account".\n* Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(BoardSchema),
  patchBoardsBoardId: oc
    .route({
      method: 'PATCH',
      path: '/boards/{board_id}',
      tags: ['boards'],
      summary: 'Update board',
      description:
        'Update a board owned by the "operating user_account".\n* Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My favorite summer recipes'] })),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
            ),
            v.metadata({ examples: ['Summer recipes'] }),
          ),
        ),
        privacy: v.optional(BoardUpdatePrivacySchema),
      }),
    )
    .output(BoardWithUpdatePrivacySchema),
  getBoardsBoardIdPins: oc
    .route({
      method: 'GET',
      path: '/boards/{board_id}/pins',
      tags: ['boards'],
      summary: 'List Pins on board',
      description:
        'Get a list of the Pins on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\n- Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        creative_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CreativeTypeSchema),
          ),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        pin_metrics: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PinReadSchema) }),
    ),
  getBoardsBoardIdSections: oc
    .route({
      method: 'GET',
      path: '/boards/{board_id}/sections',
      tags: ['boards'],
      summary: 'List board sections',
      description:
        'Get a list of all board sections from a board owned by the "operation user_account" - or a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(BoardSectionSchema),
      }),
    ),
  postBoardsBoardIdSections: oc
    .route({
      method: 'POST',
      path: '/boards/{board_id}/sections',
      tags: ['boards'],
      summary: 'Create board section',
      description:
        'Create a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['549755885175'] }))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(180)),
          v.metadata({ examples: ['Salads'] }),
        ),
      }),
    )
    .output(BoardSectionSchema),
  deleteBoardsBoardIdSectionsSectionId: oc
    .route({
      method: 'DELETE',
      path: '/boards/{board_id}/sections/{section_id}',
      tags: ['boards'],
      summary: 'Delete board section',
      description:
        'Delete a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        section_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(BoardSectionSchema),
  patchBoardsBoardIdSectionsSectionId: oc
    .route({
      method: 'PATCH',
      path: '/boards/{board_id}/sections/{section_id}',
      tags: ['boards'],
      summary: 'Update board section',
      description:
        'Update a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        section_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['549755885175'] }))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(180)),
          v.metadata({ examples: ['Salads'] }),
        ),
      }),
    )
    .output(BoardSectionSchema),
  getBoardsBoardIdSectionsSectionIdPins: oc
    .route({
      method: 'GET',
      path: '/boards/{board_id}/sections/{section_id}/pins',
      tags: ['boards'],
      summary: 'List Pins on board section',
      description:
        'Get a list of the Pins on a board section of a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        board_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        section_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PinReadSchema) }),
    ),
  postBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccounts: oc
    .route({
      method: 'POST',
      path: '/business_access/business_hierarchy/{business_hierarchy_id}/brand_accounts',
      tags: ['business_access_relationships'],
      summary: 'Create a Brand Account',
      description:
        'Create a Brand Account that will be a child business of a business hierarchy. Request must contain name, username, and country.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_hierarchy_id: v.pipe(
          v.string(),
          v.regex(/^\d+$/),
          v.minCodePoints(1),
          v.maxCodePoints(20),
        ),
        about: v.optional(v.pipe(v.string(), v.description('Brand Account about information'))),
        country: CountrySchema,
        name: v.pipe(v.string(), v.description('Brand Account name')),
        profile_image: v.optional(BrandAccountProfileImageSchema),
        username: v.pipe(v.string(), v.description('Brand Account username')),
        website: v.optional(v.pipe(v.string(), v.description('Brand Account website'))),
      }),
    )
    .output(BrandAccountSchema),
  patchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountId: oc
    .route({
      method: 'PATCH',
      path: '/business_access/business_hierarchy/{business_hierarchy_id}/brand_accounts/{brand_account_id}',
      tags: ['business_access_relationships'],
      summary: 'Update a Brand Account',
      description: 'Update an existing Brand Account',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        brand_account_id: v.string(),
        business_hierarchy_id: v.pipe(
          v.string(),
          v.regex(/^\d+$/),
          v.minCodePoints(1),
          v.maxCodePoints(20),
        ),
        about: v.optional(v.pipe(v.string(), v.description('Brand Account about information'))),
        contact_email: v.optional(
          v.pipe(v.string(), v.description('Public contact email shown on the business profile.')),
        ),
        contact_phone: v.optional(
          v.pipe(
            v.string(),
            v.description('Public contact phone number shown on the business profile.'),
          ),
        ),
        contact_phone_country: v.optional(
          v.pipe(
            v.string(),
            v.description('ISO country code (e.g. "US") of the public contact phone number.'),
          ),
        ),
        country: v.optional(CountrySchema),
        enable_profile_address: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the retail-location address is shown on the public business profile.',
            ),
          ),
        ),
        impressum_url: v.optional(
          v.pipe(
            v.string(),
            v.description('Impressum URL (legal ownership statement, required in DE/AT/CH).'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Brand Account name'))),
        profile_image: v.optional(BrandAccountProfileImageUpdateSchema),
        profile_place: v.optional(
          v.pipe(
            BrandAccountProfilePlaceSchema,
            v.description(
              'Retail-location address, shown on the public business profile when enable_profile_address is true.',
            ),
          ),
        ),
        username: v.optional(v.pipe(v.string(), v.description('Brand Account username'))),
        website: v.optional(v.pipe(v.string(), v.description('Brand Account website'))),
      }),
    )
    .output(BrandAccountSchema),
  postBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessAction: oc
    .route({
      method: 'POST',
      path: '/business_access/business_rmn_invites/{business_relationship_invite_id}/auth_process_action',
      tags: ['business_access_invite'],
      summary: 'Process RMN business relationship invite action',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nProcess an RMN business relationship invite based on requested actions, such as accept, reject, resend, or cancel.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema,
        action: v.pipe(
          BusinessInviteActionSchema,
          v.description('Processing action to take on the invite.'),
          v.metadata({ examples: ['ACCEPT'] }),
        ),
        brand_acceptance_details: v.optional(
          v.pipe(
            BrandAcceptanceDetailsCreateSchema,
            v.description(
              'Details supplied only when the Brand accepts an RMN-sent invite. Required for that accept flow and prohibited for RMN acceptance and for REJECT, CANCEL, or RESEND actions. `ad_account_name` is required within this object; all other fields are optional.',
            ),
            v.metadata({
              examples: [
                {
                  ad_account_name: 'ACME Tools',
                  country: 'US',
                  currency: 'USD',
                  time_zone: 'America/Los_Angeles',
                  skip_reseller: false,
                  rmn_contract_language: 'en',
                },
              ],
            }),
          ),
        ),
        business_entity_id: v.pipe(
          PinterestLibIntegerFormatTypeSchema,
          v.description('Unique identifier of the business entity acting on the invite.'),
          v.metadata({ examples: ['7009386627073'] }),
        ),
        rmn_acceptance_details: v.optional(
          v.pipe(
            RmnAcceptanceDetailsCreateSchema,
            v.description(
              'Details supplied only when the RMN accepts a Brand-sent invite. Optional because resource sharing is optional, and prohibited for Brand acceptance and for REJECT, CANCEL, or RESEND actions. All fields within this object are optional.',
            ),
            v.metadata({
              examples: [
                {
                  asset_id_to_permissions: [{ asset_type: 'CATALOG', asset_id: '549755885176' }],
                  domain_destinations: ['pinterest.com'],
                },
              ],
            }),
          ),
        ),
      }),
    ),
  getBusinessesEmployers: oc
    .route({
      method: 'GET',
      path: '/businesses/employers',
      tags: ['business_access_relationships'],
      summary: 'List business employers for user',
      description: "Get all of the viewing user's business employers.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        assets_summary: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(UserBusinessRoleBindingSchema),
      }),
    ),
  patchBusinessesInvites: oc
    .route({
      method: 'PATCH',
      path: '/businesses/invites',
      tags: ['business_access_invite'],
      summary: 'Accept or decline an invite/request',
      description: 'Accept or decline invites or requests.',
      successDescription: 'The request has succeeded.',
    })
    .input(AuthRespondInvitesBodySchema)
    .output(RespondToInvitesResponseArraySchema),
  getBusinessesBusinessIdAdAccountRequests: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/ad_account_requests',
      tags: ['business_access_invite'],
      summary: 'Get AOAA requests',
      description: 'Get Agency Owned Ad Account (AOAA) requests.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.optional(PinterestLibIntegerFormatTypeSchema),
        request_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
          ),
        ),
        statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AgencyOwnedAdAccountRequestStatusSchema),
          ),
        ),
        request_direction: v.optional(
          v.optional(AgencyOwnedAdAccountRequestDirectionSchema, 'ALL'),
        ),
      }),
    )
    .output(v.array(AgencyOwnedAdAccountRequestSchema)),
  postBusinessesBusinessIdAdAccountRequestsAccept: oc
    .route({
      method: 'POST',
      path: '/businesses/{business_id}/ad_account_requests/accept',
      tags: ['business_access_invite'],
      summary: 'Accept AOAA requests',
      description:
        "Bulk accept agency owned ad account (AOAA) requests on behalf of the requesting business. Each accepted request transitions to ACCEPTED and the owning business's biz admins/owner are notified by email.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        request_ids: v.pipe(
          v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1)),
          v.description('A list of agency owned ad account request ids to accept.'),
          v.metadata({ examples: [['9367193228913481', '9367193228913482']] }),
        ),
      }),
    ),
  postBusinessesBusinessIdAdAccountRequestsReject: oc
    .route({
      method: 'POST',
      path: '/businesses/{business_id}/ad_account_requests/reject',
      tags: ['business_access_invite'],
      summary: 'Reject AOAA requests',
      description:
        "Bulk reject agency owned ad account (AOAA) requests on behalf of the requesting business. Each rejected request transitions to DECLINED and the owning business's biz admins/owner are notified by email.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        request_ids: v.pipe(
          v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1)),
          v.description('A list of agency owned ad account request ids to reject.'),
          v.metadata({ examples: [['9367193228913481', '9367193228913482']] }),
        ),
      }),
    ),
  getBusinessesBusinessIdAnalytics: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/analytics',
      tags: ['business_access_analytics'],
      summary: 'Get business analytics',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet analytics broken down by the requested entity type per entity over the requested time window.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: PinterestLibIntegerFormatTypeSchema,
        rmn_account_scope: AssetSourceSchema,
        metric_scope: v.optional(
          v.optional(v.picklist(['RMN_DEDICATED', 'ALL_BUSINESS']), 'RMN_DEDICATED'),
        ),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        objective_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MetricsObjectiveTypeSchema),
            v.minLength(1),
          ),
        ),
        click_window_days: v.optional(
          v.optional(v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']), 'DAYS_30'),
        ),
        engagement_window_days: v.optional(
          v.optional(v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']), 'DAYS_30'),
        ),
        view_window_days: v.optional(
          v.optional(v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']), 'DAYS_1'),
        ),
        conversion_report_time: v.optional(
          v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
        ),
        campaign_summary_statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MetricsCampaignSummaryStatusSchema),
            v.minLength(1),
          ),
        ),
        metrics: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSchema),
          v.minLength(1),
        ),
        break_down_type: v.optional(
          v.optional(
            v.picklist(['PARTNER', 'PINNER_LIST', 'AD_ACCOUNT', 'CAMPAIGN', 'PIN', 'AD_FORMAT']),
            'AD_ACCOUNT',
          ),
        ),
        search_value: v.optional(v.string()),
        countries_filter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CountrySchema),
          ),
        ),
        advertisers_exclude_filter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
          ),
        ),
        advertiser_active_filter: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        partner_ids: v.optional(v.string()),
      }),
    )
    .output(BusinessAnalyticsSchema),
  getBusinessesBusinessIdAnalyticsAggregatedTimeline: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/analytics/aggregated_timeline',
      tags: ['business_access_analytics'],
      summary: 'Get aggregated timeline business analytics',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet aggregated analytics across business entities over a timeline.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: PinterestLibIntegerFormatTypeSchema,
        rmn_account_scope: AssetSourceSchema,
        metric_scope: v.optional(
          v.optional(v.picklist(['RMN_DEDICATED', 'ALL_BUSINESS']), 'RMN_DEDICATED'),
        ),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        objective_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MetricsObjectiveTypeSchema),
            v.minLength(1),
          ),
        ),
        click_window_days: v.optional(
          v.optional(v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']), 'DAYS_30'),
        ),
        engagement_window_days: v.optional(
          v.optional(v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']), 'DAYS_30'),
        ),
        view_window_days: v.optional(
          v.optional(v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']), 'DAYS_1'),
        ),
        conversion_report_time: v.optional(
          v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
        ),
        campaign_summary_statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MetricsCampaignSummaryStatusSchema),
            v.minLength(1),
          ),
        ),
        break_down_type: v.optional(v.optional(v.picklist(['PARTNER', 'AD_ACCOUNT']), 'PARTNER')),
        metrics: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ReportingColumnSchema),
          v.minLength(1),
          v.maxLength(2),
        ),
        granularity: GranularitySchema,
      }),
    )
    .output(BusinessAggregatedTimelineAnalyticsSchema),
  postBusinessesBusinessIdAssetGroups: oc
    .route({
      method: 'POST',
      path: '/businesses/{business_id}/asset_groups',
      tags: ['business_access_assets'],
      summary: 'Create a new asset group.',
      description:
        'Create a new asset group with the specified parameters.\n- An [asset group](https://help.pinterest.com/en/business/article/asset-groups) is a custom group of assets based on how you would like to manage your accounts.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_group: v.optional(AssetGroupBindingSchema),
        asset_group_description: v.pipe(
          v.string(),
          v.description('Asset group description.'),
          v.metadata({ examples: ['Asset groups that has ad accounts shared in Canada'] }),
        ),
        asset_group_name: v.pipe(
          v.string(),
          v.description('Asset Group name.'),
          v.metadata({ examples: ['Canada Ad Accounts'] }),
        ),
        asset_group_types: AssetGroupTypesCreateSchema,
      }),
    )
    .output(AssetGroupInputSchema),
  deleteBusinessesBusinessIdAssetGroups: oc
    .route({
      method: 'DELETE',
      path: '/businesses/{business_id}/asset_groups',
      tags: ['business_access_assets'],
      summary: 'Delete asset groups.',
      description: 'Delete a batch of asset groups.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_groups_to_delete: v.pipe(
          v.array(PinterestLibIntegerFormatTypeSchema),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(AssetGroupDeletionSchema),
  patchBusinessesBusinessIdAssetGroups: oc
    .route({
      method: 'PATCH',
      path: '/businesses/{business_id}/asset_groups',
      tags: ['business_access_assets'],
      summary: 'Update asset groups.',
      description: 'Update a batch of asset groups with the specified parameters.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_groups_to_update: v.optional(
          v.pipe(
            v.array(AssetGroupUpdateItemReadOrUpdateItemSchema),
            v.description('A list of asset groups and the data that will be used to update them.'),
          ),
        ),
        exceptions: v.optional(
          v.pipe(
            v.array(AssetGroupUpdateErrorSchema),
            v.description(
              'A list of errors associated with the asset groups. Will be returned if there is an error.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated_asset_groups: v.optional(
          v.pipe(
            v.array(AssetGroupBindingSchema),
            v.description('A list of successfully edited asset groups.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(AssetGroupModificationSchema),
  getBusinessesBusinessIdAssets: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/assets',
      tags: ['business_access_assets'],
      summary: 'List business assets',
      description:
        'Get all the assets the requesting business has access to. This includes assets the business owns and assets the business has access to through partnerships.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        permissions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PermissionsWithOwnerSchema),
          ),
        ),
        child_asset_id: v.optional(
          v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        ),
        asset_group_id: v.optional(
          v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        ),
        asset_type: v.optional(
          v.optional(
            v.picklist([
              'AD_ACCOUNT',
              'PROFILE',
              'ASSET_GROUP',
              'PINNER_LIST',
              'CONVERSION_TAG',
              'CATALOG',
              'CONSUMER',
              'CONVERSION_SEGMENT',
            ]),
            'AD_ACCOUNT',
          ),
        ),
        start_index: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        sort_by: v.optional(AssetSortBySchema),
        sort_ascending: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        search_by: v.optional(AssetSearchBySchema),
        search_value: v.optional(v.string()),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(BusinessAssetsGetResponseSchema),
  getBusinessesBusinessIdAssetsAssetIdMembers: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/assets/{asset_id}/members',
      tags: ['business_access_assets'],
      summary: 'Get members with access to asset',
      description:
        'Get all the members the requesting business has granted access to on the given asset.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        start_index: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        fetch_system_users: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(UserSingleAssetBindingSchema),
      }),
    ),
  getBusinessesBusinessIdAssetsAssetIdPartners: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/assets/{asset_id}/partners',
      tags: ['business_access_assets'],
      summary: 'Get partners with access to asset',
      description:
        'Get all the partners the requesting business has granted access to on the given asset.\nNote: If the asset has been shared with you, an empty array will be returned. This is because an asset shared with\nyou cannot be shared with a different partner.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        start_index: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(UserSingleAssetBindingSchema),
      }),
    ),
  getBusinessesBusinessIdAudiences: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/audiences',
      tags: ['audience_sharing'],
      summary: 'List received audiences for a business',
      description: 'Get a list of received audiences for the given business.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        order: v.optional(OrderSchema),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AudienceSchema) }),
    ),
  patchBusinessesBusinessIdAudiencesAdAccountsShared: oc
    .route({
      method: 'PATCH',
      path: '/businesses/{business_id}/audiences/ad_accounts/shared',
      tags: ['audience_sharing'],
      summary: 'Update audience sharing from a business to ad accounts',
      description:
        'From a business, share a specific audience with other ad account(s), or revoke access to a previously shared audience.\n\n- If the business is the owner of the audience, it can share with any ad account within the same business hierarchy.\n- If the business is the recipient of the audience, it can share with any of its owned ad accounts.\n\nThis endpoint is not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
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
    .output(BusinessToAdAccountSharedAudienceSchema),
  patchBusinessesBusinessIdAudiencesBusinessesShared: oc
    .route({
      method: 'PATCH',
      path: '/businesses/{business_id}/audiences/businesses/shared',
      tags: ['audience_sharing'],
      summary: 'Update audience sharing between businesses',
      description:
        'From a business, share a specific audience with another business account, or revoke access to a previously shared audience. Only the audience owner can share the audience with other businesses, and the recipient business must be within the same business hierarchy.\n\nThis endpoint is not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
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
    .output(BusinessToBusinessSharedAudienceSchema),
  getBusinessesBusinessIdAudiencesSharedAccounts: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/audiences/shared/accounts',
      tags: ['audience_sharing'],
      summary: 'List accounts with access to an audience owned by a business',
      description:
        'List all ad accounts and/or businesses that have access to a specific audience. The audience must either be owned by an ad account in the requesting business, or it must have been shared with the requesting business. If the requesting business is not the owner of the audience, only ad accounts owned by the requesting business will be returned.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        audience_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        account_type: v.optional(AudienceAccountTypeSchema, 'AD_ACCOUNT'),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(SharedAudienceAccountSchema),
      }),
    ),
  getBusinessesBusinessIdInvites: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/invites',
      tags: ['business_access_invite'],
      summary: 'Get invites/requests',
      description:
        'Get the membership/partnership invites and/or requests for the authorized user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1)),
        assets_summary: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        is_member: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        invite_status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(InviteFilterStatusSchema),
            v.minLength(1),
          ),
        ),
        invite_type: v.optional(InviteTypeSchema),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(InviteResponseSchema),
      }),
    ),
  postBusinessesBusinessIdInvites: oc
    .route({
      method: 'POST',
      path: '/businesses/{business_id}/invites',
      tags: ['business_access_invite'],
      summary: 'Create invites or requests',
      description:
        'Create batch invites or requests. Can create batch invites or requests as described below.\n- Invite members to join the business. This would required specifying the following:\n    - invite_type="MEMBER_INVITE"\n    - business_role="EMPLOYEE" OR business_role="BIZ_ADMIN" (To learn more about business roles, visit\n    https://help.pinterest.com/en/business/article/profile-permissions-in-business-access.)\n    - members\n- Invite partners to access your business assets. This would require specifying the following:\n    - invite_type="PARTNER_INVITE"\n    - business_role="PARTNER"\n    - partners\n- Request to be a partner so you can access their assets. This would require specifying the following:\n    - invite_type="PARTNER_REQUEST"\n    - business_role="PARTNER"\n    - partners',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1)),
        business_role: v.pipe(BusinessRoleForInviteSchema, v.metadata({ examples: ['BIZ_ADMIN'] })),
        invite_type: InviteTypeSchema,
        members: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50)),
            v.description(
              'A list of usernames, emails, or a mix of them. Should be used if invite_type is MEMBER_INVITE',
            ),
            v.metadata({ examples: [['business0101', 'user@business.com']] }),
          ),
        ),
        partners: v.optional(
          v.pipe(
            v.pipe(v.array(BusinessInviteOrPartnerIdSchema), v.minLength(1), v.maxLength(50)),
            v.description(
              'A list of partner_id. Should be used if invite_type is PARTNER_INVITE or PARTNER_REQUEST',
            ),
            v.metadata({ examples: [['809944451643622187', '766456567741825556']] }),
          ),
        ),
      }),
    )
    .output(CreateInvitesResultsResponseArraySchema),
  deleteBusinessesBusinessIdInvites: oc
    .route({
      method: 'DELETE',
      path: '/businesses/{business_id}/invites',
      tags: ['business_access_invite'],
      summary: 'Cancel invites/requests',
      description: 'Cancel membership/partnership invites and/or requests.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1)),
        invite_ids: v.pipe(
          v.pipe(v.array(BusinessInviteOrPartnerIdSchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of invite/request ids to cancel.'),
        ),
      }),
    )
    .output(CancelInvitesResponseSchema),
  postBusinessesBusinessIdInvitesAssetsAccess: oc
    .route({
      method: 'POST',
      path: '/businesses/{business_id}/invites/assets/access',
      tags: ['business_access_invite'],
      summary: 'Update invite/request with an asset permission',
      description:
        'Assign asset permissions information to an existing invite/request. Can be used to:\n- Request access to a partner\'s asset. Note: This is only for when no existing partnership exists. If an existing\n  partnership exists, use "Create a request to access an existing partner\'s assets" to request access to your\n  partner\'s assets.\n    - invite_type="PARTNER_REQUEST"\n- Invite a partner to access your business assets. Note: This is only for when there is no existing partnership.\n  If there is an existing partnership, use "Assign/Update partner asset permissions" to assign a partner access to\n  new assets.\n    - invite_type="PARTNER_INVITE"\n- Invite a member to access your business assets. Note: This is only for when there is no existing membership.\n  If there is an existing membership, use "Assign/Update member asset permissions" to assign a member access to new\n  assets.\n    - invite_type="MEMBER_INVITE"\n\nTo learn more about permission levels, visit https://help.pinterest.com/en/business/article/business-manager-overview.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        invites: v.pipe(
          v.array(CreateAssetInvitesRequestItemSchema),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(UpdateInvitesResultsResponseArraySchema),
  getBusinessesBusinessIdMembers: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/members',
      tags: ['business_access_relationships'],
      summary: 'Get business members',
      description:
        "Get all members of the specified business. The return response will include the member's business_role and assets they have access to if assets_summary=TRUE",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        fetch_system_users: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        assets_summary: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        business_roles: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MemberBusinessRoleSchema),
          ),
        ),
        member_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
        start_index: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(UserBusinessRoleBindingSchema),
      }),
    ),
  deleteBusinessesBusinessIdMembers: oc
    .route({
      method: 'DELETE',
      path: '/businesses/{business_id}/members',
      tags: ['business_access_relationships'],
      summary: 'Terminate business memberships',
      description: 'Terminate memberships between the specified members and your business.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        members: v.pipe(
          v.array(DeleteBusinessMembershipMemberSchema),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(v.partial(v.object({ deleted_members: v.array(PinterestLibIntegerFormatTypeSchema) }))),
  patchBusinessesBusinessIdMembers: oc
    .route({
      method: 'PATCH',
      path: '/businesses/{business_id}/members',
      tags: ['business_access_relationships'],
      summary: "Update member's business role",
      description: "Update a member's business role within the business.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    )
    .output(UpdateBusinessMembershipsResponseSchema),
  deleteBusinessesBusinessIdMembersAssetsAccess: oc
    .route({
      method: 'DELETE',
      path: '/businesses/{business_id}/members/assets/access',
      tags: ['business_access_assets'],
      summary: 'Delete member access to asset',
      description: "Terminate multiple members' access to an asset.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        accesses: v.pipe(
          v.pipe(v.array(DeleteMemberAssetAccessItemSchema), v.minLength(1), v.maxLength(100)),
          v.description('List of members asset access to be deleted'),
        ),
      }),
    )
    .output(DeleteMemberAccessResultsResponseArraySchema),
  patchBusinessesBusinessIdMembersAssetsAccess: oc
    .route({
      method: 'PATCH',
      path: '/businesses/{business_id}/members/assets/access',
      tags: ['business_access_assets'],
      summary: 'Assign/Update member asset permissions',
      description:
        "Grant multiple members access to assets and/or update multiple member's exisiting permissions to an asset.\nNote: Not all listed permissions are applicable to each asset type. For example, PROFILE_PUBLISHER would not be applicable to an asset of type AD_ACCOUNT. The permission level PROFILE_PUBLISHER is only available to an asset of the type PROFILE.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        accesses: v.optional(
          v.pipe(
            v.pipe(v.array(UpdateMemberAssetAccessItemSchema), v.minLength(1), v.maxLength(50)),
            v.description('List of member asset accesses to assign or update.'),
          ),
        ),
      }),
    )
    .output(UpdateMemberAssetsResultsResponseArraySchema),
  getBusinessesBusinessIdMembersMemberIdAssets: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/members/{member_id}/assets',
      tags: ['business_access_assets'],
      summary: 'Get assets assigned to a member',
      description:
        'Get assets on which you assigned asset permissions to the given member. Can be used to:\n- get all assets, regardless of asset type or\n- get assets of one asset type by using the asset_type query.\nThe return response will include the permissions the member has to that asset and the asset type.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        member_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_type: v.optional(
          v.optional(
            v.picklist([
              'AD_ACCOUNT',
              'PROFILE',
              'ASSET_GROUP',
              'CATALOG',
              'CONSUMER',
              'CONVERSION_TAG',
            ]),
            'AD_ACCOUNT',
          ),
        ),
        start_index: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        sort_by: v.optional(AssetSortBySchema),
        sort_ascending: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        search_by: v.optional(AssetSearchBySchema),
        search_value: v.optional(v.string()),
        asset_permission_type: v.optional(AssetPermissionTypeSchema),
        ad_account_statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NonDraftEntityStatusSchema),
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(BusinessMemberAssetsGetResponseSchema),
  getBusinessesBusinessIdPartners: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/partners',
      tags: ['business_access_relationships'],
      summary: 'Get business partners',
      description:
        "Get all partners of the specified business.\n\nIf the assets_summary=TRUE and:\n- partner_type=INTERNAL, the business assets returned are your business assets the partner has access to.\n- partner_type=EXTERNAL, the business assets returned are your partner's business assets the partner has granted you\n  access to.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        assets_summary: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        partner_type: v.optional(PartnerTypeSchema),
        partner_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
        start_index: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        sort_ascending: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        business_partner_type: v.optional(BusinessPartnerTypeSchema),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(BusinessPartnersGetResponseSchema),
  deleteBusinessesBusinessIdPartners: oc
    .route({
      method: 'DELETE',
      path: '/businesses/{business_id}/partners',
      tags: ['business_access_relationships'],
      summary: 'Terminate business partnerships',
      description:
        'Terminate partnerships between the specified partners and your business.\nNote: You may only batch terminate partners of the same partner type.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_ids: v.pipe(
          v.pipe(v.array(BusinessPartnerIdTypeSchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of partner ids to be deleted'),
        ),
        partner_type: v.optional(v.nullable(NullablePartnerTypeSchema)),
      }),
    )
    .output(DeleteBusinessPartnersSchema),
  deleteBusinessesBusinessIdPartnersAssets: oc
    .route({
      method: 'DELETE',
      path: '/businesses/{business_id}/partners/assets',
      tags: ['business_access_assets'],
      summary: 'Delete partner access to asset',
      description:
        "Terminate multiple partners' access to an asset. If\n- partner_type=INTERNAL: You will terminate a partner's asset access to your business assets.\n- partner_type=EXTERNAL: You will terminate your own access to your partner's business assets.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        accesses: v.pipe(
          v.pipe(v.array(DeletePartnerAssetAccessItemSchema), v.minLength(1), v.maxLength(50)),
          v.description('List of partner asset accesses to delete.'),
        ),
      }),
    )
    .output(DeletePartnerAssetAccessResultsResponseArraySchema),
  patchBusinessesBusinessIdPartnersAssets: oc
    .route({
      method: 'PATCH',
      path: '/businesses/{business_id}/partners/assets',
      tags: ['business_access_assets'],
      summary: 'Assign/Update partner asset permissions',
      description:
        "Grant multiple partners access to assets and/or update multiple partner's exisiting permissions to an asset.\nIf your partner already had permissions on the asset, they will be overriden with the new permissions you assign to them.\nTo learn more about permission levels, visit https://help.pinterest.com/en/business/article/business-manager-overview\n\nNote: Not all listed permissions are applicable to each asset type. For example, PROFILE_PUBLISHER would not be\napplicable to an asset of type AD_ACCOUNT. The permission level PROFILE_PUBLISHER is only available to an asset of\nthe type PROFILE.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        accesses: v.pipe(
          v.pipe(v.array(UpdatePartnerAssetAccessItemSchema), v.minLength(1), v.maxLength(50)),
          v.description('List of partner asset accesses to assign or update.'),
        ),
      }),
    )
    .output(UpdatePartnerAssetsResultsResponseArraySchema),
  postBusinessesBusinessIdPartnersPartnerIdAdAccountRequest: oc
    .route({
      method: 'POST',
      path: '/businesses/{business_id}/partners/{partner_id}/ad_account_request',
      tags: ['business_access_invite'],
      summary: 'Create AOAA request',
      description: 'Create a request for an Agency Owned Ad Account (AOAA).',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        business_id_to_permissions: v.pipe(
          v.record(v.string(), v.array(AgencyOwnedAdAccountPermissionSchema)),
          v.description('Business id to permissions mapping.'),
          v.metadata({
            examples: [{ business_1: ['ANALYST'], business_2: ['FINANCE_MANAGER', 'ANALYST'] }],
          }),
        ),
        country: v.pipe(
          v.string(),
          v.description('Ad account country.'),
          v.metadata({ examples: ['US'] }),
        ),
        currency: v.optional(
          v.pipe(
            CurrencySchema,
            v.description(
              'Ad account currency. Defaults to the default currency of the ad account country when omitted.',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Ad account name.'),
          v.metadata({ examples: ['Ad account 1'] }),
        ),
      }),
    )
    .output(AgencyOwnedPartnerAdAccountRequestSchema),
  deleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId: oc
    .route({
      method: 'DELETE',
      path: '/businesses/{business_id}/partners/{partner_id}/ad_account_requests/{agency_owned_ad_account_request_id}',
      tags: ['business_access_invite'],
      summary: 'Delete AOAA request',
      description:
        'Deletes the Agency Owned Ad Account (AOAA) request created by the business. The underlying request transitions to CANCELED rather than being hard-deleted, preserving history.',
      successStatus: 204,
      successDescription: 'Resource deleted successfully.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
  patchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId: oc
    .route({
      method: 'PATCH',
      path: '/businesses/{business_id}/partners/{partner_id}/ad_account_requests/{agency_owned_ad_account_request_id}',
      tags: ['business_access_invite'],
      summary: 'Update AOAA request',
      description:
        'Update a request for an Agency Owned Ad Account (AOAA). If status is updated to PENDING, the invite will be resent. Provide either business_request_status or business_id_to_permissions, but not both.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
        business_id_to_permissions: v.optional(
          v.pipe(
            v.record(v.string(), v.array(AgencyOwnedAdAccountPermissionSchema)),
            v.description('Business id to permissions mapping.'),
            v.metadata({
              examples: [{ business_1: ['ANALYST'], business_2: ['FINANCE_MANAGER', 'ANALYST'] }],
            }),
          ),
        ),
        business_request_status: v.optional(
          v.pipe(
            AgencyOwnedAdAccountRequestStatusSchema,
            v.description(
              'New status for the request. If set to PENDING, the invite will be resent.',
            ),
            v.metadata({ examples: ['PENDING'] }),
          ),
        ),
      }),
    ),
  getBusinessesBusinessIdPartnersPartnerIdAssets: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/partners/{partner_id}/assets',
      tags: ['business_access_assets'],
      summary: 'Get assets assigned to a partner or assets assigned by a partner',
      description:
        "Can be used to get the business assets your partner has granted you access to or the business assets you have\ngranted your partner access to. If you specify:\n- partner_type=INTERNAL, you will retrieve your business assets that the partner has access to.\n- partner_type=EXTERNAL, you will retrieve the partner's business assets that the partner has granted you access to.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_type: v.optional(v.optional(v.picklist(['INTERNAL', 'EXTERNAL']), 'INTERNAL')),
        asset_type: v.optional(
          v.optional(
            v.picklist([
              'AD_ACCOUNT',
              'PROFILE',
              'ASSET_GROUP',
              'PINNER_LIST',
              'CONVERSION_TAG',
              'CATALOG',
              'CONSUMER',
              'CONVERSION_SEGMENT',
            ]),
            'AD_ACCOUNT',
          ),
        ),
        start_index: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        sort_by: v.optional(AssetSortBySchema),
        sort_ascending: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        search_by: v.optional(AssetSearchBySchema),
        search_value: v.optional(v.string()),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(BaseBusinessAssetsSchema),
      }),
    ),
  postBusinessesBusinessIdRequestsAssetsAccess: oc
    .route({
      method: 'POST',
      path: '/businesses/{business_id}/requests/assets/access',
      tags: ['business_access_invite'],
      summary: "Create a request to access an existing partner's assets.",
      description:
        "Create a request to access an existing partner's assets with the specified permissions. The request will be sent to the partner for approval. The assets that can be requested are ad accounts and profiles.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_requests: v.pipe(
          v.array(CreateAssetAccessRequestItemSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
      }),
    )
    .output(CreateAssetAccessRequestResponseSchema),
  getBusinessesBusinessIdRmnContractsContractId: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/rmn/contracts/{contract_id}',
      tags: ['rmn_billing_contract'],
      summary: 'Get RMN billing contract by ID',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet a specific RMN billing contract by ID with a signed download URL.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        contract_id: PinterestLibIntegerFormatTypeSchema,
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        client_business_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1))),
      }),
    )
    .output(RmnBillingContractSchema),
  patchBusinessesBusinessIdRmnContractsContractIdProcess: oc
    .route({
      method: 'PATCH',
      path: '/businesses/{business_id}/rmn/contracts/{contract_id}/process',
      tags: ['rmn_billing_contract'],
      summary: 'Accept RMN billing contract',
      description: 'Accept an RMN billing contract',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        contract_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        client_business_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description('Client business ID the user is acting on behalf of'),
            v.metadata({ examples: ['5497558851751312312'] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z]{2}$/)),
            v.description('The language of the RMN contract being accepted'),
            v.metadata({ examples: ['EN'] }),
          ),
        ),
      }),
    ),
  getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomains: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/rmn/partners/{partner_id}/allowed_domains',
      tags: ['business_access_relationships'],
      summary: 'Get allowed domains between RMN and Brand relationship',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet all the allowed domains between RMN and Brand relationship',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_type: PartnerTypeSchema,
        acting_business_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
      }),
    )
    .output(AllowedDomainsSchema),
  getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistory: oc
    .route({
      method: 'GET',
      path: '/businesses/{business_id}/rmn/partners/{partner_id}/contracts/history',
      tags: ['rmn_billing_contract'],
      summary: 'Get RMN billing contract history',
      description: 'Get the history of RMN billing contracts between a business and the partner.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_type: v.optional(PartnerTypeSchema),
        client_business_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1))),
      }),
    )
    .output(v.array(RmnBillingContractHistoryEntrySchema)),
  postBusinessesBusinessIdRmnPartnersPartnerIdInvite: oc
    .route({
      method: 'POST',
      path: '/businesses/{business_id}/rmn/partners/{partner_id}/invite',
      tags: ['business_access_invite'],
      summary: 'Create a RMN partnership invite',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nCreates a RMN partnership invite from an RMN to a potential Brand. Currently, invites from Brands to RMNs are not supported.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1)),
        partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1)),
        brand_invite_details: v.optional(
          v.pipe(
            BrandInviteDetailsCreateSchema,
            v.description(
              'Details supplied only when the Brand creates an invite to an RMN. Do not provide this object when the RMN creates an invite to a Brand.',
            ),
            v.metadata({ examples: [{ rmn_dedicated_ad_account_id: '123456789012345678' }] }),
          ),
        ),
        rmn_invite_details: v.optional(
          v.pipe(
            RmnInviteDetailsCreateSchema,
            v.description(
              'Details supplied only when the RMN creates an invite to a Brand. Do not provide this object when the Brand creates an invite to an RMN.',
            ),
            v.metadata({
              examples: [
                {
                  asset_id_to_permissions: [{ asset_type: 'CATALOG', asset_id: '549755885176' }],
                  domain_restrictions: ['example.com'],
                },
              ],
            }),
          ),
        ),
      }),
    )
    .output(RmnPartnershipInviteSchema),
  patchBusinessesBusinessIdSystemUsersSystemUserId: oc
    .route({
      method: 'PATCH',
      path: '/businesses/{business_id}/system_users/{system_user_id}',
      tags: ['business_access_relationships'],
      summary: 'Update a system user information.',
      description: 'Update a system user information such as name.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        system_user_id: v.pipe(
          v.string(),
          v.regex(/^\d+$/),
          v.minCodePoints(1),
          v.maxCodePoints(20),
        ),
        name: v.pipe(v.string(), v.description('New system user name')),
      }),
    ),
  getCatalogs: oc
    .route({
      method: 'GET',
      path: '/catalogs',
      tags: ['catalogs'],
      summary: 'List catalogs',
      description:
        'Fetch catalogs owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(CatalogSchema) }),
    ),
  postCatalogs: oc
    .route({
      method: 'POST',
      path: '/catalogs',
      tags: ['catalogs'],
      summary: 'Create catalog',
      description:
        'Create a new catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)\n\nNote: Access to the Product and Creative Assets catalog type is restricted to a specific group of users. If you require access, please reach out to your partner manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        catalog_type: CatalogsTypeSchema,
        name: v.pipe(
          v.string(),
          v.description('A human-friendly name associated to a catalog entity.'),
        ),
      }),
    )
    .output(CatalogSchema),
  getCatalogsAvailableFilterValues: oc
    .route({
      method: 'GET',
      path: '/catalogs/available_filter_values',
      tags: ['catalogs'],
      summary: 'List available filter values',
      description:
        'Get the available filter attributes and values associated with a given feed or catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n- `country`, `language`, and `feed_id` are only used in retail catalogs.\n- Note: It is not guaranteed that all available filter values will be returned. Instead this endpoint will return values from a sample of up to 1000 items.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        feed_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
        country: v.optional(CountrySchema),
        language: v.optional(CatalogsLocaleSchema),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsAvailableFilterValuesSchema),
  getCatalogsFeeds: oc
    .route({
      method: 'GET',
      path: '/catalogs/feeds',
      tags: ['catalog_feeds'],
      summary: 'List feeds',
      description:
        'Fetch feeds owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nFor Retail partners, refer to [Before you get started with Catalogs](https://help.pinterest.com/en/business/article/before-you-get-started-with-catalogs). For Hotel partners, refer to [Pinterest API for shopping](/docs/api-features/shopping-overview/).',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsFeedSchema),
      }),
    ),
  postCatalogsFeeds: oc
    .route({
      method: 'POST',
      path: '/catalogs/feeds',
      tags: ['catalog_feeds'],
      summary: 'Create feed',
      description:
        'Create a new feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nPlease, be aware that "default_country"\nand "default_locale" are not required in the spec for forward compatibility\nbut for now the API will not accept requests without those fields.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nFor Retail partners, refer to [Before you get started with Catalogs](https://help.pinterest.com/en/business/article/before-you-get-started-with-catalogs). For Hotel partners, refer to [Pinterest API for shopping](/docs/api-features/shopping-overview/).\n\nNote: Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsFeedSchema),
  getCatalogsFeedsFeedId: oc
    .route({
      method: 'GET',
      path: '/catalogs/feeds/{feed_id}',
      tags: ['catalog_feeds'],
      summary: 'Get feed',
      description:
        'Get a single feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nFor Retail partners, refer to [Before you get started with Catalogs](https://help.pinterest.com/en/business/article/before-you-get-started-with-catalogs). For Hotel partners, refer to [Pinterest API for shopping](/docs/api-features/shopping-overview/).',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        feed_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsFeedSchema),
  deleteCatalogsFeedsFeedId: oc
    .route({
      method: 'DELETE',
      path: '/catalogs/feeds/{feed_id}',
      tags: ['catalog_feeds'],
      summary: 'Delete feed',
      description:
        'Delete a feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nFor Retail partners, refer to [Before you get started with Catalogs](https://help.pinterest.com/en/business/article/before-you-get-started-with-catalogs). For Hotel partners, refer to [Pinterest API for shopping](/docs/api-features/shopping-overview/).',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        feed_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsFeedSchema),
  patchCatalogsFeedsFeedId: oc
    .route({
      method: 'PATCH',
      path: '/catalogs/feeds/{feed_id}',
      tags: ['catalog_feeds'],
      summary: 'Update feed',
      description:
        'Update a feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nFor Retail partners, refer to [Before you get started with Catalogs](https://help.pinterest.com/en/business/article/before-you-get-started-with-catalogs). For Hotel partners, refer to [Pinterest API for shopping](/docs/api-features/shopping-overview/).\n\nNote: Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        feed_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsFeedSchema),
  postCatalogsFeedsFeedIdIngest: oc
    .route({
      method: 'POST',
      path: '/catalogs/feeds/{feed_id}/ingest',
      tags: ['catalog_feeds'],
      summary: 'Ingest feed items',
      description:
        'Ingest items for a given feed owned by the "operation user_account".\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)\n\nNote: This endpoint is restricted to a specific group of users. If you require access, please reach out to your partner manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        feed_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsFeedIngestionSchema),
  getCatalogsFeedsFeedIdProcessingResults: oc
    .route({
      method: 'GET',
      path: '/catalogs/feeds/{feed_id}/processing_results',
      tags: ['catalog_feeds'],
      summary: 'List feed processing results',
      description:
        'Fetch a feed processing results owned by the "operation user_account". Please note that for now the bookmark parameter is not functional and only the first page will be available until it is implemented in some release in the near future.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        feed_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsFeedProcessingResultSchema),
      }),
    ),
  postCatalogsItems: oc
    .route({
      method: 'POST',
      path: '/catalogs/items',
      tags: ['catalog_items'],
      summary: 'Get catalogs items (POST)',
      description:
        'Get the items of the catalog owned by the "operation user_account". [See detailed documentation here.](/docs/api-features/shopping-overview/#Update%20items%20in%20batch)\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nNote: Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        country: CountrySchema,
        filters: CatalogsItemsPostFiltersSchema,
        language: v.pipe(
          v.union([CatalogsLocaleSchema, LanguageSchema]),
          v.description('We recommend using the CatalogsLocale values.'),
        ),
      }),
    )
    .output(v.object({ items: v.array(ItemResponseSchema) })),
  postCatalogsItemsBatch: oc
    .route({
      method: 'POST',
      path: '/catalogs/items/batch',
      tags: ['catalog_items'],
      summary: 'Operate on item batch',
      description:
        'This endpoint supports multiple operations on a set of one or more catalog items owned by the "operation user_account". [See detailed documentation here.](/docs/work-with-catalogs/modify-items-in-batch/)\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nNote:\n- Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.\n- The item UPSERT operation is restricted to users without a feed data source. If you plan to migrate item ingestion from feeds to the API, please reach out to your partner manager or via the Help Center to get assistance.\n- The `last_updated_time` attribute of an item can be used to determine the data written order. In other words, an item update with a larger `last_updated_time` will always override an item update with a smaller one.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsItemsBatchSchema),
  getCatalogsItemsBatchBatchId: oc
    .route({
      method: 'GET',
      path: '/catalogs/items/batch/{batch_id}',
      tags: ['catalog_items'],
      summary: 'Get item batch status',
      description:
        'Get a single catalogs items batch owned by the "operating user_account". [See detailed documentation here.](/docs/api-features/shopping-overview/#Update%20items%20in%20batch)\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        batch_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsItemsBatchSchema),
  getCatalogsProcessingResultsProcessingResultIdItemIssues: oc
    .route({
      method: 'GET',
      path: '/catalogs/processing_results/{processing_result_id}/item_issues',
      tags: ['catalog_feeds'],
      summary: 'List item issues',
      description:
        'List item validation issues for a given feed processing result owned by the "operation user_account". Up to 20 random samples of affected items are returned for each error and warning code. Please note that for now query parameters \'item_numbers\' and \'item_validation_issue\' cannot be used simultaneously until it is implemented in some release in the future.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nNote: To get a list of all affected items instead of sampled issues, please refer to [Build catalogs report](/docs/api/v5/#operation/reports/create) and [Get catalogs report](/docs/api/v5/#operation/reports/get) endpoints. Moreover, they support multiple types of catalogs.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        processing_result_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        item_numbers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        item_validation_issue: v.optional(CatalogsItemValidationIssueSchema),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsItemValidationIssuesSchema),
      }),
    ),
  getCatalogsProductGroups: oc
    .route({
      method: 'GET',
      path: '/catalogs/product_groups',
      tags: ['catalog_product_groups'],
      summary: 'List product groups',
      description:
        'Get a list of product groups for a given Catalogs Feed Id owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            v.minLength(1),
            v.maxLength(1000),
          ),
        ),
        feed_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
        catalog_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsVerticalProductGroupSchema),
      }),
    ),
  postCatalogsProductGroups: oc
    .route({
      method: 'POST',
      path: '/catalogs/product_groups',
      tags: ['catalog_product_groups'],
      summary: 'Create product group',
      description:
        'Create product group to use in Catalogs owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n"Catalog-based product groups" can include items from all data sources (feeds and API) and are available to both non-retail catalogs with any data sources and retail catalogs with API-created items. If your catalog only contains retail items created via feeds, you should use the "retail feed-based" option.\n[Learn more](/docs/api-features/shopping-overview/)\n\nNote: Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsVerticalProductGroupSchema),
  postCatalogsProductGroupsMultiple: oc
    .route({
      method: 'POST',
      path: '/catalogs/product_groups/multiple',
      tags: ['catalog_product_groups'],
      summary: 'Create product groups',
      description:
        'Create product group to use in Catalogs owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)\n\nNote: Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.',
      successStatus: 201,
      successDescription:
        'The request has succeeded and a new resource has been created as a result.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(v.array(CatalogsProductGroupsCreateManyResponse201ItemsSchema)),
  deleteCatalogsProductGroupsMultiple: oc
    .route({
      method: 'DELETE',
      path: '/catalogs/product_groups/multiple',
      tags: ['catalog_product_groups'],
      summary: 'Delete product groups',
      description:
        'Delete product groups owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successStatus: 204,
      successDescription: 'Resource deleted successfully.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
          v.minLength(1),
          v.maxLength(1000),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    ),
  getCatalogsProductGroupsProductGroupId: oc
    .route({
      method: 'GET',
      path: '/catalogs/product_groups/{product_group_id}',
      tags: ['catalog_product_groups'],
      summary: 'Get product group',
      description:
        'Get a single product group for a given Catalogs Product Group Id owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsVerticalProductGroupSchema),
  deleteCatalogsProductGroupsProductGroupId: oc
    .route({
      method: 'DELETE',
      path: '/catalogs/product_groups/{product_group_id}',
      tags: ['catalog_product_groups'],
      summary: 'Delete product group',
      description:
        'Delete a product group owned by the "operation user_account" from being in use in Catalogs.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsVerticalProductGroupSchema),
  patchCatalogsProductGroupsProductGroupId: oc
    .route({
      method: 'PATCH',
      path: '/catalogs/product_groups/{product_group_id}',
      tags: ['catalog_product_groups'],
      summary: 'Update single product group',
      description:
        'Update product group owned by the "operation user_account" to use in Catalogs.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n"Catalog-based product groups" can include items from all data sources (feeds and API) and are available to both non-retail catalogs with any data sources and retail catalogs with API-created items. If your catalog only contains retail items created via feeds, you should use the "retail feed-based" option.\n[Learn more](/docs/api-features/shopping-overview/)\n\nNote: Access to the Creative Assets catalog type is restricted to a specific group of users.\nIf you require access, please reach out to your partner manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsVerticalProductGroupSchema),
  getCatalogsProductGroupsProductGroupIdProductCounts: oc
    .route({
      method: 'GET',
      path: '/catalogs/product_groups/{product_group_id}/product_counts',
      tags: ['catalog_product_groups'],
      summary: 'Get product counts',
      description:
        'Get a product counts for a given Catalogs Product Group owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsProductGroupProductCountsVerticalSchema),
  getCatalogsProductGroupsProductGroupIdProducts: oc
    .route({
      method: 'GET',
      path: '/catalogs/product_groups/{product_group_id}/products',
      tags: ['catalog_product_groups'],
      summary: 'List products by product group',
      description:
        'Get a list of product pins for a given Catalogs Product Group Id owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        product_group_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        pin_metrics: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsProductSchema),
      }),
    ),
  postCatalogsProductsGetByProductGroupFilters: oc
    .route({
      method: 'POST',
      path: '/catalogs/products/get_by_product_group_filters',
      tags: ['catalog_product_groups'],
      summary: 'List products by filter',
      description:
        'List products Pins owned by the "operation user_account" that meet the criteria specified in the Catalogs Product Group Filter given in the request.\n- This endpoint has been implemented in POST to allow for complex filters. This specific POST endpoint is designed to be idempotent.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nNote: This endpoint only supports RETAIL catalog at the moment.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        pin_metrics: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsProductSchema),
      }),
    ),
  getCatalogsReports: oc
    .route({
      method: 'GET',
      path: '/catalogs/reports',
      tags: ['catalog_reports'],
      summary: 'Get catalogs report',
      description:
        'This returns a URL to a report given a token returned from [Build catalogs report](/docs/api/v5/#operation/reports/create). You can use the URL to download the report.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        token: v.string(),
      }),
    )
    .output(CatalogsReportSchema),
  postCatalogsReports: oc
    .route({
      method: 'POST',
      path: '/catalogs/reports',
      tags: ['catalog_reports'],
      summary: 'Build catalogs report',
      description:
        'Async request to create a report of the catalog owned by the "operation user_account". This endpoint generates a report upon receiving the first approved request of the day. Any following requests with identical parameters will yield the same report even if data has changed.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nNote: The All Items report is limited to 25 million items per catalog.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsCreateReportResponseSchema),
  getCatalogsReportsStats: oc
    .route({
      method: 'GET',
      path: '/catalogs/reports/stats',
      tags: ['catalog_reports'],
      summary: 'List report stats',
      description:
        'List aggregated numbers of issues for a catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        parameters: CatalogsReportStatsParametersSchema,
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsReportStatsSchema),
      }),
    ),
  getCatalogsSupplementalFeeds: oc
    .route({
      method: 'GET',
      path: '/catalogs/supplemental_feeds',
      tags: ['catalog_feeds'],
      summary: 'List supplemental feeds',
      description:
        'List supplemental feeds for a RETAIL catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        type: v.optional(CatalogsSupplementalFeedTypeSchema),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(v.array(CatalogsSupplementalFeedSchema)),
  postCatalogsSupplementalFeeds: oc
    .route({
      method: 'POST',
      path: '/catalogs/supplemental_feeds',
      tags: ['catalog_feeds'],
      summary: 'Create supplemental feed',
      description:
        'Create a supplemental feed for a RETAIL catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        feed: v.pipe(
          CatalogsSupplementalFeedVariantsSchema,
          v.description('Supplemental feed payload.'),
        ),
      }),
    )
    .output(CatalogsSupplementalFeedSchema),
  getCatalogsSupplementalFeedsFeedId: oc
    .route({
      method: 'GET',
      path: '/catalogs/supplemental_feeds/{feed_id}',
      tags: ['catalog_feeds'],
      summary: 'Get supplemental feed',
      description:
        'Get a single supplemental feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsSupplementalFeedSchema),
  deleteCatalogsSupplementalFeedsFeedId: oc
    .route({
      method: 'DELETE',
      path: '/catalogs/supplemental_feeds/{feed_id}',
      tags: ['catalog_feeds'],
      summary: 'Delete supplemental feed',
      description:
        'Delete a supplemental feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsSupplementalFeedSchema),
  patchCatalogsSupplementalFeedsFeedId: oc
    .route({
      method: 'PATCH',
      path: '/catalogs/supplemental_feeds/{feed_id}',
      tags: ['catalog_feeds'],
      summary: 'Update supplemental feed',
      description:
        'Update a supplemental feed owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        feed: v.optional(
          v.pipe(
            CatalogsSupplementalFeedVariantsUpdateSchema,
            v.description('Supplemental feed payload.'),
          ),
        ),
      }),
    )
    .output(CatalogsSupplementalFeedSchema),
  patchCatalogsCatalogId: oc
    .route({
      method: 'PATCH',
      path: '/catalogs/{catalog_id}',
      tags: ['catalogs'],
      summary: 'Update catalog default country and locale',
      description:
        'Update default country and locale on an existing RETAIL catalog owned by the\n"operation user_account" for international (INTL) supplemental feeds (M2.1).\n\nBoth `country` and `locale` must be sent together; partial updates with only\none field are not supported. `catalog_type` must match the existing catalog\n(currently only `RETAIL` is supported for INTL localization).\n\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        catalog_type: v.optional(CatalogsTypeSchema),
        country: v.optional(
          v.pipe(
            CountrySchema,
            v.description(
              'Catalog-level default country (ISO 3166-1 alpha-2) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `locale` to enable INTL supplemental feeds.',
            ),
          ),
        ),
        locale: v.optional(
          v.pipe(
            CatalogsLocaleSchema,
            v.description(
              'Catalog-level default locale (normalized BCP-47 tag) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `country` to enable INTL supplemental feeds.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A human-friendly name associated to a catalog entity.'),
          ),
        ),
      }),
    )
    .output(CatalogSchema),
  postCatalogsCatalogIdAutoLocalizationConfigs: oc
    .route({
      method: 'POST',
      path: '/catalogs/{catalog_id}/auto_localization_configs',
      tags: ['catalogs'],
      summary: 'Create auto-localization config',
      description:
        'Create an auto-localization config for a Pinterest international product\ncatalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nA config is scoped to a single `target_country`; only one config may\nexist per (catalog, target_country). The server materializes the full\n`source_feeds` x `target_locales` cross-product into locale rows and\nprovisions one generated GBC feed per row. The response returns the\nfully materialized config.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        rounding_rule: v.pipe(
          CatalogsAutoLocalizationRoundingRuleSchema,
          v.description('Price rounding rule to apply to converted prices.'),
          v.metadata({ examples: ['ENDS_IN_99'] }),
        ),
        source_feeds: v.pipe(
          v.pipe(v.array(CatalogsAutoLocalizationSourceFeedSchema), v.minLength(1)),
          v.description(
            'Source (PRIMARY) feeds to localize from. The server materializes the full\nsource_feed x target_locale cross-product into locale rows.',
          ),
        ),
        target_country: v.pipe(
          CountrySchema,
          v.description(
            'ISO 3166-1 alpha-2 target country to localize for. Together with the\ncatalog this forms the config identity.',
          ),
          v.metadata({ examples: ['CA'] }),
        ),
        target_locales: v.pipe(
          v.pipe(v.array(CatalogsLocaleSchema), v.minLength(1)),
          v.description('Target locales to generate. Each must be allowed for `target_country`.'),
        ),
      }),
    )
    .output(CatalogsAutoLocalizationConfigResponseSchema),
  getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId: oc
    .route({
      method: 'GET',
      path: '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}',
      tags: ['catalogs'],
      summary: 'Get auto-localization config',
      description:
        'Get a single auto-localization config owned by the "operation\nuser_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nThe read shape is intentionally materialized and status-rich: it returns\nconfig metadata plus the fully materialized locale rows with their\ngenerated GBC feed linkage and derived review/active state. Returns 404\nwhen the config does not exist or does not belong to the catalog.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        auto_localization_config_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsAutoLocalizationConfigResponseSchema),
  putCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigId: oc
    .route({
      method: 'PUT',
      path: '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}',
      tags: ['catalogs'],
      summary: 'Update auto-localization config',
      description:
        'Update an auto-localization config owned by the "operation\nuser_account". This is a full-state write (PUT semantics).\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nLocales are upserted per (source_feed, locale): combinations newly\npresent create a locale row + generated GBC feed; combinations removed\nare soft-disabled (translations retained for cheap re-enable);\ncombinations unchanged are no-ops (reactivated if previously disabled).\n`target_country` is the config identity and cannot be changed here;\n`approval_status` is managed via the translations review endpoint.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        auto_localization_config_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        rounding_rule: v.optional(
          v.pipe(
            CatalogsAutoLocalizationRoundingRuleSchema,
            v.description('Price rounding rule to apply to converted prices.'),
            v.metadata({ examples: ['ENDS_IN_99'] }),
          ),
        ),
        source_feeds: v.optional(
          v.pipe(
            v.pipe(v.array(CatalogsAutoLocalizationSourceFeedSchema), v.minLength(1)),
            v.description(
              'Desired full set of source (PRIMARY) feeds (see model description for upsert semantics).',
            ),
          ),
        ),
        target_locales: v.optional(
          v.pipe(
            v.pipe(v.array(CatalogsLocaleSchema), v.minLength(1)),
            v.description(
              'Desired full set of target locales (see model description for upsert semantics).',
            ),
          ),
        ),
      }),
    )
    .output(CatalogsAutoLocalizationConfigResponseSchema),
  getCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslations: oc
    .route({
      method: 'GET',
      path: '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}/translations',
      tags: ['catalogs'],
      summary: 'List translations',
      description:
        'List translations produced for an auto-localization config owned by the\n"operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nEach entry contains the source content, translated content, and the\nFX-converted price for one item in one target locale. Use\n`target_locales`, `status`, and `merchant_item_id` to scope a review to a\nsubset, and the `bookmark` cursor for pagination. Returns 404 when the\nconfig does not exist or does not belong to the catalog.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        auto_localization_config_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        target_locales: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CatalogsLocaleSchema),
          ),
        ),
        status: v.optional(CatalogsTranslationItemStatusSchema),
        merchant_item_id: v.optional(v.string()),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(CatalogsTranslationItemSchema),
      }),
    ),
  postCatalogsCatalogIdAutoLocalizationConfigsAutoLocalizationConfigIdTranslationsReview: oc
    .route({
      method: 'POST',
      path: '/catalogs/{catalog_id}/auto_localization_configs/{auto_localization_config_id}/translations/review',
      tags: ['catalogs'],
      summary: 'Review translations',
      description:
        'Approve or reject translations for an auto-localization config owned by\nthe "operation user_account". This is a bulk operation scoped by target\nlocales, merchant item ids, and/or current status.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nApplies `target_status` to every translation matching `scope`. Approving a\nlocale recomputes its locale-level approval state and, when appropriate,\ntriggers the downstream GBC feed generation run. `scope.translation_ids`\nis reserved for a future per-translation flow and must be `null` today.\nThe config and requested locales must belong to the catalog, and the\nrequest is rejected if a translation job is in progress for an affected\nlocale.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        auto_localization_config_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        scope: v.pipe(
          CatalogsTranslationApprovalScopeSchema,
          v.description('Selects which translations the review applies to.'),
        ),
        target_status: v.pipe(
          CatalogsTranslationReviewStatusSchema,
          v.description(
            'Desired review decision to apply to the selected translations (approve or reject only).',
          ),
          v.metadata({ examples: ['APPROVED'] }),
        ),
      }),
    )
    .output(CatalogsTranslationApprovalResponseSchema),
  getCatalogsCatalogIdCountryLocaleMapping: oc
    .route({
      method: 'GET',
      path: '/catalogs/{catalog_id}/country_locale_mapping',
      tags: ['catalogs'],
      summary: 'Get country/locale mapping',
      description:
        'Get the country/locale mapping for a Pinterest international product catalog\nowned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nReturns 404 when no mapping exists for the catalog.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(CatalogsCountryLocaleMappingSchema),
  putCatalogsCatalogIdCountryLocaleMapping: oc
    .route({
      method: 'PUT',
      path: '/catalogs/{catalog_id}/country_locale_mapping',
      tags: ['catalogs'],
      summary: 'Replace country/locale mapping',
      description:
        'Replace the country/locale mapping for a Pinterest international product catalog\nowned by the "operation user_account". The supplied `country_to_locales` payload\nreplaces any existing mapping in full (PUT semantics).\n\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nEligibility:\n- The catalog must be a `RETAIL` / `PRODUCT` catalog.\n- The catalog must already have both a default `country` and `locale` set.\n- At most 5 locales per country are accepted.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        country_to_locales: v.optional(
          v.pipe(
            v.pipe(v.array(CatalogsCountryLocaleEntrySchema), v.minLength(1)),
            v.description('Country -> locales entries supported by the catalog.'),
          ),
        ),
      }),
    )
    .output(CatalogsCountryLocaleMappingSchema),
  deleteCatalogsCatalogIdCountryLocaleMapping: oc
    .route({
      method: 'DELETE',
      path: '/catalogs/{catalog_id}/country_locale_mapping',
      tags: ['catalogs'],
      summary: 'Delete country/locale mapping',
      description:
        'Delete (soft-clear) the country/locale mapping for a Pinterest international product\ncatalog owned by the "operation user_account". The mapping is cleared in place; the\nunderlying catalog and items are preserved.\n\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.',
      successStatus: 204,
      successDescription: 'Resource deleted successfully.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    ),
  postCatalogsCatalogIdLocalInventoryItemsBatch: oc
    .route({
      method: 'POST',
      path: '/catalogs/{catalog_id}/local_inventory_items/batch',
      tags: ['catalog_supplemental'],
      summary: 'Operate on local inventory item batch',
      description:
        'Managing local inventory information in batches supporting CREATE, UPDATE, UPSERT, DELETE operations.\nUp to 1000 items per request to match catalogs/items.\n\n- Must provide both item_id and store_code to identify a local inventory item.\n\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        operations: v.pipe(
          v.pipe(v.array(LocalInventoryOperationSchema), v.minLength(1), v.maxLength(1000)),
          v.description('Array of inventory operations. Up to 1000 items per request.'),
        ),
      }),
    )
    .output(SupplementalItemsBatchResponseSchema),
  postCatalogsCatalogIdLocalInventoryItemsQuery: oc
    .route({
      method: 'POST',
      path: '/catalogs/{catalog_id}/local_inventory_items/query',
      tags: ['catalog_supplemental'],
      summary: 'Get local inventory items (POST)',
      description:
        'Get local inventory items for a catalog owned by the "operation user_account".\n\n- Must provide an array of {item_id, store_code} pairs in item filters to identify local inventory items.\n\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        item_filters: v.pipe(
          v.pipe(v.array(ItemIdStoreCodePairSchema), v.minLength(1), v.maxLength(1000)),
          v.description(
            'Array of local inventory item identifiers. Each item requires an item_id and store_code pair. Up to 1000 items.',
          ),
        ),
      }),
    )
    .output(LocalInventoryItemsGetSchema),
  getCatalogsCatalogIdLocalStores: oc
    .route({
      method: 'GET',
      path: '/catalogs/{catalog_id}/local_stores',
      tags: ['catalog_supplemental'],
      summary: 'List local stores',
      description:
        'Fetch local stores for a catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n- Supports optional filtering by store codes.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(LocalStoreIdSchema),
          ),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(LocalStoreSchema) }),
    ),
  postCatalogsCatalogIdLocalStores: oc
    .route({
      method: 'POST',
      path: '/catalogs/{catalog_id}/local_stores',
      tags: ['catalog_supplemental'],
      summary: 'Create local stores',
      description:
        'Create a local store for a catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n- Supports optional filtering by store codes.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(
      v.array(
        v.object({
          data: v.pipe(
            v.union([
              LocalStoreSchema,
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d+$/)),
                  v.description('The ID of the local store.'),
                  v.metadata({ examples: ['1234567890'] }),
                ),
                exceptions: PinterestLibErrorSchema,
              }),
            ]),
            v.description('Created/updated resource on success or error details on failure'),
          ),
        }),
      ),
    ),
  deleteCatalogsCatalogIdLocalStores: oc
    .route({
      method: 'DELETE',
      path: '/catalogs/{catalog_id}/local_stores',
      tags: ['catalog_supplemental'],
      summary: 'Delete local stores',
      description:
        '  Delete multiple local stores for a catalog owned by the "operation user_account".\n  - By default, the "operation user_account" is the token user_account.\n  - Supports optional filtering by store codes.\n\n  Optional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n  [Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(LocalStoreIdSchema),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description('The ID of the local store.'),
            v.metadata({ examples: ['1234567890'] }),
          ),
          status: v.union([PinterestLibStatus204Schema, PinterestLibErrorSchema]),
        }),
      ),
    ),
  patchCatalogsCatalogIdLocalStores: oc
    .route({
      method: 'PATCH',
      path: '/catalogs/{catalog_id}/local_stores',
      tags: ['catalog_supplemental'],
      summary: 'Update local stores',
      description:
        '  Update a local store for a catalog owned by the "operation user_account".\n  - By default, the "operation user_account" is the token user_account.\n  - Supports optional filtering by store codes.\n\n  Optional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n  [Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(
      v.array(
        v.object({
          data: v.pipe(
            v.union([
              LocalStoreSchema,
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d+$/)),
                  v.description('The ID of the local store.'),
                  v.metadata({ examples: ['1234567890'] }),
                ),
                exceptions: PinterestLibErrorSchema,
              }),
            ]),
            v.description('Created/updated resource on success or error details on failure'),
          ),
        }),
      ),
    ),
  getCatalogsCatalogIdSupplementalItemsBatchBatchId: oc
    .route({
      method: 'GET',
      path: '/catalogs/{catalog_id}/supplemental_items/batch/{batch_id}',
      tags: ['catalog_supplemental'],
      summary: 'Get supplemental items batch status',
      description:
        'Fetch the status and results of a supplemental items batch operation.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\n[Learn more](/docs/api-features/shopping-overview/)',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        catalog_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(19)),
        batch_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(SupplementalItemsBatchResponseSchema),
  postCollaborativeCatalogs: oc
    .route({
      method: 'POST',
      path: '/collaborative_catalogs',
      tags: ['catalogs'],
      summary: 'Create collaborative catalog',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nCreate a new collaborative (RMN) catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nA collaborative catalog requires a parent retail catalog and product filters.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        country: v.optional(
          v.pipe(CountrySchema, v.description("The collaborative catalog's country.")),
        ),
        filters: v.pipe(
          CollaborativeCatalogFiltersSchema,
          v.description('Product filters for the collaborative catalog.'),
        ),
        locale: v.optional(
          v.pipe(CatalogsLocaleSchema, v.description("The collaborative catalog's locale.")),
        ),
        name: v.pipe(
          v.string(),
          v.description('A human-friendly name associated to the collaborative catalog.'),
          v.metadata({ examples: ['My RMN Catalog'] }),
        ),
        parent_catalog_id: v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.description('Parent retail catalog ID. Must reference an existing retail catalog.'),
          v.metadata({ examples: ['864344156814050111'] }),
        ),
      }),
    )
    .output(CollaborativeCatalogSchema),
  getIntegrations: oc
    .route({
      method: 'GET',
      path: '/integrations',
      tags: ['integrations'],
      summary: 'Get integration metadata list',
      description:
        "Get integration metadata list.\nNote: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(IntegrationRecordSchema),
      }),
    ),
  postIntegrationsCommerce: oc
    .route({
      method: 'POST',
      path: '/integrations/commerce',
      tags: ['integrations'],
      summary: 'Create commerce integration',
      description:
        "Create commerce integration metadata to link an external business ID with a Pinterest merchant & ad account. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      successDescription: 'The request has succeeded.',
    })
    .input(IntegrationMetadataCreateSchema)
    .output(IntegrationMetadataSchema),
  getIntegrationsCommerceExternalBusinessId: oc
    .route({
      method: 'GET',
      path: '/integrations/commerce/{external_business_id}',
      tags: ['integrations'],
      summary: 'Get commerce integration',
      description:
        "Get commerce integration metadata associated with the given external business ID. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ external_business_id: v.string() }))
    .output(IntegrationMetadataSchema),
  deleteIntegrationsCommerceExternalBusinessId: oc
    .route({
      method: 'DELETE',
      path: '/integrations/commerce/{external_business_id}',
      tags: ['integrations'],
      summary: 'Delete commerce integration',
      description:
        "Delete commerce integration metadata for the given external business ID. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ external_business_id: v.string() }))
    .output(IntegrationMetadataSchema),
  patchIntegrationsCommerceExternalBusinessId: oc
    .route({
      method: 'PATCH',
      path: '/integrations/commerce/{external_business_id}',
      tags: ['integrations'],
      summary: 'Update commerce integration',
      description:
        "Update commerce integration metadata for the given external business ID. Note: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        external_business_id: v.string(),
        additional_id_1: v.optional(v.string()),
        connected_advertiser_id: v.optional(v.string()),
        connected_lba_id: v.optional(v.string()),
        connected_merchant_id: v.optional(v.string()),
        connected_tag_id: v.optional(v.string()),
        partner_access_token: v.optional(v.string()),
        partner_access_token_expiry: v.optional(v.number()),
        partner_metadata: v.optional(v.string()),
        partner_primary_email: v.optional(v.string()),
        partner_refresh_token: v.optional(v.string()),
        partner_refresh_token_expiry: v.optional(v.number()),
        scopes: v.optional(v.string()),
      }),
    )
    .output(IntegrationMetadataSchema),
  postIntegrationsLogs: oc
    .route({
      method: 'POST',
      path: '/integrations/logs',
      tags: ['integrations'],
      summary: 'Receives batched logs from integration applications.',
      description:
        "This endpoint receives batched logs from integration applications on partner platforms.\nNote: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      successDescription: 'The request has succeeded.',
    })
    .input(IntegrationLogsRequestCreateSchema)
    .output(MessageResponseSchema),
  getIntegrationsId: oc
    .route({
      method: 'GET',
      path: '/integrations/{id}',
      tags: ['integrations'],
      summary: 'Get integration metadata',
      description:
        "Get integration metadata by ID.\nNote: If you're interested in joining the beta, please reach out to your Pinterest account manager.",
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: PinterestLibIntegerFormatTypeSchema }))
    .output(IntegrationRecordSchema),
  getMedia: oc
    .route({
      method: 'GET',
      path: '/media',
      tags: ['media'],
      summary: 'List media uploads',
      description:
        'List media uploads filtered by given parameters.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(MediaSchema) }),
    ),
  postMedia: oc
    .route({
      method: 'POST',
      path: '/media',
      tags: ['media'],
      summary: 'Register media upload',
      description:
        "Register your intent to upload media.\n\nThe response includes all of the information needed to upload the media to Pinterest.\n\nTo upload the media, make an HTTP POST request (using `curl`, for example) to `upload_url` using the `Content-Type` header value. Send the media file's contents as the request's `file` parameter and also include all of the parameters from `upload_parameters`.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.",
      successDescription: 'The request has succeeded.',
    })
    .input(MediaUploadCreateRequestSchema)
    .output(MediaUploadSchema),
  getMediaMediaId: oc
    .route({
      method: 'GET',
      path: '/media/{media_id}',
      tags: ['media'],
      summary: 'Get media upload details',
      description:
        'Get details for a registered media upload, including its current status.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ media_id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(MediaSchema),
  getMediaLibraryBusinessesBusinessIdAssets: oc
    .route({
      method: 'GET',
      path: '/media_library/businesses/{business_id}/assets',
      tags: ['media_library'],
      summary: 'Get all assets',
      description:
        'Get media library assets for a business. Assets are reusable image or video\ncreatives at the business level, not Pins. Use this to browse, search, and\nfilter assets from **Media library**.\n\nResults are paginated. The default `page_size` is 25 and the maximum is 250.\nWhen more assets remain, the response includes a `pagination_token`; pass it\nback unchanged to fetch the next page. A request whose filters match nothing\nreturns HTTP 200 with an empty `assets` array, not a 404.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library read access: Admin, Campaign Manager, Analyst, Profile Publisher, or Restricted Owner.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        names: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        asset_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
          ),
        ),
        asset_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MediaLibraryAssetTypeSchema),
          ),
        ),
        has_been_promoted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        from_date: v.optional(PinterestLibISO8601DateFormatSchema),
        to_date: v.optional(PinterestLibISO8601DateFormatSchema),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort_order: v.optional(MediaLibrarySortOrderSchema),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        pagination_token: v.optional(v.string()),
      }),
    )
    .output(MediaLibraryAssetsListResponseSchema),
  postMediaLibraryBusinessesBusinessIdAssets: oc
    .route({
      method: 'POST',
      path: '/media_library/businesses/{business_id}/assets',
      tags: ['media_library'],
      summary: 'Create asset(s)',
      description:
        'Create one or more media library assets for a business. Assets are reusable\nimage or video creatives at the business level, not Pins. Use them later in\nads without creating a Pin first.\n\nBefore creating a media library asset:\n- [Register the media upload](/docs/api/v5/media-create/).\n- Upload the asset file to the Pinterest Media AWS bucket using the URL and\n  metadata returned to you in the preceding step.\n- [Confirm the upload](/docs/api/v5/media-get/).\n\nGet [detailed steps for uploading assets](/docs/work-with-ads/manage-media-library-assets/).\n\nYou will use the `media_id` returned in the first step to create the media\nlibrary asset in this endpoint.\n\nA request with multiple assets succeeds if at least one asset is created,\neven if the others fail.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        assets: v.pipe(
          v.pipe(v.array(MediaLibraryAssetCreateEntrySchema), v.minLength(1), v.maxLength(100)),
          v.description('Assets to create'),
        ),
      }),
    )
    .output(MediaLibraryAssetsCreateResultSchema),
  deleteMediaLibraryBusinessesBusinessIdAssets: oc
    .route({
      method: 'DELETE',
      path: '/media_library/businesses/{business_id}/assets',
      tags: ['media_library'],
      summary: 'Remove asset(s)',
      description:
        'Delete one or more media library assets for a business. Assets are\nreusable image or video creatives at the business level, not Pins.\nAt most 100 assets per request. Duplicate IDs in the same request are\ncounted once, and an ID that is already deleted counts as a success.\nAfter a successful delete, GET for that `asset_id` returns 404.\n\nPer-asset outcomes are reported in the response body, not in the HTTP\nstatus: an authorized, well-formed request returns 200 even when some\nor all of the requested assets were not deleted. Read `status` for the\noverall outcome and `failures` for the reason each asset was not\ndeleted.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library edit access: Admin, Campaign Manager, or Profile Publisher.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PinterestLibIntegerFormatTypeSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
      }),
    )
    .output(MediaLibraryAssetsDeleteResultSchema),
  patchMediaLibraryBusinessesBusinessIdAssets: oc
    .route({
      method: 'PATCH',
      path: '/media_library/businesses/{business_id}/assets',
      tags: ['media_library'],
      summary: 'Edit asset(s)',
      description:
        'Edit one or more media library assets for a business. Assets are\nreusable image or video creatives at the business level, not Pins. Use\nthis to rename assets and update their tags in **Media library**.\nThis does not replace the image or video file.\n\nThe editable fields are `name` and `tags`. Omitting a field, or sending\nit as `null`, leaves it unchanged. To change tags, send the full\nreplacement list; send an empty list (`[]`) to remove all tags. The name\ncan be changed but not cleared. Each entry must set at least one of\n`name` or `tags`, and at most 100 assets may be edited per request.\n\nPer-asset outcomes are reported in the response body, not in the HTTP\nstatus: an authorized, well-formed request returns 200 even when some or\nall of the requested assets were not updated. Read `status` for the\noverall outcome and `results` for each asset. Entries in `results` are\nreturned in the same order as the request `assets`. A successful entry\ncarries `asset.asset_id`; on failure the `asset` snapshot is omitted, so\nmatch failures to the request by position.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library edit access: Admin, Campaign Manager, or Profile Publisher.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        assets: v.pipe(
          v.pipe(v.array(MediaLibraryAssetUpdateEntrySchema), v.minLength(1), v.maxLength(100)),
          v.description('Assets to update. Each entry is identified by its `asset_id`.'),
        ),
      }),
    )
    .output(MediaLibraryAssetsUpdateResultSchema),
  getMediaLibraryBusinessesBusinessIdAssetsAssetId: oc
    .route({
      method: 'GET',
      path: '/media_library/businesses/{business_id}/assets/{asset_id}',
      tags: ['media_library'],
      summary: 'Get an asset',
      description:
        'Get a single media library asset for a business. Assets are reusable image\nor video creatives at the business level, not Pins. Use this to retrieve\none asset from **Media library**.\n\nThe asset must belong to the owner business in the path. The response is\nan `IMAGE` or `VIDEO` asset.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library read access: Admin, Campaign Manager, Analyst, Profile Publisher, or Restricted Owner.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    )
    .output(MediaLibraryAssetSchema),
  getMerchantMerchantIdStatus: oc
    .route({
      method: 'GET',
      path: '/merchant/{merchant_id}/status',
      tags: ['merchant_status'],
      summary: 'Get merchant status',
      description: 'Get the approval status of a merchant, including any pending reasons.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ merchant_id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(MerchantStatusResponseSchema),
  postNotifications: oc
    .route({
      method: 'POST',
      path: '/notifications',
      tags: ['notification'],
      summary: 'Receive notifications from external partners.',
      description:
        "Used by third-party partners to send notifications to Pinterest. These notifications could be specific for your use-case or generic notification that are accepted by Pinterests' systems. This API is gated and you need to request access to this feature.",
      successDescription: 'The request has succeeded.',
    })
    .input(NotificationPostRequestSchema)
    .output(NotificationResponseSchema),
  postOauthConversionToken: oc
    .route({
      method: 'POST',
      path: '/oauth/conversion_token',
      tags: ['oauth'],
      summary: 'Generate OAuth access token for conversion API',
      description:
        'Generate a new and long-lived OAuth access token dedicated for sending conversions using a valid access token.',
      successDescription: 'The request has succeeded.',
    })
    .output(ConversionAccessTokenSchema),
  postOauthToken: oc
    .route({
      method: 'POST',
      path: '/oauth/token',
      tags: ['oauth'],
      summary: 'Generate OAuth access token',
      description:
        'Generate a new OAuth access token using an authorization code; or refresh an existing one using a continuous refresh token.\n\nFollow the complete steps for [requesting and refreshing tokens](/docs/getting-started/set-up-authentication-and-authorization/).\n\n**Note:** If your app was created **before September 25, 2025**, make sure to set the `continuous_refresh` parameter to `true` to use the continuous refresh token (60-day expiration, refreshable indefinitely). Pinterest no longer supports the legacy refresh token (365-day expiration, hard limit).\n\nDisregard this note if your app was activated on or after September 25, 2025. You are automatically using the continuous refresh token.\n\nUse [Token Debugger](/docs/developer-tools/token-debugger/) to validate and inspect your access token.\n',
      successDescription: 'The request has succeeded.',
    })
    .output(OauthAccessTokenSchema),
  postOauthTokenRevoke: oc.route({
    method: 'POST',
    path: '/oauth/token/revoke',
    tags: ['oauth'],
    summary: 'Revoke a token',
    description:
      'Revokes an access or refresh token. Only tokens issued for system users are currently supported. Revoked tokens become immediately invalid and unusable.',
    successDescription: 'The request has succeeded.',
  }),
  getOverlayAssignmentRules: oc
    .route({
      method: 'GET',
      path: '/overlay_assignment_rules',
      tags: ['overlay_assignment_rules'],
      summary: 'Get overlay assignment rules',
      description:
        'Get a list of overlay assignment rules. Overlay assignment rules define which overlays should be applied to catalog products based on filter criteria.',
      successDescription: 'The request has succeeded.',
    })
    .output(v.array(OverlayAssignmentRuleSchema)),
  postOverlayAssignmentRules: oc
    .route({
      method: 'POST',
      path: '/overlay_assignment_rules',
      tags: ['overlay_assignment_rules'],
      summary: 'Create overlay assignment rule',
      description:
        "Create an overlay assignment rule. Overlay assignment rules define which overlays should be applied to catalog products based on filter criteria. To apply a rule to an ad account's products, create it with the ad account owner's access token.\n\nThis endpoint allows you to:\n- Define filter criteria to match specific products in your catalog\n- Assign an overlay to be applied to those matching products\n- Reference overlays by either merchant-provided IDs or global overlay IDs\n",
      successDescription: 'The request has succeeded.',
    })
    .input(OverlayAssignmentRuleCreateSchema)
    .output(OverlayAssignmentRuleSchema),
  getOverlayAssignmentRulesId: oc
    .route({
      method: 'GET',
      path: '/overlay_assignment_rules/{id}',
      tags: ['overlay_assignment_rules'],
      summary: 'Get overlay assignment rule',
      description:
        'Get an overlay assignment rule by ID. Overlay assignment rules define which overlays should be applied to catalog products based on filter criteria.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(OverlayAssignmentRuleSchema),
  deleteOverlayAssignmentRulesId: oc
    .route({
      method: 'DELETE',
      path: '/overlay_assignment_rules/{id}',
      tags: ['overlay_assignment_rules'],
      summary: 'Delete overlay assignment rule',
      description:
        'Delete an overlay assignment rule by ID. This will stop applying the specified overlays to matching products.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(OverlayAssignmentRuleSchema),
  patchOverlayAssignmentRulesId: oc
    .route({
      method: 'PATCH',
      path: '/overlay_assignment_rules/{id}',
      tags: ['overlay_assignment_rules'],
      summary: 'Update overlay assignment rule',
      description:
        'Update an overlay assignment rule by ID. You can update the name, overlay references, and filter criteria.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
        filters: v.optional(
          v.pipe(
            OverlayAssignmentRuleFiltersUpdateSchema,
            v.description(
              'Filter criteria used to determine which products should receive the overlays.',
            ),
            v.metadata({
              examples: [{ any_of: [{ ITEM_ID: { values: ['SKU-1001', 'SKU-1002'] } }] }],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('Name of the overlay assignment rule. Max length 100 characters.'),
            v.metadata({ examples: ['Summer Sale Rule'] }),
          ),
        ),
        overlay_ids: v.optional(
          v.pipe(
            v.array(PinterestLibIntegerFormatTypeSchema),
            v.description(
              "List of overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by Pinterest's internal IDs.\nEach ID should be a string-formatted integer.\nReference one overlay per rule.",
            ),
            v.metadata({ examples: [['123456']] }),
          ),
        ),
        user_overlay_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of merchant-provided overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by your own custom IDs.\nReference one overlay per rule.',
            ),
            v.metadata({ examples: [['summer-sale-01']] }),
          ),
        ),
      }),
    )
    .output(OverlayAssignmentRuleSchema),
  getOverlays: oc
    .route({
      method: 'GET',
      path: '/overlays',
      tags: ['overlays'],
      summary: 'Get overlays',
      description:
        'Get a list of overlays. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(OverlaySchema) }),
    ),
  postOverlays: oc
    .route({
      method: 'POST',
      path: '/overlays',
      tags: ['overlays'],
      summary: 'Create overlay',
      description:
        "Create a new overlay. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods. To use an overlay in an ad account's ad groups, create it with the ad account owner's access token.",
      successDescription: 'The request has succeeded.',
    })
    .input(OverlayCreateSchema)
    .output(OverlaySchema),
  getOverlaysId: oc
    .route({
      method: 'GET',
      path: '/overlays/{id}',
      tags: ['overlays'],
      summary: 'Get overlay',
      description:
        'Get an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(OverlaySchema),
  deleteOverlaysId: oc
    .route({
      method: 'DELETE',
      path: '/overlays/{id}',
      tags: ['overlays'],
      summary: 'Delete overlay',
      description:
        'Delete an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(OverlaySchema),
  patchOverlaysId: oc
    .route({
      method: 'PATCH',
      path: '/overlays/{id}',
      tags: ['overlays'],
      summary: 'Update overlay',
      description:
        'Update an overlay by ID. Overlays are transparent PNG images that Pinterest draws on product images in shopping ads during specific time periods.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
        end_time: v.optional(
          v.pipe(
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
            v.description(
              'End time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch. Must be greater than start_time when set.',
            ),
            v.metadata({ examples: [1620086400] }),
          ),
        ),
        images_input: v.optional(
          v.pipe(
            OverlayImagesRequestUpdateSchema,
            v.description(
              'Overlay images input for create/update requests. Accepts either base64-encoded image data or image URLs with aspect ratios.',
            ),
            v.metadata({
              examples: [
                {
                  source_type: 'image_url',
                  items: [
                    {
                      ratio: 'ONE_TO_ONE',
                      url: 'https://example.com/overlays/summer-sale-1x1.png',
                    },
                    {
                      ratio: 'TWO_TO_THREE',
                      url: 'https://example.com/overlays/summer-sale-2x3.png',
                    },
                  ],
                },
              ],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('Name of the overlay. Max length 100 characters.'),
            v.metadata({ examples: ['Summer Sale 2026'] }),
          ),
        ),
        start_time: v.optional(
          v.pipe(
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
            v.description(
              'Start time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch.',
            ),
            v.metadata({ examples: [1620000000] }),
          ),
        ),
        user_overlay_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'Merchant-provided overlay ID for external reference. Max length 50 characters when provided.',
            ),
            v.metadata({ examples: ['summer-sale-01'] }),
          ),
        ),
      }),
    )
    .output(OverlaySchema),
  getPins: oc
    .route({
      method: 'GET',
      path: '/pins',
      tags: ['pins'],
      summary: 'List Pins',
      description:
        '    Get a list of the Pins owned by the "operation user_account".\n    - By default, the "operation user_account" is the token user_account.\n    - All Pins owned by the "operation user_account" are included, regardless of who owns the board they are on.\n\n    Optional: Business Access: Specify an `ad_account_id` to use the owner of that ad_account as the "operation user_account".\n\n    Disclaimer: There are known performance issues when filtering by field `creative_type` and including protected pins.\n    If your request is timing out in this scenario, we encourage you to use [GET List Pins on Board](/docs/api/v5/#operation/boards/list_pins).',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        pin_filter: v.optional(PinFilterSchema),
        pin_metrics: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_protected_pins: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        pin_type: v.optional(PinTypeSchema),
        creative_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CreativeTypeSchema),
          ),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        domain: v.optional(v.string()),
        domains: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(100),
          ),
        ),
        include_product_tag_obj: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PinSchema) })),
  postPins: oc
    .route({
      method: 'POST',
      path: '/pins',
      tags: ['pins'],
      summary: 'Create Pin',
      description:
        ' Create a Pin on a board or board section owned by the "operation user_account".\n\n Note: If the current "operation user_account" (defined by the access token) has access to another user\'s Ad Accounts via Pinterest Business Access, you can modify your request to make use of the current operation_user_account\'s permissions to those Ad Accounts by including the ad_account_id in the path parameters for the request (e.g. .../?ad_account_id=12345&...).\n\n- This function is intended solely for publishing new content created by the user. If you are interested in saving content created by others to your Pinterest boards, sometimes called \'curated content\', please use our [Save button](/docs/web-features/add-ons-overview/) instead. For more tips on creating fresh content for Pinterest, review our [Content App Solutions Guide](/docs/api-features/content-overview/).\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-image-pins)** about image Pin creation.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        ai_disclosures: v.optional(
          v.pipe(
            AiDisclosuresSchema,
            v.description('AI disclosure declarations the creator has made about this Pin.'),
          ),
        ),
        alt_text: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(500)))),
        board_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description('The board to which this Pin belongs.'),
          ),
        ),
        board_section_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
            v.description('The board section to which this Pin belongs.'),
          ),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(800)))),
        dominant_color: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Dominant pin color. Hex number, e.g. `#6E7874`.'),
          ),
        ),
        is_removable: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'If you set it to `true`, the Pin becomes ad-only and is automatically added to an "Ad-only Pins" board; so, you do not have to specify a `board_id`.\n**Note:** Ad-only pins cannot be repinned.',
            ),
          ),
        ),
        link: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(2048)))),
        media_source: v.optional(PinMediaSourceSchema),
        parent_pin_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
            v.description(
              'The source pin id if this pin was saved from another pin. [Learn more](https://help.pinterest.com/article/save-pins-on-pinterest).',
            ),
          ),
        ),
        sponsor_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
            v.description(
              'The sponsor account id to request paid partnership from.  Currently the field is only available to a list of users in a closed beta.',
            ),
          ),
        ),
        title: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      }),
    )
    .output(PinSchema),
  getPinsAnalytics: oc
    .route({
      method: 'GET',
      path: '/pins/analytics',
      tags: ['pins'],
      summary: 'Get multiple Pin analytics',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet analytics for multiple pins owned by the "operation user_account" - or on a group board that has been shared with this account.\n- The maximum number of pins supported in a single request is 100.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Admin, Analyst.\n- For Pins on secret boards: Admin.\n\nIf Pin was created before `2023-03-20` lifetime metrics will only be available for Video and Idea Pin formats. Lifetime metrics are available for all Pin formats since then.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        pin_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
        app_types: v.optional(v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL')),
        metric_types: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MultiPinsAnalyticsMetricTypesItemSchema),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(v.record(v.string(), PinAnalyticsResponseSchema)),
  getPinsPinId: oc
    .route({
      method: 'GET',
      path: '/pins/{pin_id}',
      tags: ['pins'],
      summary: 'Get Pin',
      description:
        '  Get a Pin owned by the "operation user_account" - or on a group board that has been shared with this account.\n  - By default, the "operation user_account" is the token user_account.\n\n  Optional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n  - For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n  - For Pins on secret boards: Owner, Admin.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        pin_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        pin_metrics: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(PinSchema),
  deletePinsPinId: oc
    .route({
      method: 'DELETE',
      path: '/pins/{pin_id}',
      tags: ['pins'],
      summary: 'Delete Pin',
      description:
        '  Delete a Pins owned by the "operation user_account" - or on a group board that has been shared with this account.\n  - By default, the "operation user_account" is the token user_account.\n\n  Optional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n  - For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n  - For Pins on secret boards: Owner, Admin.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        pin_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(PinSchema),
  patchPinsPinId: oc
    .route({
      method: 'PATCH',
      path: '/pins/{pin_id}',
      tags: ['pins'],
      summary: 'Update Pin',
      description:
        'Update a pin owned by the "operating user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n- For Pins on secret boards: Owner, Admin.\n\n**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        pin_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        ai_disclosures: v.optional(
          v.pipe(
            AiDisclosuresUpdateSchema,
            v.description('AI disclosure declarations the creator has made about this Pin.'),
          ),
        ),
        alt_text: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(500)))),
        board_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d+$/)),
            v.description('The board to which this Pin belongs.'),
          ),
        ),
        board_section_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
            v.description('The board section to which this Pin belongs.'),
          ),
        ),
        carousel_slots: v.optional(
          v.pipe(v.array(CarouselSlotSchema), v.description('Carousel Pin slots data.')),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(800)))),
        link: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(2048)))),
        title: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      }),
    )
    .output(PinSchema),
  getPinsPinIdAnalytics: oc
    .route({
      method: 'GET',
      path: '/pins/{pin_id}/analytics',
      tags: ['pins'],
      summary: 'Get Pin analytics',
      description:
        'Get analytics for a Pin owned by the "operation user_account" - or on a group board that has been shared with this account.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Admin, Analyst.\n- For Pins on secret boards: Admin.\n\nIf Pin was created before `2023-03-20` lifetime metrics will only be available for Video and Idea Pin formats. Lifetime metrics are available for all Pin formats since then.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        pin_id: v.string(),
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
        app_types: v.optional(v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL')),
        metric_types: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(QuerypinanalyticsmetrictypesItemsSchema),
        ),
        split_field: v.optional(v.optional(v.picklist(['NO_SPLIT', 'APP_TYPE']), 'NO_SPLIT')),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(PinAnalyticsResponseSchema),
  getPinsPinIdProductTags: oc
    .route({
      method: 'GET',
      path: '/pins/{pin_id}/product_tags',
      tags: ['product_tags'],
      summary: 'Get product tags for pin',
      description:
        'Retrieve all product tags for a pin.\n- Returns an empty array if the pin has no product tags.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        pin_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(ProductTagsResponseSchema),
  postPinsPinIdProductTags: oc
    .route({
      method: 'POST',
      path: '/pins/{pin_id}/product_tags',
      tags: ['product_tags'],
      summary: 'Add product tags to pin',
      description:
        'Add product tags to a pin. Product tags allow you to tag product pins onto a hero pin.\n- Maximum 24 product tags can be added in a single request.\n- Duplicate pin_ids in the request will result in an error.\n- If any product tag fails eligibility check, the entire request fails (all-or-nothing).\n- If a product tag is already tagged on the pin, it is treated as a no-op success.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        pin_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        product_tags: v.pipe(
          v.pipe(v.array(ProductTagItemSchema), v.minLength(1), v.maxLength(24)),
          v.description('List of product tags to add. Maximum 24 items allowed.'),
        ),
      }),
    )
    .output(ProductTagsResponseSchema),
  postPinsPinIdProductTagsBulkDelete: oc
    .route({
      method: 'POST',
      path: '/pins/{pin_id}/product_tags/bulk-delete',
      tags: ['product_tags'],
      summary: 'Delete product tags from pin',
      description:
        'Delete product tags from a pin.\n- If a product tag is not found on the pin, it is treated as a no-op success.',
      successStatus: 204,
      successDescription: 'Resource deleted successfully.',
    })
    .input(
      v.object({
        pin_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        product_tags: v.pipe(
          v.pipe(v.array(ProductTagItemSchema), v.minLength(1), v.maxLength(24)),
          v.description('List of product tags to delete.'),
        ),
      }),
    ),
  postPinsPinIdSave: oc
    .route({
      method: 'POST',
      path: '/pins/{pin_id}/save',
      tags: ['pins'],
      summary: 'Save Pin',
      description:
        'Save a Pin on a board or board section owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n- For Pins on secret boards: Owner, Admin.\n\n- Any Pin type can be saved: image Pin, video Pin, Idea Pin, product Pin, etc.\n- Any public Pin can be saved given a pin ID.',
      successStatus: 201,
      successDescription:
        'The request has succeeded and a new resource has been created as a result.',
    })
    .input(
      v.object({
        pin_id: v.string(),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        board_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
            v.description('Unique identifier of the board to which the pin will be saved.'),
          ),
        ),
        board_section_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
            v.description('Unique identifier of the board section to which the pin will be saved.'),
          ),
        ),
      }),
    )
    .output(PinSchema),
  getResourcesAdAccountCountries: oc
    .route({
      method: 'GET',
      path: '/resources/ad_account_countries',
      tags: ['resources'],
      summary: 'Get ad accounts countries',
      description: 'Get Ad Accounts countries',
      successDescription: 'The request has succeeded.',
    })
    .output(v.object({ items: v.array(AdAccountsCountrySchema) })),
  getResourcesDeliveryMetrics: oc
    .route({
      method: 'GET',
      path: '/resources/delivery_metrics',
      tags: ['resources'],
      summary: "Get available metrics' definitions",
      description:
        'Get the definitions for ads and organic metrics available across both synchronous and asynchronous report endpoints.\nThe `display_name` attribute will match how the metric is named in our native tools like Ads Manager.\nSee [Organic Analytics](/docs/api-features/analytics-overview/) and [Ads Analytics](/docs/api-features/ads-reporting/) for more information.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ report_type: v.optional(ReportTypeSchema) }))
    .output(v.object({ items: v.array(DeliveryMetricsResponseItemsItemsSchema) })),
  getResourcesLeadFormQuestions: oc.route({
    method: 'GET',
    path: '/resources/lead_form_questions',
    tags: ['resources'],
    summary: 'Get lead form questions',
    description:
      'Get a list of all lead form question type names. Some questions might not be used.\n\n**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
    successDescription: 'The request has succeeded.',
  }),
  getResourcesMetricsReadyState: oc
    .route({
      method: 'GET',
      path: '/resources/metrics_ready_state',
      tags: ['resources'],
      summary: 'Get metrics ready state',
      description:
        'Learn whether conversion or non-conversion metrics are finalized and ready to query.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ date: v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)) }))
    .output(BookClosedSchema),
  getResourcesTargetingInterestsInterestId: oc
    .route({
      method: 'GET',
      path: '/resources/targeting/interests/{interest_id}',
      tags: ['resources'],
      summary: 'Get interest details',
      description:
        'Get details of a specific interest given interest ID.\n\nClick [here](https://docs.google.com/spreadsheets/d/1HxL-0Z3p2fgxis9YBP2HWC3tvPrs1hAuHDRtH-NJTIM/edit#gid=118370875) for a spreadsheet listing interests and their IDs.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ interest_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }))
    .output(SingleInterestTargetingOptionSchema),
  getResourcesTargetingTargetingType: oc
    .route({
      method: 'GET',
      path: '/resources/targeting/{targeting_type}',
      tags: ['resources'],
      summary: 'Get targeting options',
      description:
        '    You can use targeting values in ads placement to define your intended audience.\n\n    Targeting metrics are organized around targeting specifications.\n\n    For more information on ads targeting, see [Audience targeting](https://help.pinterest.com/en/business/article/audience-targeting).\n\n    **Sample return:**\n\n    ```\n    [{"36313": "Australia: Moreton Bay - North", "124735": "Canada: North Battleford", "36109": "Australia: Murray", "36108": "Australia: Mid North Coast", "36101": "Australia: Capital Region", "811": "U.S.: Reno", "36103": "Australia: Central West", "36102": "Australia: Central Coast", "36105": "Australia: Far West and Orana", "36104": "Australia: Coffs Harbour - Grafton", "36107": "Australia: Illawarra", "36106": "Australia: Hunter Valley Exc Newcastle", "554017": "New Zealand: Wanganui", "554016": "New Zealand: Marlborough", "554015": "New Zealand: Gisborne", "554014": "New Zealand: Tararua", "554013": "New Zealand: Invercargill", "GR": "Greece", "554011": "New Zealand: Whangarei", "554010": "New Zealand: Far North", "717": "U.S.: Quincy-Hannibal-Keokuk", "716": "U.S.: Baton Rouge",...}]\n    ```',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        targeting_type: PublicTargetingTypeSchema,
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        client_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        oauth_signature: v.optional(v.string()),
        timestamp: v.optional(v.pipe(v.string(), v.regex(/\d+/))),
      }),
    )
    .output(v.array(TargetingOptionSchema)),
  getSearchBoards: oc
    .route({
      method: 'GET',
      path: '/search/boards',
      tags: ['search'],
      summary: "Search user's boards",
      description:
        'Search for boards for the "operation user_account". This includes boards of all board types.\n- By default, the "operation user_account" is the token user_account.\n\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access](/docs/getting-started/using-business-access/) for more information.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        query: v.optional(v.string()),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(BoardSchema) }),
    ),
  getSearchPartnerPins: oc
    .route({
      method: 'GET',
      path: '/search/partner/pins',
      tags: ['search'],
      summary: 'Search pins by a given search term',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet the top 10 Pins by a given search term.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        term: v.string(),
        country_code: v.string(),
        bookmark: v.optional(v.string()),
        locale: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(SummaryPinSchema) }),
    ),
  getSearchPins: oc
    .route({
      method: 'GET',
      path: '/search/pins',
      tags: ['search'],
      summary: "Search user's Pins",
      description:
        'Search for pins for the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access](/docs/getting-started/using-business-access/) for more information.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        query: v.string(),
        bookmark: v.optional(v.string()),
      }),
    )
    .output(v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(PinSchema) })),
  getTermsRelated: oc
    .route({
      method: 'GET',
      path: '/terms/related',
      tags: ['terms'],
      summary: 'List related terms',
      description:
        "Get a list of terms logically related to each input term.\n\nExample: the term 'workout' would list related terms like 'one song workout', 'yoga workout', 'workout motivation', etc.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        terms: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(RelatedTermsSchema),
  getTermsSuggested: oc
    .route({
      method: 'GET',
      path: '/terms/suggested',
      tags: ['terms'],
      summary: 'List suggested terms',
      description:
        "Get popular search terms that begin with your input term.\n\nExample: 'sport' would return popular terms like 'sports bar' and 'sportswear', but not 'motor sports' since the phrase does not begin with the given term.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        term: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10),
              ),
              '4',
            ),
            v.metadata({ default: 4 }),
          ),
        ),
      }),
    )
    .output(TermsSuggestedResponseSchema),
  getTrendsEditorialArticles: oc
    .route({
      method: 'GET',
      path: '/trends/editorial_articles',
      tags: ['trends'],
      summary: 'Returns editorial articles for a given region',
      description:
        '  Get a list of published editorial articles. Translations of the editorials will be provided if available; otherwise, the default language will be English.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ region: ProductCategoryRegionSchema }))
    .output(v.array(TrendsEditorialSchema)),
  getTrendsKeywordsRegionTopTrendType: oc
    .route({
      method: 'GET',
      path: '/trends/keywords/{region}/top/{trend_type}',
      tags: ['keywords'],
      summary: 'List trending keywords',
      description:
        'Get the top trending search keywords among the Pinterest user audience.\n\nTrending keywords can be used to inform ad targeting, budget strategy, and creative decisions about which products and Pins will resonate with your audience.\n\nGeographic, demographic and interest-based filters are available to narrow down to the top trends among a specific audience. Multiple trend types are supported that can be used to identify newly-popular, evergreen or seasonal keywords.\n\nFor an interactive way to explore this data, please visit [trends.pinterest.com](https://trends.pinterest.com).',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        region: TrendsSupportedRegionSchema,
        trend_type: TrendTypeSchema,
        interests: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TrendsL1InterestSchema),
          ),
        ),
        genders: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TrendsGenderFilterSchema),
          ),
        ),
        ages: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TrendsAgeBucketSchema),
          ),
        ),
        include_keywords: v.optional(KeywordListSchema),
        normalize_against_group: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        include_demographics: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(TrendingKeywordsResponseSchema),
  getTrendsProductCategoriesDetails: oc
    .route({
      method: 'GET',
      path: '/trends/product_categories/details',
      tags: ['trends'],
      summary: 'Get product category details',
      description:
        '  Enables advertisers to retrieve demographic information, related pins, and trend lines for specified product categories',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        product_categories: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ProductCategoryEnumSchema),
          v.minLength(1),
          v.maxLength(20),
        ),
        region: ProductCategoryRegionSchema,
        lookback_window: v.optional(
          v.pipe(
            v.optional(ProductCategoryDetailLookbackWindowSchema, '365'),
            v.metadata({ default: 365 }),
          ),
        ),
        engagement_type: v.optional(
          v.optional(ProductCategoriesEngagementTypeSchema, 'ENGAGEMENT'),
        ),
      }),
    )
    .output(v.array(ProductCategoryDetailsSchema)),
  getTrendsProductCategoriesTrending: oc
    .route({
      method: 'GET',
      path: '/trends/product_categories/trending',
      tags: ['trends'],
      summary: 'Get a list of growing Shopping Product Categories',
      description:
        '  Get a list of growing Shopping Product Categories in ranked order allowing filtering by engagement type, vertical, age, and gender.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        region: ProductCategoryRegionSchema,
        verticals: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VerticalProductCategorySchema),
          ),
        ),
        ages: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AgeTrendsBucketSchema),
          ),
        ),
        genders: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(GenderBucketSchema),
          ),
        ),
        engagement_type: v.optional(
          v.optional(ProductCategoriesEngagementTypeSchema, 'ENGAGEMENT'),
        ),
      }),
    )
    .output(v.array(TrendingProductCategorySchema)),
  getTrendsTopicsFeatured: oc
    .route({
      method: 'GET',
      path: '/trends/topics/featured',
      tags: ['trends'],
      summary: 'Get featured topics',
      description:
        '  Enables advertisers to pull top five trending topics by interest and market, at full parity with the Pinterest Trends UI.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({ interest: v.optional(InterestsEnumSchema), region: ProductCategoryRegionSchema }),
    )
    .output(v.array(FeaturedTrendSchema)),
  getUserAccount: oc
    .route({
      method: 'GET',
      path: '/user_account',
      tags: ['user_account'],
      summary: 'Get user account',
      description:
        'Get account information for the "operation user_account"\n- By default, the "operation user_account" is the token user_account.\n\n[Understanding Business Access]: https://developers.pinterest.com/docs/getting-started/using-business-access/ "Understanding Business Access"\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access] for more information.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(AccountSchema),
  getUserAccountAnalytics: oc
    .route({
      method: 'GET',
      path: '/user_account/analytics',
      tags: ['user_account'],
      summary: 'Get user account analytics',
      description:
        'Get analytics for the "operation user_account"\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
      successDescription: 'The request has succeeded.',
    })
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
        from_claimed_content: v.optional(
          v.optional(v.picklist(['OTHER', 'CLAIMED', 'BOTH']), 'BOTH'),
        ),
        pin_format: v.optional(
          v.optional(
            v.picklist([
              'ALL',
              'ORGANIC_IMAGE',
              'ORGANIC_PRODUCT',
              'ORGANIC_VIDEO',
              'ADS_STANDARD',
              'ADS_PRODUCT',
              'ADS_VIDEO',
              'ADS_IDEA',
            ]),
            'ALL',
          ),
        ),
        app_types: v.optional(v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL')),
        content_type: v.optional(v.optional(v.picklist(['ALL', 'PAID', 'ORGANIC']), 'ALL')),
        source: v.optional(v.optional(v.picklist(['ALL', 'YOUR_PINS', 'OTHER_PINS']), 'ALL')),
        metric_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QuerymetrictypesItemsSchema),
          ),
        ),
        split_field: v.optional(
          v.optional(
            v.picklist(['NO_SPLIT', 'APP_TYPE', 'OWNED_CONTENT', 'SOURCE', 'PIN_FORMAT']),
            'NO_SPLIT',
          ),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(AnalyticsResponseSchema),
  getUserAccountAnalyticsTopPins: oc
    .route({
      method: 'GET',
      path: '/user_account/analytics/top_pins',
      tags: ['user_account'],
      summary: 'Get user account top pins analytics',
      description:
        'Gets analytics data about a user\'s top pins (limited to the top 50).\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
      successDescription: 'The request has succeeded.',
    })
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
        sort_by: TopPinsSortBySchema,
        from_claimed_content: v.optional(
          v.optional(v.picklist(['OTHER', 'CLAIMED', 'BOTH']), 'BOTH'),
        ),
        pin_format: v.optional(
          v.optional(
            v.picklist([
              'ALL',
              'ORGANIC_IMAGE',
              'ORGANIC_PRODUCT',
              'ORGANIC_VIDEO',
              'ADS_STANDARD',
              'ADS_PRODUCT',
              'ADS_VIDEO',
              'ADS_IDEA',
            ]),
            'ALL',
          ),
        ),
        app_types: v.optional(v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL')),
        content_type: v.optional(v.optional(v.picklist(['ALL', 'PAID', 'ORGANIC']), 'ALL')),
        source: v.optional(v.optional(v.picklist(['ALL', 'YOUR_PINS', 'OTHER_PINS']), 'ALL')),
        metric_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QuerymetrictypesItemsSchema),
          ),
        ),
        num_of_pins: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        created_in_last_n_days: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [30] }),
            v.transform((input) => Number(input)),
            v.literal(30),
          ),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(TopPinsAnalyticsResponseSchema),
  getUserAccountAnalyticsTopVideoPins: oc
    .route({
      method: 'GET',
      path: '/user_account/analytics/top_video_pins',
      tags: ['user_account'],
      summary: 'Get user account top video pins analytics',
      description:
        'Gets analytics data about a user\'s top video pins (limited to the top 50).\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".',
      successDescription: 'The request has succeeded.',
    })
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
        sort_by: TopVideoPinsSortBySchema,
        from_claimed_content: v.optional(
          v.optional(v.picklist(['OTHER', 'CLAIMED', 'BOTH']), 'BOTH'),
        ),
        pin_format: v.optional(
          v.optional(
            v.picklist([
              'ALL',
              'ORGANIC_IMAGE',
              'ORGANIC_PRODUCT',
              'ORGANIC_VIDEO',
              'ADS_STANDARD',
              'ADS_PRODUCT',
              'ADS_VIDEO',
              'ADS_IDEA',
            ]),
            'ALL',
          ),
        ),
        app_types: v.optional(v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL')),
        content_type: v.optional(v.optional(v.picklist(['ALL', 'PAID', 'ORGANIC']), 'ALL')),
        source: v.optional(v.optional(v.picklist(['ALL', 'YOUR_PINS', 'OTHER_PINS']), 'ALL')),
        metric_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QueryvideopinmetrictypesItemsSchema),
          ),
        ),
        num_of_pins: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        created_in_last_n_days: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [30] }),
            v.transform((input) => Number(input)),
            v.literal(30),
          ),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(TopVideoPinsAnalyticsResponseSchema),
  getUserAccountBusinesses: oc
    .route({
      method: 'GET',
      path: '/user_account/businesses',
      tags: ['user_account'],
      summary: 'List linked businesses',
      description: 'Get a list of your linked business accounts.',
      successDescription: 'The request has succeeded.',
    })
    .output(v.array(LinkedBusinessSchema)),
  getUserAccountFollowers: oc
    .route({
      method: 'GET',
      path: '/user_account/followers',
      tags: ['user_account'],
      summary: 'List followers',
      description: 'Get a list of your followers.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(FollowUserSchema) }),
    ),
  getUserAccountFollowing: oc
    .route({
      method: 'GET',
      path: '/user_account/following',
      tags: ['user_account'],
      summary: 'List following',
      description: 'Get a list of who a certain user follows.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        explicit_following: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        feed_type: v.optional(UserFollowingFeedTypeSchema),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(FollowUserSchema) }),
    ),
  getUserAccountFollowingBoards: oc
    .route({
      method: 'GET',
      path: '/user_account/following/boards',
      tags: ['user_account'],
      summary: 'List following boards',
      description:
        'Get a list of the boards a user follows. The request returns a board summary object array.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        explicit_following: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(BoardSchema) }),
    ),
  postUserAccountFollowingUsername: oc
    .route({
      method: 'POST',
      path: '/user_account/following/{username}',
      tags: ['user_account'],
      summary: 'Follow user',
      description: 'Use this request, as a signed-in user, to follow another user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        username: v.pipe(v.string(), v.regex(/(?!^\d+$)^.+$/)),
        auto_follow: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '  Whether this request comes as result of auto-follow after clicking on a link.\n  Follow links can be used by partners on their site or in emails.\n  Only selected partners can be followed this way. We verify that partner can be auto-followed.',
            ),
          ),
        ),
      }),
    )
    .output(FollowUserSchema),
  getUserAccountWebsites: oc
    .route({
      method: 'GET',
      path: '/user_account/websites',
      tags: ['user_account'],
      summary: 'Get user websites',
      description: 'Get user websites, claimed or not',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(UserWebsiteSchema) }),
    ),
  postUserAccountWebsites: oc
    .route({
      method: 'POST',
      path: '/user_account/websites',
      tags: ['user_account'],
      summary: 'Verify website',
      description: 'Verify a website as a signed-in user.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        verification_method: v.optional(
          v.pipe(
            v.optional(WebsiteVerificationMethodSchema, 'METATAG'),
            v.description('Method used to verify website ownership.'),
          ),
        ),
        website: v.optional(v.pipe(v.string(), v.description('Website with path or domain only'))),
      }),
    )
    .output(UserWebsiteSchema),
  deleteUserAccountWebsites: oc
    .route({
      method: 'DELETE',
      path: '/user_account/websites',
      tags: ['user_account'],
      summary: 'Unverify website',
      description: 'Unverify a website verified by the signed-in user.',
      successDescription: 'The request has succeeded.',
    })
    .input(v.object({ website: v.string() }))
    .output(UserWebsiteSchema),
  getUserAccountWebsitesVerification: oc
    .route({
      method: 'GET',
      path: '/user_account/websites/verification',
      tags: ['user_account'],
      summary: 'Get user verification code for website claiming',
      description: 'Get verification code for user to install on the website to claim it.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    )
    .output(UserWebsiteVerificationSchema),
  getUsersUsernameInterestsFollow: oc
    .route({
      method: 'GET',
      path: '/users/{username}/interests/follow',
      tags: ['user_account'],
      summary: 'List following interests',
      description: "Get a list of a user's following interests in one place.",
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        username: v.pipe(v.string(), v.regex(/(?!^\d+$)^.+$/)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(InterestSchema) }),
    ),
}
