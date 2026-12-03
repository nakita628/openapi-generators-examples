import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .output(type({ 'bookmark?': 'string | null', items: type(AdAccountSchema).array() })),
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
    .output(type({ 'bookmark?': 'string | null', items: type(EntityHistorySchema).array() })),
  getAdAccountsAdAccountId: oc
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
    .output(type({ 'bookmark?': 'string | null', items: type(AbTestSchema).array() })),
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
      type({
        ab_test_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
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
    .output(type({ 'bookmark?': 'string | null', items: type(AdGroupSchema).array() })),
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
    .output(type(AdGroupsAnalyticsMetricsSchema).array()),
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
      type({
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        request_id: type('string').describe(
          'The request_id returned from the GET uploads endpoint.',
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_group_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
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
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
        ),
        'ad_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
        ),
        'entity_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EntityStatusSchema).array(),
        ),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(AdSchema).array() })),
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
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
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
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
        'campaign_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(CampaignIdTypeSchema).array()).and(type('1 <= unknown[] <= 250')),
        ),
        'reporting_timezone?': ReportingTimeZoneSchema,
      }),
    )
    .output(type(AdsAnalyticsSchema).array()),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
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
      type({
        ad_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type({ items: type(AdvertiserDefinedEventSchema).array() })),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        items: type(type(AdvertiserDefinedEventInputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('List of advertiser defined events to create or update'),
      }),
    )
    .output(type({ items: type(AdvertiserDefinedEventProcessingRecordSchema).array() })),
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
    .output(type({ items: type(AdvertiserDefinedEventProcessingRecordSchema).array() })),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        items: type(type(AdvertiserDefinedEventInputSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('List of advertiser defined events to create or update'),
      }),
    )
    .output(type({ items: type(AdvertiserDefinedEventProcessingRecordSchema).array() })),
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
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
    .output(type(AdAccountAnalyticsItemsSchema).array()),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    .output(type({ 'bookmark?': 'string | null', items: type(AdAccountsAudienceSchema).array() })),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        audience_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Unique identifier of an audience',
        ),
        operation_type: OperationTypeSchema,
        recipient_account_ids: type(PinterestLibIntegerFormatTypeSchema)
          .array()
          .describe(
            'Ad account IDs to share with or revoke from (request) / that received the audience (response).',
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        audience_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Unique identifier of an audience',
        ),
        operation_type: OperationTypeSchema,
        recipient_business_ids: type(PinterestLibIntegerFormatTypeSchema)
          .array()
          .describe(
            'Business IDs to share with or revoke from (request) / that received the audience (response).',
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
    .output(
      type({ 'bookmark?': 'string | null', items: type(SharedAudienceAccountSchema).array() }),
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
      type({
        audience_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        billing_invoice_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    .output(type({ 'bookmark?': 'string | null', items: type(BillingInvoiceSchema).array() })),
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
          .describe(
            'Unix UTC timestamp to retrieve all entities that have changed since this time.',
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'create?': BulkUpsertRequestCreateSchema,
        'update?': BulkUpsertRequestUpdateSchema,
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
    .output(type(CampaignAdPreviewSchema).array()),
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
    .output(type({ 'bookmark?': 'string | null', items: type(CampaignSchema).array() })),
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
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
    .output(type(CampaignsAnalyticsMetricsSchema).array()),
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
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
      type({
        campaign_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        deletion_targets: ConversionDeletionRequestTargetsSchema.describe(
          'Object containing the targets of the conversion deletion request. Users can be identified with user_emails, epiks, or both within the same request.',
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
      type({
        request_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        request_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        lookback_period: LookbackPeriodOptionsSchema,
        'source_platform?': SourcePlatformOptionsSchema,
        'ingestion_source?': IngestionSourceOptionsSchema,
      }),
    )
    .output(type(EventQualityScoreSchema).array()),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'filter_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ items: type(ConversionTagSchema).array() })),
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        conversion_tag_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    .output(type({ 'bookmark?': 'string | null', items: type(CustomerListSchema).array() })),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'is_nca?': type('boolean').describe(
          'Whether the list was uploaded for new customer acquisition (expanded matching). Immutable after creation.',
        ),
        'list_type?': UserListTypeSchema.describe(
          'Type of customer list (e.g., EMAIL, IDFA, MAID).',
        ),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        customer_list_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    .output(type({ 'bookmark?': 'string | null', items: type(CustomerSegmentSchema).array() })),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        audience_ids: type('string[]').describe('Audience IDs included in the customer segment.'),
        name: type('string').describe('Customer segment name.'),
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type({ items: type(AudienceDefinitionSchema).array() })),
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
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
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
    .output(type({ 'bookmark?': 'string | null', items: type(KeywordSchema).array() })),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        keywords: type(KeywordCreateItemSchema).array().describe('Keywords'),
        parent_id: type('string').describe('Keyword data'),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'keywords?': type(KeywordUpdateItemSchema).array().describe('Keywords'),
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
    .output(type({ 'bookmark?': 'string | null', items: type(LabelSchema).array() })),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        labels: type(LabelUpdateItemSchema)
          .array()
          .describe('Labels that you are applying to the campaign.'),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        label_id: type('string'),
        entity_ids: type('string[]').describe('Entity IDs to apply label to.'),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        label_id: type('string'),
        entity_ids: type('string[]').describe('Entity IDs to apply label to.'),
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
    .output(type({ 'bookmark?': 'string | null', items: type(LeadFormSchema).array() })),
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
      type({
        lead_form_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        lead_form_id: type('string').and(/^\d+$/),
        answers: type('string[]').describe('Test lead answers. Should follow the creation order.'),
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
    .output(type({ 'bookmark?': 'string | null', items: type(LeadSubscriptionSchema).array() })),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        subscription_id: type('string').and(/^\d+$/),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        subscription_id: type('string').and(/^\d+$/),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        leads_export_id: type('string').and(/^\d+$/),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        token: type('string'),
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
    .output(type({ 'bookmark?': 'string | null', items: type(OrderLineSchema).array() })),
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
      type({
        order_line_id: type('string').and(/^\d+$/),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        campaign_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        pin_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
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
    .output(type(AdPinAnalyticsSchema).array()),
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
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 250'),
          ),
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
    .output(
      type({ 'bookmark?': 'string | null', items: type(ProductGroupPromotionSchema).array() }),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        product_group_promotion_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    .output(type(ProductGroupAnalyticsItemsSchema).array()),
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
    .output(type({ 'bookmark?': 'string | null', items: type(AdGroupSchema).array() })),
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
    .output(type({ 'bookmark?': 'string | null', items: type(PromotionSchema).array() })),
  postAdAccountsAdAccountIdPromotions: oc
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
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
      type({
        promotion_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        promotion_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        token: type('string'),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        token: type('string'),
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type('string')),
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
    .output(type({ 'bookmark?': 'string | null', items: type(ScheduleSchema).array() })),
  postAdAccountsAdAccountIdSchedules: oc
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
    .input(
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        pin_order_id: type('string'),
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
    .output(type({ 'bookmark?': 'string | null', items: type(SSIOOrderLineSchema).array() })),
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
    .output(type({ 'bookmark?': 'string | null', items: type(TargetingTemplateSchema).array() })),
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
      type({
        ad_account_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        id: type('string').and(/^\d+$/).describe('Targeting template ID'),
        operation_type: AudienceUpdateOperationTypeSchema,
        'targeting_attributes?': TargetingSpecOptimalSchema.describe(
          'targeting profile attributes',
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
    .output(type({ 'bookmark?': 'string | null', items: type(AccountTemplateSchema).array() })),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        catalog_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Catalog id pertaining to the retail item',
        ),
        items: type(type(AdvancedAuctionKeySchema).array())
          .and(type('1 <= unknown[] <= 10000'))
          .describe('A list of retail catalog items to fetch bid options for'),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        catalog_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Catalog id pertaining to all items',
        ),
        items: type(type(AdvancedAuctionItemsSubmitRecordSchema).array())
          .and(type('1 <= unknown[] <= 10000'))
          .describe('Array of item bid option operations'),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'privacy?': BoardPrivacyFilterSchema,
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(BoardSchema).array() })),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'description?': type('string | null'),
        'is_ads_only?': type('boolean').describe(
          'If set to `true`, the board will be ad-only and can store ad-only Pins.',
        ),
        name: type('string').describe(
          '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
        ),
        'privacy?': BoardPrivacySchema.describe(
          '    Privacy setting for a board. Learn more about [secret](https://help.pinterest.com/en/article/secret-boards)\n    boards and [protected](https://help.pinterest.com/en/business/article/protected-boards) boards.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the `privacy` settng automatically becomes `PROTECTED`. ',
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
      type({
        board_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        board_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        board_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'description?': type('string | null'),
        'name?': type('string').describe(
          '    Name of the board.\n\n    **Note:** If you create an ad-only board by setting `is_ads_only`\n    to `true`, the board name automatically becomes "Ad-only Pins".',
        ),
        'privacy?': BoardUpdatePrivacySchema,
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
      type({
        board_id: type('string').and(/^\d+$/),
        'creative_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CreativeTypeSchema).array(),
        ),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(type({ 'bookmark?': 'string | null', items: type(PinReadSchema).array() })),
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
      type({
        board_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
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
    .output(type({ 'bookmark?': 'string | null', items: type(BoardSectionSchema).array() })),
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
      type({
        board_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'id?': type('string'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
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
      type({
        board_id: type('string').and(/^\d+$/),
        section_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        board_id: type('string').and(/^\d+$/),
        section_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'id?': type('string'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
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
      type({
        board_id: type('string').and(/^\d+$/),
        section_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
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
    .output(type({ 'bookmark?': 'string | null', items: type(PinReadSchema).array() })),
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
      type({
        business_hierarchy_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'about?': type('string').describe('Brand Account about information'),
        country: CountrySchema,
        name: type('string').describe('Brand Account name'),
        'profile_image?': BrandAccountProfileImageSchema,
        username: type('string').describe('Brand Account username'),
        'website?': type('string').describe('Brand Account website'),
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
      type({
        brand_account_id: type('string'),
        business_hierarchy_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'about?': type('string').describe('Brand Account about information'),
        'contact_email?': type('string').describe(
          'Public contact email shown on the business profile.',
        ),
        'contact_phone?': type('string').describe(
          'Public contact phone number shown on the business profile.',
        ),
        'contact_phone_country?': type('string').describe(
          'ISO country code (e.g. "US") of the public contact phone number.',
        ),
        'country?': CountrySchema,
        'enable_profile_address?': type('boolean').describe(
          'Whether the retail-location address is shown on the public business profile.',
        ),
        'impressum_url?': type('string').describe(
          'Impressum URL (legal ownership statement, required in DE/AT/CH).',
        ),
        'name?': type('string').describe('Brand Account name'),
        'profile_image?': BrandAccountProfileImageUpdateSchema,
        'profile_place?': BrandAccountProfilePlaceSchema.describe(
          'Retail-location address, shown on the public business profile when enable_profile_address is true.',
        ),
        'username?': type('string').describe('Brand Account username'),
        'website?': type('string').describe('Brand Account website'),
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
      type({
        business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema,
        action: BusinessInviteActionSchema.describe('Processing action to take on the invite.'),
        'brand_acceptance_details?': BrandAcceptanceDetailsCreateSchema.describe(
          'Details supplied only when the Brand accepts an RMN-sent invite. Required for that accept flow and prohibited for RMN acceptance and for REJECT, CANCEL, or RESEND actions. `ad_account_name` is required within this object; all other fields are optional.',
        ),
        business_entity_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Unique identifier of the business entity acting on the invite.',
        ),
        'rmn_acceptance_details?': RmnAcceptanceDetailsCreateSchema.describe(
          'Details supplied only when the RMN accepts a Brand-sent invite. Optional because resource sharing is optional, and prohibited for Brand acceptance and for REJECT, CANCEL, or RESEND actions. All fields within this object are optional.',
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
      type({
        'assets_summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({ 'bookmark?': 'string | null', items: type(UserBusinessRoleBindingSchema).array() }),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'partner_id?': PinterestLibIntegerFormatTypeSchema,
        'request_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PinterestLibIntegerFormatTypeSchema).array(),
        ),
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AgencyOwnedAdAccountRequestStatusSchema).array(),
        ),
        'request_direction?': AgencyOwnedAdAccountRequestDirectionSchema,
      }),
    )
    .output(type(AgencyOwnedAdAccountRequestSchema).array()),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        request_ids: type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('A list of agency owned ad account request ids to accept.'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        request_ids: type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('A list of agency owned ad account request ids to reject.'),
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
      type({
        business_id: PinterestLibIntegerFormatTypeSchema,
        rmn_account_scope: AssetSourceSchema,
        'metric_scope?': type("'RMN_DEDICATED' | 'ALL_BUSINESS'"),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        'objective_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(MetricsObjectiveTypeSchema).array()).and(type('unknown[] >= 1')),
        ),
        'click_window_days?': type("'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'"),
        'engagement_window_days?': type("'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'"),
        'view_window_days?': type("'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'"),
        'conversion_report_time?': type("'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'"),
        'campaign_summary_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(MetricsCampaignSummaryStatusSchema).array()).and(type('unknown[] >= 1')),
        ),
        metrics: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ReportingColumnSchema).array()).and(type('unknown[] >= 1')),
        ),
        'break_down_type?': type(
          "'PARTNER' | 'PINNER_LIST' | 'AD_ACCOUNT' | 'CAMPAIGN' | 'PIN' | 'AD_FORMAT'",
        ),
        'search_value?': type('string'),
        'countries_filter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CountrySchema).array(),
        ),
        'advertisers_exclude_filter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PinterestLibIntegerFormatTypeSchema).array(),
        ),
        'advertiser_active_filter?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'partner_ids?': type('string'),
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
      type({
        business_id: PinterestLibIntegerFormatTypeSchema,
        rmn_account_scope: AssetSourceSchema,
        'metric_scope?': type("'RMN_DEDICATED' | 'ALL_BUSINESS'"),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        'objective_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(MetricsObjectiveTypeSchema).array()).and(type('unknown[] >= 1')),
        ),
        'click_window_days?': type("'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'"),
        'engagement_window_days?': type("'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'"),
        'view_window_days?': type("'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'"),
        'conversion_report_time?': type("'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'"),
        'campaign_summary_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(MetricsCampaignSummaryStatusSchema).array()).and(type('unknown[] >= 1')),
        ),
        'break_down_type?': type("'PARTNER' | 'AD_ACCOUNT'"),
        metrics: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ReportingColumnSchema).array()).and(type('1 <= unknown[] <= 2')),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'asset_group?': AssetGroupBindingSchema,
        asset_group_description: type('string').describe('Asset group description.'),
        asset_group_name: type('string').describe('Asset Group name.'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_groups_to_delete: type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
          type('1 <= unknown[] <= 50'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'asset_groups_to_update?': type(AssetGroupUpdateItemReadOrUpdateItemSchema)
          .array()
          .describe('A list of asset groups and the data that will be used to update them.'),
        'exceptions?': type(AssetGroupUpdateErrorSchema)
          .array()
          .describe(
            'A list of errors associated with the asset groups. Will be returned if there is an error.',
          ),
        'updated_asset_groups?': type(AssetGroupBindingSchema)
          .array()
          .describe('A list of successfully edited asset groups.'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'permissions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PermissionsWithOwnerSchema).array(),
        ),
        'child_asset_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'asset_group_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'asset_type?': type(
          "'AD_ACCOUNT' | 'PROFILE' | 'ASSET_GROUP' | 'PINNER_LIST' | 'CONVERSION_TAG' | 'CATALOG' | 'CONSUMER' | 'CONVERSION_SEGMENT'",
        ),
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort_by?': AssetSortBySchema,
        'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_by?': AssetSearchBySchema,
        'search_value?': type('string'),
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'fetch_system_users?': type(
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
    .output(
      type({ 'bookmark?': 'string | null', items: type(UserSingleAssetBindingSchema).array() }),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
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
      type({ 'bookmark?': 'string | null', items: type(UserSingleAssetBindingSchema).array() }),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
    .output(type({ 'bookmark?': 'string | null', items: type(AudienceSchema).array() })),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        audience_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Unique identifier of an audience',
        ),
        operation_type: OperationTypeSchema,
        recipient_account_ids: type(PinterestLibIntegerFormatTypeSchema)
          .array()
          .describe(
            'Ad account IDs to share with or revoke from (request) / that received the audience (response).',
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        audience_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Unique identifier of an audience',
        ),
        operation_type: OperationTypeSchema,
        recipient_business_ids: type(PinterestLibIntegerFormatTypeSchema)
          .array()
          .describe(
            'Business IDs to share with or revoke from (request) / that received the audience (response).',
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
    .output(
      type({ 'bookmark?': 'string | null', items: type(SharedAudienceAccountSchema).array() }),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'assets_summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'invite_status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(InviteFilterStatusSchema).array()).and(type('unknown[] >= 1')),
        ),
        'invite_type?': InviteTypeSchema,
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(InviteResponseSchema).array() })),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        business_role: BusinessRoleForInviteSchema,
        invite_type: InviteTypeSchema,
        'members?': type('string[]')
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of usernames, emails, or a mix of them. Should be used if invite_type is MEMBER_INVITE',
          ),
        'partners?': type(type(BusinessInviteOrPartnerIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of partner_id. Should be used if invite_type is PARTNER_INVITE or PARTNER_REQUEST',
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        invite_ids: type(type(BusinessInviteOrPartnerIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of invite/request ids to cancel.'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        invites: type(type(CreateAssetInvitesRequestItemSchema).array()).and(
          type('1 <= unknown[] <= 50'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'fetch_system_users?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'assets_summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'business_roles?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MemberBusinessRoleSchema).array(),
        ),
        'member_ids?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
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
      type({ 'bookmark?': 'string | null', items: type(UserBusinessRoleBindingSchema).array() }),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        members: type(type(DeleteBusinessMembershipMemberSchema).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
      }),
    )
    .output(type({ 'deleted_members?': type(PinterestLibIntegerFormatTypeSchema).array() })),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        accesses: type(type(DeleteMemberAssetAccessItemSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('List of members asset access to be deleted'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'accesses?': type(type(UpdateMemberAssetAccessItemSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('List of member asset accesses to assign or update.'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        member_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'asset_type?': type(
          "'AD_ACCOUNT' | 'PROFILE' | 'ASSET_GROUP' | 'CATALOG' | 'CONSUMER' | 'CONVERSION_TAG'",
        ),
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort_by?': AssetSortBySchema,
        'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_by?': AssetSearchBySchema,
        'search_value?': type('string'),
        'asset_permission_type?': AssetPermissionTypeSchema,
        'ad_account_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(NonDraftEntityStatusSchema).array(),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'assets_summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'partner_type?': PartnerTypeSchema,
        'partner_ids?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'business_partner_type?': BusinessPartnerTypeSchema,
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_ids: type(type(BusinessPartnerIdTypeSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of partner ids to be deleted'),
        'partner_type?': type(NullablePartnerTypeSchema).or('null'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        accesses: type(type(DeletePartnerAssetAccessItemSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('List of partner asset accesses to delete.'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        accesses: type(type(UpdatePartnerAssetAccessItemSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('List of partner asset accesses to assign or update.'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        business_id_to_permissions: type({
          '[string]': type(AgencyOwnedAdAccountPermissionSchema).array(),
        }).describe('Business id to permissions mapping.'),
        country: type('string').describe('Ad account country.'),
        'currency?': CurrencySchema.describe(
          'Ad account currency. Defaults to the default currency of the ad account country when omitted.',
        ),
        name: type('string').describe('Ad account name.'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
        'business_id_to_permissions?': type({
          '[string]': type(AgencyOwnedAdAccountPermissionSchema).array(),
        }).describe('Business id to permissions mapping.'),
        'business_request_status?': AgencyOwnedAdAccountRequestStatusSchema.describe(
          'New status for the request. If set to PENDING, the invite will be resent.',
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'partner_type?': type("'INTERNAL' | 'EXTERNAL'"),
        'asset_type?': type(
          "'AD_ACCOUNT' | 'PROFILE' | 'ASSET_GROUP' | 'PINNER_LIST' | 'CONVERSION_TAG' | 'CATALOG' | 'CONSUMER' | 'CONVERSION_SEGMENT'",
        ),
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort_by?': AssetSortBySchema,
        'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_by?': AssetSearchBySchema,
        'search_value?': type('string'),
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(BaseBusinessAssetsSchema).array() })),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_requests: type(type(CreateAssetAccessRequestItemSchema).array()).and(
          type('1 <= unknown[] <= 100'),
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
      type({
        contract_id: PinterestLibIntegerFormatTypeSchema,
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'client_business_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        contract_id: type('string').and(/^\d+$/),
        'client_business_id?': type('string')
          .and(/^\d+$/)
          .describe('Client business ID the user is acting on behalf of'),
        'language?': type('string')
          .and(/^[a-zA-Z]{2}$/)
          .describe('The language of the RMN contract being accepted'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_type: PartnerTypeSchema,
        'acting_business_id?': type('string').and(/^\d+$/),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'partner_type?': PartnerTypeSchema,
        'client_business_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      }),
    )
    .output(type(RmnBillingContractHistoryEntrySchema).array()),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'brand_invite_details?': BrandInviteDetailsCreateSchema.describe(
          'Details supplied only when the Brand creates an invite to an RMN. Do not provide this object when the RMN creates an invite to a Brand.',
        ),
        'rmn_invite_details?': RmnInviteDetailsCreateSchema.describe(
          'Details supplied only when the RMN creates an invite to a Brand. Do not provide this object when the Brand creates an invite to an RMN.',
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        system_user_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        name: type('string').describe('New system user name'),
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
      type({
        'ad_account_id?': type('string')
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
    .output(type({ 'bookmark?': 'string | null', items: type(CatalogSchema).array() })),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        catalog_type: CatalogsTypeSchema,
        name: type('string').describe('A human-friendly name associated to a catalog entity.'),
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
      type({
        catalog_id: type('string').and(/^\d+$/),
        'feed_id?': type('string').and(/^\d+$/),
        'country?': CountrySchema,
        'language?': CatalogsLocaleSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        'catalog_id?': type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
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
    .output(type({ 'bookmark?': 'string | null', items: type(CatalogsFeedSchema).array() })),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        feed_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        feed_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        feed_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        feed_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        feed_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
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
      type({
        'bookmark?': 'string | null',
        items: type(CatalogsFeedProcessingResultSchema).array(),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        country: CountrySchema,
        filters: CatalogsItemsPostFiltersSchema,
        language: type(CatalogsLocaleSchema)
          .or(LanguageSchema)
          .describe('We recommend using the CatalogsLocale values.'),
      }),
    )
    .output(type({ items: type(ItemResponseSchema).array() })),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        batch_id: PinterestLibIntegerFormatTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        processing_result_id: type('string').and(/^\d+$/),
        'item_numbers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'item_validation_issue?': CatalogsItemValidationIssueSchema,
        'ad_account_id?': type('string')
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
      type({
        'bookmark?': 'string | null',
        items: type(CatalogsItemValidationIssuesSchema).array(),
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
      type({
        'id?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).array(),
            ).and(type('1 <= unknown[] <= 1000')),
          ),
        ),
        'feed_id?': type('string').and(/^\d+$/),
        'catalog_id?': type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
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
      type({
        'bookmark?': 'string | null',
        items: type(CatalogsVerticalProductGroupSchema).array(),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type(CatalogsProductGroupsCreateManyResponse201ItemsSchema).array()),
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
      type({
        id: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).array(),
            ).and(type('1 <= unknown[] <= 1000')),
          ),
        ),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        product_group_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        product_group_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        product_group_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        product_group_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        product_group_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(type({ 'bookmark?': 'string | null', items: type(CatalogsProductSchema).array() })),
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
      type({
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(CatalogsProductSchema).array() })),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        token: type('string'),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        parameters: CatalogsReportStatsParametersSchema,
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(CatalogsReportStatsSchema).array() })),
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
      type({
        catalog_id: type('string').and(/^\d+$/),
        'type?': CatalogsSupplementalFeedTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type(CatalogsSupplementalFeedSchema).array()),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        feed: CatalogsSupplementalFeedVariantsSchema.describe('Supplemental feed payload.'),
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
      type({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        feed_id: PinterestLibIntegerFormatTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'feed?': CatalogsSupplementalFeedVariantsUpdateSchema.describe(
          'Supplemental feed payload.',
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
      type({
        catalog_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'catalog_type?': CatalogsTypeSchema,
        'country?': CountrySchema.describe(
          'Catalog-level default country (ISO 3166-1 alpha-2) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `locale` to enable INTL supplemental feeds.',
        ),
        'locale?': CatalogsLocaleSchema.describe(
          'Catalog-level default locale (normalized BCP-47 tag) for RETAIL international (INTL)\ncatalogs. Only set for `RETAIL` catalogs that opt into INTL behavior; required\ntogether with `country` to enable INTL supplemental feeds.',
        ),
        'name?': type('string').describe('A human-friendly name associated to a catalog entity.'),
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        rounding_rule: CatalogsAutoLocalizationRoundingRuleSchema.describe(
          'Price rounding rule to apply to converted prices.',
        ),
        source_feeds: type(type(CatalogsAutoLocalizationSourceFeedSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Source (PRIMARY) feeds to localize from. The server materializes the full\nsource_feed x target_locale cross-product into locale rows.',
          ),
        target_country: CountrySchema.describe(
          'ISO 3166-1 alpha-2 target country to localize for. Together with the\ncatalog this forms the config identity.',
        ),
        target_locales: type(type(CatalogsLocaleSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('Target locales to generate. Each must be allowed for `target_country`.'),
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        auto_localization_config_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        auto_localization_config_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'rounding_rule?': CatalogsAutoLocalizationRoundingRuleSchema.describe(
          'Price rounding rule to apply to converted prices.',
        ),
        'source_feeds?': type(type(CatalogsAutoLocalizationSourceFeedSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Desired full set of source (PRIMARY) feeds (see model description for upsert semantics).',
          ),
        'target_locales?': type(type(CatalogsLocaleSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Desired full set of target locales (see model description for upsert semantics).',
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        auto_localization_config_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'target_locales?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CatalogsLocaleSchema).array(),
        ),
        'status?': CatalogsTranslationItemStatusSchema,
        'merchant_item_id?': type('string'),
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
      type({ 'bookmark?': 'string | null', items: type(CatalogsTranslationItemSchema).array() }),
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        auto_localization_config_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        scope: CatalogsTranslationApprovalScopeSchema.describe(
          'Selects which translations the review applies to.',
        ),
        target_status: CatalogsTranslationReviewStatusSchema.describe(
          'Desired review decision to apply to the selected translations (approve or reject only).',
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'country_to_locales?': type(type(CatalogsCountryLocaleEntrySchema).array())
          .and(type('unknown[] >= 1'))
          .describe('Country -> locales entries supported by the catalog.'),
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        operations: type(type(LocalInventoryOperationSchema).array())
          .and(type('1 <= unknown[] <= 1000'))
          .describe('Array of inventory operations. Up to 1000 items per request.'),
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        item_filters: type(type(ItemIdStoreCodePairSchema).array())
          .and(type('1 <= unknown[] <= 1000'))
          .describe(
            'Array of local inventory item identifiers. Each item requires an item_id and store_code pair. Up to 1000 items.',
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(LocalStoreIdSchema).array(),
          ),
        ),
        'ad_account_id?': type('string')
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
    .output(type({ 'bookmark?': 'string | null', items: type(LocalStoreSchema).array() })),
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(
      type(
        type({
          data: type(LocalStoreSchema)
            .or(
              type({
                id: type('string').and(/^\d+$/).describe('The ID of the local store.'),
                exceptions: PinterestLibErrorSchema,
              }),
            )
            .describe('Created/updated resource on success or error details on failure'),
        }),
      ).array(),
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(LocalStoreIdSchema).array(),
          ),
        ),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(
      type(
        type({
          id: type('string').and(/^\d+$/).describe('The ID of the local store.'),
          status: type(PinterestLibStatus204Schema).or(PinterestLibErrorSchema),
        }),
      ).array(),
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(
      type(
        type({
          data: type(LocalStoreSchema)
            .or(
              type({
                id: type('string').and(/^\d+$/).describe('The ID of the local store.'),
                exceptions: PinterestLibErrorSchema,
              }),
            )
            .describe('Created/updated resource on success or error details on failure'),
        }),
      ).array(),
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
      type({
        catalog_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        batch_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'country?': CountrySchema.describe("The collaborative catalog's country."),
        filters: CollaborativeCatalogFiltersSchema.describe(
          'Product filters for the collaborative catalog.',
        ),
        'locale?': CatalogsLocaleSchema.describe("The collaborative catalog's locale."),
        name: type('string').describe(
          'A human-friendly name associated to the collaborative catalog.',
        ),
        parent_catalog_id: type('string')
          .and(/^\d+$/)
          .describe('Parent retail catalog ID. Must reference an existing retail catalog.'),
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
      type({
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(IntegrationRecordSchema).array() })),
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
    .input(type({ external_business_id: type('string') }))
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
    .input(type({ external_business_id: type('string') }))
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
      type({
        external_business_id: type('string'),
        'additional_id_1?': type('string'),
        'connected_advertiser_id?': type('string'),
        'connected_lba_id?': type('string'),
        'connected_merchant_id?': type('string'),
        'connected_tag_id?': type('string'),
        'partner_access_token?': type('string'),
        'partner_access_token_expiry?': type('number'),
        'partner_metadata?': type('string'),
        'partner_primary_email?': type('string'),
        'partner_refresh_token?': type('string'),
        'partner_refresh_token_expiry?': type('number'),
        'scopes?': type('string'),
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
    .input(type({ id: PinterestLibIntegerFormatTypeSchema }))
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
      type({
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(MediaSchema).array() })),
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
    .input(type({ media_id: type('string').and(/^\d+$/) }))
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'names?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'asset_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PinterestLibIntegerFormatTypeSchema).array(),
        ),
        'asset_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaLibraryAssetTypeSchema).array(),
        ),
        'has_been_promoted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from_date?': PinterestLibISO8601DateFormatSchema,
        'to_date?': PinterestLibISO8601DateFormatSchema,
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort_order?': MediaLibrarySortOrderSchema,
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'pagination_token?': type('string'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        assets: type(type(MediaLibraryAssetCreateEntrySchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('Assets to create'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        assets: type(type(MediaLibraryAssetUpdateEntrySchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('Assets to update. Each entry is identified by its `asset_id`.'),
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
    .input(type({ merchant_id: type('string').and(/^\d+$/) }))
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
    .output(type(OverlayAssignmentRuleSchema).array()),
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
    .input(type({ id: type('string').and(/^\d+$/) }))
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
    .input(type({ id: type('string').and(/^\d+$/) }))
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
      type({
        id: type('string').and(/^\d+$/),
        'filters?': OverlayAssignmentRuleFiltersUpdateSchema.describe(
          'Filter criteria used to determine which products should receive the overlays.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the overlay assignment rule. Max length 100 characters.'),
        'overlay_ids?': type(PinterestLibIntegerFormatTypeSchema)
          .array()
          .describe(
            "List of overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by Pinterest's internal IDs.\nEach ID should be a string-formatted integer.\nReference one overlay per rule.",
          ),
        'user_overlay_ids?': type('string[]').describe(
          'List of merchant-provided overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by your own custom IDs.\nReference one overlay per rule.',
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
      type({
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(OverlaySchema).array() })),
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
    .input(type({ id: type('string').and(/^\d+$/) }))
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
    .input(type({ id: type('string').and(/^\d+$/) }))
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
      type({
        id: type('string').and(/^\d+$/),
        'end_time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'End time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch. Must be greater than start_time when set.',
          ),
        'images_input?': OverlayImagesRequestUpdateSchema.describe(
          'Overlay images input for create/update requests. Accepts either base64-encoded image data or image URLs with aspect ratios.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the overlay. Max length 100 characters.'),
        'start_time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Start time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch.',
          ),
        'user_overlay_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Merchant-provided overlay ID for external reference. Max length 50 characters when provided.',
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
      type({
        'pin_filter?': PinFilterSchema,
        'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_protected_pins?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'pin_type?': PinTypeSchema,
        'creative_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CreativeTypeSchema).array(),
        ),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'domain?': type('string'),
        'domains?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 100')),
        ),
        'include_product_tag_obj?': type(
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
    .output(type({ 'bookmark?': 'string | null', items: type(PinSchema).array() })),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'ai_disclosures?': AiDisclosuresSchema.describe(
          'AI disclosure declarations the creator has made about this Pin.',
        ),
        'alt_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        ).or('null'),
        'board_id?': type('string').and(/^\d+$/).describe('The board to which this Pin belongs.'),
        'board_section_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe('The board section to which this Pin belongs.'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'),
          ),
        ).or('null'),
        'dominant_color?': type('string | null').describe(
          'Dominant pin color. Hex number, e.g. `#6E7874`.',
        ),
        'is_removable?': type('boolean | null').describe(
          'If you set it to `true`, the Pin becomes ad-only and is automatically added to an "Ad-only Pins" board; so, you do not have to specify a `board_id`.\n**Note:** Ad-only pins cannot be repinned.',
        ),
        'link?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
          ),
        ).or('null'),
        'media_source?': PinMediaSourceSchema,
        'parent_pin_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe(
            'The source pin id if this pin was saved from another pin. [Learn more](https://help.pinterest.com/article/save-pins-on-pinterest).',
          ),
        'sponsor_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe(
            'The sponsor account id to request paid partnership from.  Currently the field is only available to a list of users in a closed beta.',
          ),
        'title?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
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
      type({
        pin_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
        ),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'app_types?': type("'ALL' | 'MOBILE' | 'TABLET' | 'WEB'"),
        metric_types: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(MultiPinsAnalyticsMetricTypesItemSchema).array(),
          ),
        ),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type({ '[string]': PinAnalyticsResponseSchema })),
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
      type({
        pin_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        pin_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        pin_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'ai_disclosures?': AiDisclosuresUpdateSchema.describe(
          'AI disclosure declarations the creator has made about this Pin.',
        ),
        'alt_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        ).or('null'),
        'board_id?': type('string').and(/^\d+$/).describe('The board to which this Pin belongs.'),
        'board_section_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe('The board section to which this Pin belongs.'),
        'carousel_slots?': type(CarouselSlotSchema).array().describe('Carousel Pin slots data.'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'),
          ),
        ).or('null'),
        'link?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
          ),
        ).or('null'),
        'title?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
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
      type({
        pin_id: type('string'),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'app_types?': type("'ALL' | 'MOBILE' | 'TABLET' | 'WEB'"),
        metric_types: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(QuerypinanalyticsmetrictypesItemsSchema).array(),
          ),
        ),
        'split_field?': type("'NO_SPLIT' | 'APP_TYPE'"),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        pin_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        pin_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        product_tags: type(type(ProductTagItemSchema).array())
          .and(type('1 <= unknown[] <= 24'))
          .describe('List of product tags to add. Maximum 24 items allowed.'),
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
      type({
        pin_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        product_tags: type(type(ProductTagItemSchema).array())
          .and(type('1 <= unknown[] <= 24'))
          .describe('List of product tags to delete.'),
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
      type({
        pin_id: type('string'),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'board_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe('Unique identifier of the board to which the pin will be saved.'),
        'board_section_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe('Unique identifier of the board section to which the pin will be saved.'),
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
    .output(type({ items: type(AdAccountsCountrySchema).array() })),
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
    .input(type({ 'report_type?': ReportTypeSchema }))
    .output(type({ items: type(DeliveryMetricsResponseItemsItemsSchema).array() })),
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
    .input(type({ date: type('string').and(/^\d{4}-\d{2}-\d{2}$/) }))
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
    .input(
      type({
        interest_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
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
      type({
        targeting_type: PublicTargetingTypeSchema,
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'client_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'oauth_signature?': type('string'),
        'timestamp?': type('string').and(/\d+/),
      }),
    )
    .output(type(TargetingOptionSchema).array()),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'query?': type('string'),
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(BoardSchema).array() })),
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
      type({
        term: type('string'),
        country_code: type('string'),
        'bookmark?': type('string'),
        'locale?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(SummaryPinSchema).array() })),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        query: type('string'),
        'bookmark?': type('string'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(PinSchema).array() })),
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
      type({
        terms: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        term: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10'),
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
    .input(type({ region: ProductCategoryRegionSchema }))
    .output(type(TrendsEditorialSchema).array()),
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
      type({
        region: TrendsSupportedRegionSchema,
        trend_type: TrendTypeSchema,
        'interests?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TrendsL1InterestSchema).array(),
        ),
        'genders?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TrendsGenderFilterSchema).array(),
        ),
        'ages?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TrendsAgeBucketSchema).array(),
        ),
        'include_keywords?': KeywordListSchema,
        'normalize_against_group?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'include_demographics?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        product_categories: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ProductCategoryEnumSchema).array()).and(type('1 <= unknown[] <= 20')),
        ),
        region: ProductCategoryRegionSchema,
        'lookback_window?': ProductCategoryDetailLookbackWindowSchema,
        'engagement_type?': ProductCategoriesEngagementTypeSchema,
      }),
    )
    .output(type(ProductCategoryDetailsSchema).array()),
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
      type({
        region: ProductCategoryRegionSchema,
        'verticals?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(VerticalProductCategorySchema).array(),
        ),
        'ages?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AgeTrendsBucketSchema).array(),
        ),
        'genders?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(GenderBucketSchema).array(),
        ),
        'engagement_type?': ProductCategoriesEngagementTypeSchema,
      }),
    )
    .output(type(TrendingProductCategorySchema).array()),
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
    .input(type({ 'interest?': InterestsEnumSchema, region: ProductCategoryRegionSchema }))
    .output(type(FeaturedTrendSchema).array()),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'from_claimed_content?': type("'OTHER' | 'CLAIMED' | 'BOTH'"),
        'pin_format?': type(
          "'ALL' | 'ORGANIC_IMAGE' | 'ORGANIC_PRODUCT' | 'ORGANIC_VIDEO' | 'ADS_STANDARD' | 'ADS_PRODUCT' | 'ADS_VIDEO' | 'ADS_IDEA'",
        ),
        'app_types?': type("'ALL' | 'MOBILE' | 'TABLET' | 'WEB'"),
        'content_type?': type("'ALL' | 'PAID' | 'ORGANIC'"),
        'source?': type("'ALL' | 'YOUR_PINS' | 'OTHER_PINS'"),
        'metric_types?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(QuerymetrictypesItemsSchema).array(),
          ),
        ),
        'split_field?': type("'NO_SPLIT' | 'APP_TYPE' | 'OWNED_CONTENT' | 'SOURCE' | 'PIN_FORMAT'"),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        sort_by: TopPinsSortBySchema,
        'from_claimed_content?': type("'OTHER' | 'CLAIMED' | 'BOTH'"),
        'pin_format?': type(
          "'ALL' | 'ORGANIC_IMAGE' | 'ORGANIC_PRODUCT' | 'ORGANIC_VIDEO' | 'ADS_STANDARD' | 'ADS_PRODUCT' | 'ADS_VIDEO' | 'ADS_IDEA'",
        ),
        'app_types?': type("'ALL' | 'MOBILE' | 'TABLET' | 'WEB'"),
        'content_type?': type("'ALL' | 'PAID' | 'ORGANIC'"),
        'source?': type("'ALL' | 'YOUR_PINS' | 'OTHER_PINS'"),
        'metric_types?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(QuerymetrictypesItemsSchema).array(),
          ),
        ),
        'num_of_pins?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'created_in_last_n_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('30'),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        sort_by: TopVideoPinsSortBySchema,
        'from_claimed_content?': type("'OTHER' | 'CLAIMED' | 'BOTH'"),
        'pin_format?': type(
          "'ALL' | 'ORGANIC_IMAGE' | 'ORGANIC_PRODUCT' | 'ORGANIC_VIDEO' | 'ADS_STANDARD' | 'ADS_PRODUCT' | 'ADS_VIDEO' | 'ADS_IDEA'",
        ),
        'app_types?': type("'ALL' | 'MOBILE' | 'TABLET' | 'WEB'"),
        'content_type?': type("'ALL' | 'PAID' | 'ORGANIC'"),
        'source?': type("'ALL' | 'YOUR_PINS' | 'OTHER_PINS'"),
        'metric_types?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(QueryvideopinmetrictypesItemsSchema).array(),
          ),
        ),
        'num_of_pins?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'created_in_last_n_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('30'),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
    .output(type(LinkedBusinessSchema).array()),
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
      type({
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(FollowUserSchema).array() })),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'explicit_following?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'feed_type?': UserFollowingFeedTypeSchema,
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(FollowUserSchema).array() })),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'explicit_following?': type(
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
    .output(type({ 'bookmark?': 'string | null', items: type(BoardSchema).array() })),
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
      type({
        username: type('string').and(/(?!^\d+$)^.+$/),
        'auto_follow?': type('boolean').describe(
          '  Whether this request comes as result of auto-follow after clicking on a link.\n  Follow links can be used by partners on their site or in emails.\n  Only selected partners can be followed this way. We verify that partner can be auto-followed.',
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
      type({
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(UserWebsiteSchema).array() })),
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'verification_method?': WebsiteVerificationMethodSchema.describe(
          'Method used to verify website ownership.',
        ),
        'website?': type('string').describe('Website with path or domain only'),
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
    .input(type({ website: type('string') }))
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
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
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
      type({
        username: type('string').and(/(?!^\d+$)^.+$/),
        'bookmark?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(InterestSchema).array() })),
}
