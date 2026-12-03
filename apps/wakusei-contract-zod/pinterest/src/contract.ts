import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        include_shared_accounts: z.stringbool().default(true).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(AdAccountSchema),
      }),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AbTestSchema) }),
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
      z.object({
        ab_test_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(AdGroupsAnalyticsMetricsSchema)),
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
      z.object({
        ad_group_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
        request_id: z
          .string()
          .meta({ description: 'The request_id returned from the GET uploads endpoint.' }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_id: z.string().regex(/^\d+$/).max(18),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AdSchema) }),
    ),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    .output(z.array(AdsAnalyticsSchema)),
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
      z.object({
        ad_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
    .output(z.object({ items: z.array(AdvertiserDefinedEventSchema) })),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        items: z
          .array(AdvertiserDefinedEventInputSchema)
          .min(1)
          .meta({ description: 'List of advertiser defined events to create or update' }),
      }),
    )
    .output(z.object({ items: z.array(AdvertiserDefinedEventProcessingRecordSchema) })),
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
    .output(z.object({ items: z.array(AdvertiserDefinedEventProcessingRecordSchema) })),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        items: z
          .array(AdvertiserDefinedEventInputSchema)
          .min(1)
          .meta({ description: 'List of advertiser defined events to create or update' }),
      }),
    )
    .output(z.object({ items: z.array(AdvertiserDefinedEventProcessingRecordSchema) })),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    .output(z.array(AdAccountAnalyticsItemsSchema)),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        audience_id: z.string().regex(/^\d+$/).max(18),
        account_type: AudienceAccountTypeSchema.default('AD_ACCOUNT'),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        audience_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        billing_invoice_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        is_active: z.stringbool(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        create: BulkUpsertRequestCreateSchema.exactOptional(),
        update: BulkUpsertRequestUpdateSchema.exactOptional(),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bulk_request_id: z.string(),
        include_details: z.stringbool().default(false).exactOptional(),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        ad_group_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdGroupIdTypeSchema).min(1).max(250),
        ),
      }),
    )
    .output(z.array(CampaignAdPreviewSchema)),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    .output(z.array(CampaignsAnalyticsMetricsSchema)),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
      z.object({
        campaign_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        deletion_targets: ConversionDeletionRequestTargetsSchema.meta({
          description:
            'Object containing the targets of the conversion deletion request. Users can be identified with user_emails, epiks, or both within the same request.',
        }),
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
      z.object({
        request_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        request_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        lookback_period: LookbackPeriodOptionsSchema,
        source_platform: SourcePlatformOptionsSchema.exactOptional(),
        ingestion_source: IngestionSourceOptionsSchema.exactOptional(),
      }),
    )
    .output(z.array(EventQualityScoreSchema)),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        filter_deleted: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.object({ items: z.array(ConversionTagSchema) })),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        conversion_tag_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        customer_list_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        customer_list_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        customer_list_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        audience_ids: z
          .array(z.string())
          .meta({ description: 'Audience IDs included in the customer segment.' }),
        name: z.string().meta({ description: 'Customer segment name.' }),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
    .output(z.object({ items: z.array(AudienceDefinitionSchema) })),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(KeywordSchema) }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        keywords: z.array(KeywordCreateItemSchema).meta({ description: 'Keywords' }),
        parent_id: z.string().meta({ description: 'Keyword data' }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        keywords: z
          .array(KeywordUpdateItemSchema)
          .meta({ description: 'Keywords' })
          .exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(LabelSchema) }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        labels: z
          .array(LabelUpdateItemSchema)
          .meta({ description: 'Labels that you are applying to the campaign.' }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        label_id: z.string(),
        entity_ids: z.array(z.string()).meta({ description: 'Entity IDs to apply label to.' }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        label_id: z.string(),
        entity_ids: z.array(z.string()).meta({ description: 'Entity IDs to apply label to.' }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        order: PinterestLibPaginationOrderSchema.default('ASCENDING').exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(LeadFormSchema) }),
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
      z.object({
        lead_form_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        subscription_id: z.string().regex(/^\d+$/),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        subscription_id: z.string().regex(/^\d+$/),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        leads_export_id: z.string().regex(/^\d+$/),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), token: z.string() }))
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        items: z.array(OrderLineSchema),
      }),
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
      z.object({
        order_line_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    .output(z.array(AdPinAnalyticsSchema)),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        product_group_promotion_id: z.string().regex(/^\d+$/).max(18),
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
    .output(z.array(ProductGroupAnalyticsItemsSchema)),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        items: z.array(PromotionSchema),
      }),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
      z.object({
        promotion_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
      z.object({
        promotion_id: z.string().regex(/^\d+$/).max(18),
        ad_account_id: z.string().regex(/^\d+$/).max(18),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), token: z.string() }))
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), token: z.string() }))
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
    .output(z.string()),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            .meta({
              description: 'Created/updated resource on success or error details on failure',
            }),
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
            .meta({
              description: 'Created/updated resource on success or error details on failure',
            }),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18) }))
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18), pin_order_id: z.string() }))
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        pin_order_id: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        template_id: z.string().max(18),
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        granularity: GranularitySchema.exactOptional(),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18),
        include_html: z.stringbool().default(false).exactOptional(),
        tos_type: z.string().exactOptional(),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        catalog_id: PinterestLibIntegerFormatTypeSchema.meta({
          description: 'Catalog id pertaining to the retail item',
          examples: ['2680059592705'],
        }),
        items: z
          .array(AdvancedAuctionKeySchema)
          .min(1)
          .max(10000)
          .meta({ description: 'A list of retail catalog items to fetch bid options for' }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        catalog_id: PinterestLibIntegerFormatTypeSchema.meta({
          description: 'Catalog id pertaining to all items',
          examples: ['2680059592705'],
        }),
        items: z
          .array(AdvancedAuctionItemsSubmitRecordSchema)
          .min(1)
          .max(10000)
          .meta({ description: 'Array of item bid option operations' }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        privacy: BoardPrivacyFilterSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(BoardSchema) }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['My favorite summer recipes'] })
          .exactOptional(),
        is_ads_only: z
          .boolean()
          .default(false)
          .meta({
            description: 'If set to `true`, the board will be ad-only and can store ad-only Pins.',
            examples: [true],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
            examples: ['Summer recipes'],
          }),
        privacy: BoardPrivacySchema.default('PUBLIC')
          .meta({
            description:
              '    Privacy setting for a board. Learn more about [secret](https://help.pinterest.com/en/article/secret-boards)\n    boards and [protected](https://help.pinterest.com/en/business/article/protected-boards) boards.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the `privacy` settng automatically becomes `PROTECTED`. ',
          })
          .exactOptional(),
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
      z.object({
        board_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        board_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        board_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['My favorite summer recipes'] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
            examples: ['Summer recipes'],
          })
          .exactOptional(),
        privacy: BoardUpdatePrivacySchema.exactOptional(),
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
      z.object({
        board_id: z.string().regex(/^\d+$/),
        creative_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreativeTypeSchema),
          )
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        pin_metrics: z.stringbool().default(false).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PinReadSchema) }),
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
      z.object({
        board_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(BoardSectionSchema),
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
      z.object({
        board_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        id: z
          .string()
          .meta({ examples: ['549755885175'] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(180)
          .meta({ examples: ['Salads'] }),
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
      z.object({
        board_id: z.string().regex(/^\d+$/),
        section_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        board_id: z.string().regex(/^\d+$/),
        section_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        id: z
          .string()
          .meta({ examples: ['549755885175'] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(180)
          .meta({ examples: ['Salads'] }),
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
      z.object({
        board_id: z.string().regex(/^\d+$/),
        section_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PinReadSchema) }),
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
      z.object({
        business_hierarchy_id: z.string().regex(/^\d+$/).min(1).max(20),
        about: z.string().meta({ description: 'Brand Account about information' }).exactOptional(),
        country: CountrySchema,
        name: z.string().meta({ description: 'Brand Account name' }),
        profile_image: BrandAccountProfileImageSchema.exactOptional(),
        username: z.string().meta({ description: 'Brand Account username' }),
        website: z.string().meta({ description: 'Brand Account website' }).exactOptional(),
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
      z.object({
        brand_account_id: z.string(),
        business_hierarchy_id: z.string().regex(/^\d+$/).min(1).max(20),
        about: z.string().meta({ description: 'Brand Account about information' }).exactOptional(),
        contact_email: z
          .string()
          .meta({ description: 'Public contact email shown on the business profile.' })
          .exactOptional(),
        contact_phone: z
          .string()
          .meta({ description: 'Public contact phone number shown on the business profile.' })
          .exactOptional(),
        contact_phone_country: z
          .string()
          .meta({ description: 'ISO country code (e.g. "US") of the public contact phone number.' })
          .exactOptional(),
        country: CountrySchema.exactOptional(),
        enable_profile_address: z
          .boolean()
          .meta({
            description:
              'Whether the retail-location address is shown on the public business profile.',
          })
          .exactOptional(),
        impressum_url: z
          .string()
          .meta({ description: 'Impressum URL (legal ownership statement, required in DE/AT/CH).' })
          .exactOptional(),
        name: z.string().meta({ description: 'Brand Account name' }).exactOptional(),
        profile_image: BrandAccountProfileImageUpdateSchema.exactOptional(),
        profile_place: BrandAccountProfilePlaceSchema.meta({
          description:
            'Retail-location address, shown on the public business profile when enable_profile_address is true.',
        }).exactOptional(),
        username: z.string().meta({ description: 'Brand Account username' }).exactOptional(),
        website: z.string().meta({ description: 'Brand Account website' }).exactOptional(),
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
      z.object({
        business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema,
        action: BusinessInviteActionSchema.meta({
          description: 'Processing action to take on the invite.',
          examples: ['ACCEPT'],
        }),
        brand_acceptance_details: BrandAcceptanceDetailsCreateSchema.meta({
          description:
            'Details supplied only when the Brand accepts an RMN-sent invite. Required for that accept flow and prohibited for RMN acceptance and for REJECT, CANCEL, or RESEND actions. `ad_account_name` is required within this object; all other fields are optional.',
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
        }).exactOptional(),
        business_entity_id: PinterestLibIntegerFormatTypeSchema.meta({
          description: 'Unique identifier of the business entity acting on the invite.',
          examples: ['7009386627073'],
        }),
        rmn_acceptance_details: RmnAcceptanceDetailsCreateSchema.meta({
          description:
            'Details supplied only when the RMN accepts a Brand-sent invite. Optional because resource sharing is optional, and prohibited for Brand acceptance and for REJECT, CANCEL, or RESEND actions. All fields within this object are optional.',
          examples: [
            {
              asset_id_to_permissions: [{ asset_type: 'CATALOG', asset_id: '549755885176' }],
              domain_destinations: ['pinterest.com'],
            },
          ],
        }).exactOptional(),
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
      z.object({
        assets_summary: z.stringbool().default(true).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(UserBusinessRoleBindingSchema),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: PinterestLibIntegerFormatTypeSchema.exactOptional(),
        request_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PinterestLibIntegerFormatTypeSchema),
          )
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AgencyOwnedAdAccountRequestStatusSchema),
          )
          .exactOptional(),
        request_direction:
          AgencyOwnedAdAccountRequestDirectionSchema.default('ALL').exactOptional(),
      }),
    )
    .output(z.array(AgencyOwnedAdAccountRequestSchema)),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        request_ids: z
          .array(PinterestLibIntegerFormatTypeSchema)
          .min(1)
          .meta({
            description: 'A list of agency owned ad account request ids to accept.',
            examples: [['9367193228913481', '9367193228913482']],
          }),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        request_ids: z
          .array(PinterestLibIntegerFormatTypeSchema)
          .min(1)
          .meta({
            description: 'A list of agency owned ad account request ids to reject.',
            examples: [['9367193228913481', '9367193228913482']],
          }),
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
      z.object({
        business_id: PinterestLibIntegerFormatTypeSchema,
        rmn_account_scope: AssetSourceSchema,
        metric_scope: z
          .enum(['RMN_DEDICATED', 'ALL_BUSINESS'])
          .default('RMN_DEDICATED')
          .exactOptional(),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        objective_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MetricsObjectiveTypeSchema).min(1),
          )
          .exactOptional(),
        click_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_30')
          .exactOptional(),
        engagement_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_30')
          .exactOptional(),
        view_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_1')
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        campaign_summary_statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MetricsCampaignSummaryStatusSchema).min(1),
          )
          .exactOptional(),
        metrics: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSchema).min(1),
        ),
        break_down_type: z
          .enum(['PARTNER', 'PINNER_LIST', 'AD_ACCOUNT', 'CAMPAIGN', 'PIN', 'AD_FORMAT'])
          .default('AD_ACCOUNT')
          .exactOptional(),
        search_value: z.string().exactOptional(),
        countries_filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CountrySchema),
          )
          .exactOptional(),
        advertisers_exclude_filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PinterestLibIntegerFormatTypeSchema),
          )
          .exactOptional(),
        advertiser_active_filter: z.stringbool().exactOptional(),
        partner_ids: z.string().exactOptional(),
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
      z.object({
        business_id: PinterestLibIntegerFormatTypeSchema,
        rmn_account_scope: AssetSourceSchema,
        metric_scope: z
          .enum(['RMN_DEDICATED', 'ALL_BUSINESS'])
          .default('RMN_DEDICATED')
          .exactOptional(),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        objective_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MetricsObjectiveTypeSchema).min(1),
          )
          .exactOptional(),
        click_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_30')
          .exactOptional(),
        engagement_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_30')
          .exactOptional(),
        view_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_1')
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        campaign_summary_statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MetricsCampaignSummaryStatusSchema).min(1),
          )
          .exactOptional(),
        break_down_type: z.enum(['PARTNER', 'AD_ACCOUNT']).default('PARTNER').exactOptional(),
        metrics: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSchema).min(1).max(2),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_group: AssetGroupBindingSchema.exactOptional(),
        asset_group_description: z
          .string()
          .meta({
            description: 'Asset group description.',
            examples: ['Asset groups that has ad accounts shared in Canada'],
          }),
        asset_group_name: z
          .string()
          .meta({ description: 'Asset Group name.', examples: ['Canada Ad Accounts'] }),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_groups_to_delete: z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(50),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_groups_to_update: z
          .array(AssetGroupUpdateItemReadOrUpdateItemSchema)
          .meta({
            description: 'A list of asset groups and the data that will be used to update them.',
          })
          .exactOptional(),
        exceptions: z
          .array(AssetGroupUpdateErrorSchema)
          .meta({
            description:
              'A list of errors associated with the asset groups. Will be returned if there is an error.',
            readOnly: true,
          })
          .exactOptional(),
        updated_asset_groups: z
          .array(AssetGroupBindingSchema)
          .meta({ description: 'A list of successfully edited asset groups.', readOnly: true })
          .exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        permissions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PermissionsWithOwnerSchema),
          )
          .exactOptional(),
        child_asset_id: z.string().regex(/^\d+$/).min(1).max(20).exactOptional(),
        asset_group_id: z.string().regex(/^\d+$/).min(1).max(20).exactOptional(),
        asset_type: z
          .enum([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'PINNER_LIST',
            'CONVERSION_TAG',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_SEGMENT',
          ])
          .default('AD_ACCOUNT')
          .exactOptional(),
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        sort_by: AssetSortBySchema.exactOptional(),
        sort_ascending: z.stringbool().default(true).exactOptional(),
        search_by: AssetSearchBySchema.exactOptional(),
        search_value: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_id: z.string().regex(/^\d+$/).min(1).max(20),
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        fetch_system_users: z.stringbool().default(false).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(UserSingleAssetBindingSchema),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_id: z.string().regex(/^\d+$/).min(1).max(20),
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(UserSingleAssetBindingSchema),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        order: OrderSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AudienceSchema) }),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        audience_id: z.string().regex(/^\d+$/).max(18),
        account_type: AudienceAccountTypeSchema.default('AD_ACCOUNT'),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1),
        assets_summary: z.stringbool().default(false).exactOptional(),
        is_member: z.stringbool().default(true).exactOptional(),
        invite_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InviteFilterStatusSchema).min(1),
          )
          .exactOptional(),
        invite_type: InviteTypeSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(InviteResponseSchema),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1),
        business_role: BusinessRoleForInviteSchema.meta({ examples: ['BIZ_ADMIN'] }),
        invite_type: InviteTypeSchema,
        members: z
          .array(z.string())
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of usernames, emails, or a mix of them. Should be used if invite_type is MEMBER_INVITE',
            examples: [['business0101', 'user@business.com']],
          })
          .exactOptional(),
        partners: z
          .array(BusinessInviteOrPartnerIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of partner_id. Should be used if invite_type is PARTNER_INVITE or PARTNER_REQUEST',
            examples: [['809944451643622187', '766456567741825556']],
          })
          .exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1),
        invite_ids: z
          .array(BusinessInviteOrPartnerIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'A list of invite/request ids to cancel.' }),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        invites: z.array(CreateAssetInvitesRequestItemSchema).min(1).max(50),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        fetch_system_users: z.stringbool().default(false).exactOptional(),
        assets_summary: z.stringbool().default(false).exactOptional(),
        business_roles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MemberBusinessRoleSchema),
          )
          .exactOptional(),
        member_ids: z.string().max(500).exactOptional(),
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(UserBusinessRoleBindingSchema),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        members: z.array(DeleteBusinessMembershipMemberSchema).min(1).max(50),
      }),
    )
    .output(
      z.object({ deleted_members: z.array(PinterestLibIntegerFormatTypeSchema).exactOptional() }),
    ),
  patchBusinessesBusinessIdMembers: oc
    .route({
      method: 'PATCH',
      path: '/businesses/{business_id}/members',
      tags: ['business_access_relationships'],
      summary: "Update member's business role",
      description: "Update a member's business role within the business.",
      successDescription: 'The request has succeeded.',
    })
    .input(z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) }))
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        accesses: z
          .array(DeleteMemberAssetAccessItemSchema)
          .min(1)
          .max(100)
          .meta({ description: 'List of members asset access to be deleted' }),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        accesses: z
          .array(UpdateMemberAssetAccessItemSchema)
          .min(1)
          .max(50)
          .meta({ description: 'List of member asset accesses to assign or update.' })
          .exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        member_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_type: z
          .enum(['AD_ACCOUNT', 'PROFILE', 'ASSET_GROUP', 'CATALOG', 'CONSUMER', 'CONVERSION_TAG'])
          .default('AD_ACCOUNT')
          .exactOptional(),
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        sort_by: AssetSortBySchema.exactOptional(),
        sort_ascending: z.stringbool().default(true).exactOptional(),
        search_by: AssetSearchBySchema.exactOptional(),
        search_value: z.string().exactOptional(),
        asset_permission_type: AssetPermissionTypeSchema.exactOptional(),
        ad_account_statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NonDraftEntityStatusSchema),
          )
          .exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        assets_summary: z.stringbool().default(false).exactOptional(),
        partner_type: PartnerTypeSchema.exactOptional(),
        partner_ids: z.string().max(500).exactOptional(),
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        sort_ascending: z.stringbool().exactOptional(),
        business_partner_type: BusinessPartnerTypeSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_ids: z
          .array(BusinessPartnerIdTypeSchema)
          .min(1)
          .max(50)
          .meta({ description: 'A list of partner ids to be deleted' }),
        partner_type: NullablePartnerTypeSchema.nullable().exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        accesses: z
          .array(DeletePartnerAssetAccessItemSchema)
          .min(1)
          .max(50)
          .meta({ description: 'List of partner asset accesses to delete.' }),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        accesses: z
          .array(UpdatePartnerAssetAccessItemSchema)
          .min(1)
          .max(50)
          .meta({ description: 'List of partner asset accesses to assign or update.' }),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
        business_id_to_permissions: z
          .record(z.string(), z.array(AgencyOwnedAdAccountPermissionSchema))
          .meta({
            description: 'Business id to permissions mapping.',
            examples: [{ business_1: ['ANALYST'], business_2: ['FINANCE_MANAGER', 'ANALYST'] }],
          }),
        country: z.string().meta({ description: 'Ad account country.', examples: ['US'] }),
        currency: CurrencySchema.meta({
          description:
            'Ad account currency. Defaults to the default currency of the ad account country when omitted.',
        }).exactOptional(),
        name: z.string().meta({ description: 'Ad account name.', examples: ['Ad account 1'] }),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
        agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
        business_id_to_permissions: z
          .record(z.string(), z.array(AgencyOwnedAdAccountPermissionSchema))
          .meta({
            description: 'Business id to permissions mapping.',
            examples: [{ business_1: ['ANALYST'], business_2: ['FINANCE_MANAGER', 'ANALYST'] }],
          })
          .exactOptional(),
        business_request_status: AgencyOwnedAdAccountRequestStatusSchema.meta({
          description: 'New status for the request. If set to PENDING, the invite will be resent.',
          examples: ['PENDING'],
        }).exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_type: z.enum(['INTERNAL', 'EXTERNAL']).default('INTERNAL').exactOptional(),
        asset_type: z
          .enum([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'PINNER_LIST',
            'CONVERSION_TAG',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_SEGMENT',
          ])
          .default('AD_ACCOUNT')
          .exactOptional(),
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        sort_by: AssetSortBySchema.exactOptional(),
        sort_ascending: z.stringbool().default(true).exactOptional(),
        search_by: AssetSearchBySchema.exactOptional(),
        search_value: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(BaseBusinessAssetsSchema),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_requests: z.array(CreateAssetAccessRequestItemSchema).min(1).max(100),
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
      z.object({
        contract_id: PinterestLibIntegerFormatTypeSchema,
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        client_business_id: z.string().regex(/^\d+$/).min(1).exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        contract_id: z.string().regex(/^\d+$/),
        client_business_id: z
          .string()
          .regex(/^\d+$/)
          .meta({
            description: 'Client business ID the user is acting on behalf of',
            examples: ['5497558851751312312'],
          })
          .exactOptional(),
        language: z
          .string()
          .regex(/^[a-zA-Z]{2}$/)
          .meta({
            description: 'The language of the RMN contract being accepted',
            examples: ['EN'],
          })
          .exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_type: PartnerTypeSchema,
        acting_business_id: z.string().regex(/^\d+$/).exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_type: PartnerTypeSchema.exactOptional(),
        client_business_id: z.string().regex(/^\d+$/).min(1).exactOptional(),
      }),
    )
    .output(z.array(RmnBillingContractHistoryEntrySchema)),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1),
        partner_id: z.string().regex(/^\d+$/).min(1),
        brand_invite_details: BrandInviteDetailsCreateSchema.meta({
          description:
            'Details supplied only when the Brand creates an invite to an RMN. Do not provide this object when the RMN creates an invite to a Brand.',
          examples: [{ rmn_dedicated_ad_account_id: '123456789012345678' }],
        }).exactOptional(),
        rmn_invite_details: RmnInviteDetailsCreateSchema.meta({
          description:
            'Details supplied only when the RMN creates an invite to a Brand. Do not provide this object when the Brand creates an invite to an RMN.',
          examples: [
            {
              asset_id_to_permissions: [{ asset_type: 'CATALOG', asset_id: '549755885176' }],
              domain_restrictions: ['example.com'],
            },
          ],
        }).exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        system_user_id: z.string().regex(/^\d+$/).min(1).max(20),
        name: z.string().meta({ description: 'New system user name' }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(CatalogSchema) }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        catalog_type: CatalogsTypeSchema,
        name: z
          .string()
          .meta({ description: 'A human-friendly name associated to a catalog entity.' }),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/),
        feed_id: z.string().regex(/^\d+$/).exactOptional(),
        country: CountrySchema.exactOptional(),
        language: CatalogsLocaleSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsFeedSchema),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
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
      z.object({
        feed_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        feed_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        feed_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        feed_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        feed_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsFeedProcessingResultSchema),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        country: CountrySchema,
        filters: CatalogsItemsPostFiltersSchema,
        language: z
          .union([CatalogsLocaleSchema, LanguageSchema])
          .meta({ description: 'We recommend using the CatalogsLocale values.' }),
      }),
    )
    .output(z.object({ items: z.array(ItemResponseSchema) })),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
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
      z.object({
        batch_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        processing_result_id: z.string().regex(/^\d+$/),
        item_numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        item_validation_issue: CatalogsItemValidationIssueSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsItemValidationIssuesSchema),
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
      z.object({
        id: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                )
                .min(1)
                .max(1000),
            ),
          )
          .exactOptional(),
        feed_id: z.string().regex(/^\d+$/).exactOptional(),
        catalog_id: z.string().regex(/^\d+$/).exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsVerticalProductGroupSchema),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
    .output(z.array(CatalogsProductGroupsCreateManyResponse201ItemsSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              )
              .min(1)
              .max(1000),
          ),
        ),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        product_group_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        product_group_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        product_group_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        product_group_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        product_group_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        pin_metrics: z.stringbool().default(false).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsProductSchema),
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
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        pin_metrics: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsProductSchema),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        token: z.string(),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        parameters: CatalogsReportStatsParametersSchema,
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsReportStatsSchema),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/),
        type: CatalogsSupplementalFeedTypeSchema.exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(z.array(CatalogsSupplementalFeedSchema)),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        feed: CatalogsSupplementalFeedVariantsSchema.meta({
          description: 'Supplemental feed payload.',
        }),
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
      z.object({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        feed: CatalogsSupplementalFeedVariantsUpdateSchema.meta({
          description: 'Supplemental feed payload.',
        }).exactOptional(),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        catalog_type: CatalogsTypeSchema.exactOptional(),
        country: CountrySchema.meta({
          description:
            'Catalog-level default country (ISO 3166-1 alpha-2) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `locale` to enable INTL supplemental feeds.',
        }).exactOptional(),
        locale: CatalogsLocaleSchema.meta({
          description:
            'Catalog-level default locale (normalized BCP-47 tag) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `country` to enable INTL supplemental feeds.',
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'A human-friendly name associated to a catalog entity.' })
          .exactOptional(),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        rounding_rule: CatalogsAutoLocalizationRoundingRuleSchema.meta({
          description: 'Price rounding rule to apply to converted prices.',
          examples: ['ENDS_IN_99'],
        }),
        source_feeds: z
          .array(CatalogsAutoLocalizationSourceFeedSchema)
          .min(1)
          .meta({
            description:
              'Source (PRIMARY) feeds to localize from. The server materializes the full\nsource_feed x target_locale cross-product into locale rows.',
          }),
        target_country: CountrySchema.meta({
          description:
            'ISO 3166-1 alpha-2 target country to localize for. Together with the\ncatalog this forms the config identity.',
          examples: ['CA'],
        }),
        target_locales: z
          .array(CatalogsLocaleSchema)
          .min(1)
          .meta({
            description: 'Target locales to generate. Each must be allowed for `target_country`.',
          }),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        auto_localization_config_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        auto_localization_config_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        rounding_rule: CatalogsAutoLocalizationRoundingRuleSchema.meta({
          description: 'Price rounding rule to apply to converted prices.',
          examples: ['ENDS_IN_99'],
        }).exactOptional(),
        source_feeds: z
          .array(CatalogsAutoLocalizationSourceFeedSchema)
          .min(1)
          .meta({
            description:
              'Desired full set of source (PRIMARY) feeds (see model description for upsert semantics).',
          })
          .exactOptional(),
        target_locales: z
          .array(CatalogsLocaleSchema)
          .min(1)
          .meta({
            description:
              'Desired full set of target locales (see model description for upsert semantics).',
          })
          .exactOptional(),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        auto_localization_config_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        target_locales: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CatalogsLocaleSchema),
          )
          .exactOptional(),
        status: CatalogsTranslationItemStatusSchema.exactOptional(),
        merchant_item_id: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(CatalogsTranslationItemSchema),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        auto_localization_config_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        scope: CatalogsTranslationApprovalScopeSchema.meta({
          description: 'Selects which translations the review applies to.',
        }),
        target_status: CatalogsTranslationReviewStatusSchema.meta({
          description:
            'Desired review decision to apply to the selected translations (approve or reject only).',
          examples: ['APPROVED'],
        }),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        country_to_locales: z
          .array(CatalogsCountryLocaleEntrySchema)
          .min(1)
          .meta({ description: 'Country -> locales entries supported by the catalog.' })
          .exactOptional(),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        operations: z
          .array(LocalInventoryOperationSchema)
          .min(1)
          .max(1000)
          .meta({ description: 'Array of inventory operations. Up to 1000 items per request.' }),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        item_filters: z
          .array(ItemIdStoreCodePairSchema)
          .min(1)
          .max(1000)
          .meta({
            description:
              'Array of local inventory item identifiers. Each item requires an item_id and store_code pair. Up to 1000 items.',
          }),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(LocalStoreIdSchema),
            ),
          )
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(LocalStoreSchema),
      }),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          data: z
            .xor([
              LocalStoreSchema,
              z.object({
                id: z
                  .string()
                  .regex(/^\d+$/)
                  .meta({ description: 'The ID of the local store.', examples: ['1234567890'] }),
                exceptions: PinterestLibErrorSchema,
              }),
            ])
            .meta({
              description: 'Created/updated resource on success or error details on failure',
            }),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LocalStoreIdSchema),
          ),
        ),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .string()
            .regex(/^\d+$/)
            .meta({ description: 'The ID of the local store.', examples: ['1234567890'] }),
          status: z.xor([PinterestLibStatus204Schema, PinterestLibErrorSchema]),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          data: z
            .xor([
              LocalStoreSchema,
              z.object({
                id: z
                  .string()
                  .regex(/^\d+$/)
                  .meta({ description: 'The ID of the local store.', examples: ['1234567890'] }),
                exceptions: PinterestLibErrorSchema,
              }),
            ])
            .meta({
              description: 'Created/updated resource on success or error details on failure',
            }),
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
      z.object({
        catalog_id: z.string().regex(/^\d+$/).max(19),
        batch_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        country: CountrySchema.meta({
          description: "The collaborative catalog's country.",
        }).exactOptional(),
        filters: CollaborativeCatalogFiltersSchema.meta({
          description: 'Product filters for the collaborative catalog.',
        }),
        locale: CatalogsLocaleSchema.meta({
          description: "The collaborative catalog's locale.",
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'A human-friendly name associated to the collaborative catalog.',
            examples: ['My RMN Catalog'],
          }),
        parent_catalog_id: z
          .string()
          .regex(/^\d+$/)
          .meta({
            description: 'Parent retail catalog ID. Must reference an existing retail catalog.',
            examples: ['864344156814050111'],
          }),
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
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(IntegrationRecordSchema),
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
    .input(z.object({ external_business_id: z.string() }))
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
    .input(z.object({ external_business_id: z.string() }))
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
      z.object({
        external_business_id: z.string(),
        additional_id_1: z.string().exactOptional(),
        connected_advertiser_id: z.string().exactOptional(),
        connected_lba_id: z.string().exactOptional(),
        connected_merchant_id: z.string().exactOptional(),
        connected_tag_id: z.string().exactOptional(),
        partner_access_token: z.string().exactOptional(),
        partner_access_token_expiry: z.number().exactOptional(),
        partner_metadata: z.string().exactOptional(),
        partner_primary_email: z.string().exactOptional(),
        partner_refresh_token: z.string().exactOptional(),
        partner_refresh_token_expiry: z.number().exactOptional(),
        scopes: z.string().exactOptional(),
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
    .input(z.object({ id: PinterestLibIntegerFormatTypeSchema }))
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
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(MediaSchema) }),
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
    .input(z.object({ media_id: z.string().regex(/^\d+$/) }))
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        names: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        asset_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PinterestLibIntegerFormatTypeSchema),
          )
          .exactOptional(),
        asset_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaLibraryAssetTypeSchema),
          )
          .exactOptional(),
        has_been_promoted: z.stringbool().exactOptional(),
        from_date: PinterestLibISO8601DateFormatSchema.exactOptional(),
        to_date: PinterestLibISO8601DateFormatSchema.exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_order: MediaLibrarySortOrderSchema.exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        assets: z
          .array(MediaLibraryAssetCreateEntrySchema)
          .min(1)
          .max(100)
          .meta({ description: 'Assets to create' }),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(100),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        assets: z
          .array(MediaLibraryAssetUpdateEntrySchema)
          .min(1)
          .max(100)
          .meta({ description: 'Assets to update. Each entry is identified by its `asset_id`.' }),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_id: z.string().regex(/^\d+$/).min(1).max(20),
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
    .input(z.object({ merchant_id: z.string().regex(/^\d+$/) }))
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
    .output(z.array(OverlayAssignmentRuleSchema)),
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
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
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
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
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
      z.object({
        id: z.string().regex(/^\d+$/),
        filters: OverlayAssignmentRuleFiltersUpdateSchema.meta({
          description:
            'Filter criteria used to determine which products should receive the overlays.',
          examples: [{ any_of: [{ ITEM_ID: { values: ['SKU-1001', 'SKU-1002'] } }] }],
        }).exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({
            description: 'Name of the overlay assignment rule. Max length 100 characters.',
            examples: ['Summer Sale Rule'],
          })
          .exactOptional(),
        overlay_ids: z
          .array(PinterestLibIntegerFormatTypeSchema)
          .meta({
            description:
              "List of overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by Pinterest's internal IDs.\nEach ID should be a string-formatted integer.\nReference one overlay per rule.",
            examples: [['123456']],
          })
          .exactOptional(),
        user_overlay_ids: z
          .array(z.string())
          .meta({
            description:
              'List of merchant-provided overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by your own custom IDs.\nReference one overlay per rule.',
            examples: [['summer-sale-01']],
          })
          .exactOptional(),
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
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(OverlaySchema) }),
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
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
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
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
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
      z.object({
        id: z.string().regex(/^\d+$/),
        end_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'End time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch. Must be greater than start_time when set.',
            examples: [1620086400],
          })
          .exactOptional(),
        images_input: OverlayImagesRequestUpdateSchema.meta({
          description:
            'Overlay images input for create/update requests. Accepts either base64-encoded image data or image URLs with aspect ratios.',
          examples: [
            {
              source_type: 'image_url',
              items: [
                { ratio: 'ONE_TO_ONE', url: 'https://example.com/overlays/summer-sale-1x1.png' },
                { ratio: 'TWO_TO_THREE', url: 'https://example.com/overlays/summer-sale-2x3.png' },
              ],
            },
          ],
        }).exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({
            description: 'Name of the overlay. Max length 100 characters.',
            examples: ['Summer Sale 2026'],
          })
          .exactOptional(),
        start_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Start time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch.',
            examples: [1620000000],
          })
          .exactOptional(),
        user_overlay_id: z
          .string()
          .max(50)
          .meta({
            description:
              'Merchant-provided overlay ID for external reference. Max length 50 characters when provided.',
            examples: ['summer-sale-01'],
          })
          .exactOptional(),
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
      z.object({
        pin_filter: PinFilterSchema.exactOptional(),
        pin_metrics: z.stringbool().default(false).exactOptional(),
        include_protected_pins: z.stringbool().default(false).exactOptional(),
        pin_type: PinTypeSchema.exactOptional(),
        creative_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreativeTypeSchema),
          )
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        domain: z.string().exactOptional(),
        domains: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1).max(100),
          )
          .exactOptional(),
        include_product_tag_obj: z.stringbool().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PinSchema) }),
    ),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        ai_disclosures: AiDisclosuresSchema.meta({
          description: 'AI disclosure declarations the creator has made about this Pin.',
        }).exactOptional(),
        alt_text: z.string().max(500).nullable().exactOptional(),
        board_id: z
          .string()
          .regex(/^\d+$/)
          .meta({ description: 'The board to which this Pin belongs.' })
          .exactOptional(),
        board_section_id: z
          .string()
          .regex(/^\d+$/)
          .nullable()
          .meta({ description: 'The board section to which this Pin belongs.' })
          .exactOptional(),
        description: z.string().max(800).nullable().exactOptional(),
        dominant_color: z
          .string()
          .nullable()
          .meta({ description: 'Dominant pin color. Hex number, e.g. `#6E7874`.' })
          .exactOptional(),
        is_removable: z
          .boolean()
          .nullable()
          .meta({
            description:
              'If you set it to `true`, the Pin becomes ad-only and is automatically added to an "Ad-only Pins" board; so, you do not have to specify a `board_id`.\n**Note:** Ad-only pins cannot be repinned.',
          })
          .exactOptional(),
        link: z.string().max(2048).nullable().exactOptional(),
        media_source: PinMediaSourceSchema.exactOptional(),
        parent_pin_id: z
          .string()
          .regex(/^\d+$/)
          .nullable()
          .meta({
            description:
              'The source pin id if this pin was saved from another pin. [Learn more](https://help.pinterest.com/article/save-pins-on-pinterest).',
          })
          .exactOptional(),
        sponsor_id: z
          .string()
          .regex(/^\d+$/)
          .nullable()
          .meta({
            description:
              'The sponsor account id to request paid partnership from.  Currently the field is only available to a list of users in a closed beta.',
          })
          .exactOptional(),
        title: z.string().max(100).nullable().exactOptional(),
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
      z.object({
        pin_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(100),
        ),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        metric_types: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MultiPinsAnalyticsMetricTypesItemSchema),
          ),
        ),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    )
    .output(z.record(z.string(), PinAnalyticsResponseSchema)),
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
      z.object({
        pin_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        pin_metrics: z.stringbool().default(false).exactOptional(),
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
      z.object({
        pin_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        pin_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        ai_disclosures: AiDisclosuresUpdateSchema.meta({
          description: 'AI disclosure declarations the creator has made about this Pin.',
        }).exactOptional(),
        alt_text: z.string().max(500).nullable().exactOptional(),
        board_id: z
          .string()
          .regex(/^\d+$/)
          .meta({ description: 'The board to which this Pin belongs.' })
          .exactOptional(),
        board_section_id: z
          .string()
          .regex(/^\d+$/)
          .nullable()
          .meta({ description: 'The board section to which this Pin belongs.' })
          .exactOptional(),
        carousel_slots: z
          .array(CarouselSlotSchema)
          .meta({ description: 'Carousel Pin slots data.' })
          .exactOptional(),
        description: z.string().max(800).nullable().exactOptional(),
        link: z.string().max(2048).nullable().exactOptional(),
        title: z.string().max(100).nullable().exactOptional(),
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
      z.object({
        pin_id: z.string(),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        metric_types: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QuerypinanalyticsmetrictypesItemsSchema),
          ),
        ),
        split_field: z.enum(['NO_SPLIT', 'APP_TYPE']).default('NO_SPLIT').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        pin_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        pin_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        product_tags: z
          .array(ProductTagItemSchema)
          .min(1)
          .max(24)
          .meta({ description: 'List of product tags to add. Maximum 24 items allowed.' }),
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
      z.object({
        pin_id: z.string().regex(/^\d+$/),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        product_tags: z
          .array(ProductTagItemSchema)
          .min(1)
          .max(24)
          .meta({ description: 'List of product tags to delete.' }),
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
      z.object({
        pin_id: z.string(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        board_id: z
          .string()
          .regex(/^\d+$/)
          .nullable()
          .meta({ description: 'Unique identifier of the board to which the pin will be saved.' })
          .exactOptional(),
        board_section_id: z
          .string()
          .regex(/^\d+$/)
          .nullable()
          .meta({
            description: 'Unique identifier of the board section to which the pin will be saved.',
          })
          .exactOptional(),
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
    .output(z.object({ items: z.array(AdAccountsCountrySchema) })),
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
    .input(z.object({ report_type: ReportTypeSchema.exactOptional() }))
    .output(z.object({ items: z.array(DeliveryMetricsResponseItemsItemsSchema) })),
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
    .input(z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }))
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
    .input(z.object({ interest_id: z.string().regex(/^\d+$/).max(18) }))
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
      z.object({
        targeting_type: PublicTargetingTypeSchema,
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        client_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        oauth_signature: z.string().exactOptional(),
        timestamp: z.string().regex(/\d+/).exactOptional(),
      }),
    )
    .output(z.array(TargetingOptionSchema)),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        query: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(BoardSchema) }),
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
      z.object({
        term: z.string(),
        country_code: z.string(),
        bookmark: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(SummaryPinSchema),
      }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        query: z.string(),
        bookmark: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(PinSchema) }),
    ),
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
      z.object({
        terms: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
      z.object({
        term: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .default(4)
          .exactOptional(),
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
    .input(z.object({ region: ProductCategoryRegionSchema }))
    .output(z.array(TrendsEditorialSchema)),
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
      z.object({
        region: TrendsSupportedRegionSchema,
        trend_type: TrendTypeSchema,
        interests: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TrendsL1InterestSchema),
          )
          .exactOptional(),
        genders: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TrendsGenderFilterSchema),
          )
          .exactOptional(),
        ages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TrendsAgeBucketSchema),
          )
          .exactOptional(),
        include_keywords: KeywordListSchema.exactOptional(),
        normalize_against_group: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(50)
          .exactOptional(),
        include_demographics: z.stringbool().default(false).exactOptional(),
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
      z.object({
        product_categories: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ProductCategoryEnumSchema).min(1).max(20),
        ),
        region: ProductCategoryRegionSchema,
        lookback_window: ProductCategoryDetailLookbackWindowSchema.default(365).exactOptional(),
        engagement_type:
          ProductCategoriesEngagementTypeSchema.default('ENGAGEMENT').exactOptional(),
      }),
    )
    .output(z.array(ProductCategoryDetailsSchema)),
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
      z.object({
        region: ProductCategoryRegionSchema,
        verticals: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VerticalProductCategorySchema),
          )
          .exactOptional(),
        ages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AgeTrendsBucketSchema),
          )
          .exactOptional(),
        genders: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(GenderBucketSchema),
          )
          .exactOptional(),
        engagement_type:
          ProductCategoriesEngagementTypeSchema.default('ENGAGEMENT').exactOptional(),
      }),
    )
    .output(z.array(TrendingProductCategorySchema)),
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
      z.object({
        interest: InterestsEnumSchema.exactOptional(),
        region: ProductCategoryRegionSchema,
      }),
    )
    .output(z.array(FeaturedTrendSchema)),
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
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
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        from_claimed_content: z.enum(['OTHER', 'CLAIMED', 'BOTH']).default('BOTH').exactOptional(),
        pin_format: z
          .enum([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ])
          .default('ALL')
          .exactOptional(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        content_type: z.enum(['ALL', 'PAID', 'ORGANIC']).default('ALL').exactOptional(),
        source: z.enum(['ALL', 'YOUR_PINS', 'OTHER_PINS']).default('ALL').exactOptional(),
        metric_types: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(QuerymetrictypesItemsSchema),
            ),
          )
          .exactOptional(),
        split_field: z
          .enum(['NO_SPLIT', 'APP_TYPE', 'OWNED_CONTENT', 'SOURCE', 'PIN_FORMAT'])
          .default('NO_SPLIT')
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        sort_by: TopPinsSortBySchema,
        from_claimed_content: z.enum(['OTHER', 'CLAIMED', 'BOTH']).default('BOTH').exactOptional(),
        pin_format: z
          .enum([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ])
          .default('ALL')
          .exactOptional(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        content_type: z.enum(['ALL', 'PAID', 'ORGANIC']).default('ALL').exactOptional(),
        source: z.enum(['ALL', 'YOUR_PINS', 'OTHER_PINS']).default('ALL').exactOptional(),
        metric_types: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(QuerymetrictypesItemsSchema),
            ),
          )
          .exactOptional(),
        num_of_pins: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(10)
          .exactOptional(),
        created_in_last_n_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(30),
          )
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        sort_by: TopVideoPinsSortBySchema,
        from_claimed_content: z.enum(['OTHER', 'CLAIMED', 'BOTH']).default('BOTH').exactOptional(),
        pin_format: z
          .enum([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ])
          .default('ALL')
          .exactOptional(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        content_type: z.enum(['ALL', 'PAID', 'ORGANIC']).default('ALL').exactOptional(),
        source: z.enum(['ALL', 'YOUR_PINS', 'OTHER_PINS']).default('ALL').exactOptional(),
        metric_types: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(QueryvideopinmetrictypesItemsSchema),
            ),
          )
          .exactOptional(),
        num_of_pins: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(10)
          .exactOptional(),
        created_in_last_n_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(30),
          )
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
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
    .output(z.array(LinkedBusinessSchema)),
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
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(FollowUserSchema),
      }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        explicit_following: z.stringbool().default(false).exactOptional(),
        feed_type: UserFollowingFeedTypeSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(FollowUserSchema),
      }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        explicit_following: z.stringbool().default(false).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(BoardSchema) }),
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
      z.object({
        username: z.string().regex(/(?!^\d+$)^.+$/),
        auto_follow: z
          .boolean()
          .meta({
            description:
              '  Whether this request comes as result of auto-follow after clicking on a link.\n  Follow links can be used by partners on their site or in emails.\n  Only selected partners can be followed this way. We verify that partner can be auto-followed.',
          })
          .exactOptional(),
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
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(UserWebsiteSchema),
      }),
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
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        verification_method: WebsiteVerificationMethodSchema.default('METATAG')
          .meta({ description: 'Method used to verify website ownership.' })
          .exactOptional(),
        website: z
          .string()
          .meta({ description: 'Website with path or domain only' })
          .exactOptional(),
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
    .input(z.object({ website: z.string() }))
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
    .input(z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }))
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
      z.object({
        username: z.string().regex(/(?!^\d+$)^.+$/),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(InterestSchema) }),
    ),
}
