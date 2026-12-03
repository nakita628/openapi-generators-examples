import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AdvertiserAdServerConfigSchema,
  AdvertiserBillingConfigSchema,
  AdvertiserCreativeConfigSchema,
  AdvertiserDataAccessConfigSchema,
  AdvertiserGeneralConfigSchema,
  AdvertiserSchema,
  AdvertiserTargetingConfigSchema,
  AgeRangeAssignedTargetingOptionDetailsSchema,
  AppAssignedTargetingOptionDetailsSchema,
  AppCategoryAssignedTargetingOptionDetailsSchema,
  AssetAssociationSchema,
  AssignedInventorySourceSchema,
  AssignedLocationSchema,
  AssignedTargetingOptionSchema,
  AssignedUserRoleSchema,
  AudienceGroupAssignedTargetingOptionDetailsSchema,
  AudioContentTypeAssignedTargetingOptionDetailsSchema,
  AudioVideoOffsetSchema,
  AuditAdvertiserResponseSchema,
  AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
  BiddingStrategySchema,
  BrowserAssignedTargetingOptionDetailsSchema,
  BulkEditAdvertiserAssignedTargetingOptionsResponseSchema,
  BulkEditAssignedInventorySourcesResponseSchema,
  BulkEditAssignedLocationsResponseSchema,
  BulkEditAssignedTargetingOptionsResponseSchema,
  BulkEditAssignedUserRolesResponseSchema,
  BulkEditNegativeKeywordsResponseSchema,
  BulkEditPartnerAssignedTargetingOptionsResponseSchema,
  BulkEditSitesResponseSchema,
  BulkListAdGroupAssignedTargetingOptionsResponseSchema,
  BulkListAdvertiserAssignedTargetingOptionsResponseSchema,
  BulkListAssignedTargetingOptionsResponseSchema,
  BulkListCampaignAssignedTargetingOptionsResponseSchema,
  BulkListInsertionOrderAssignedTargetingOptionsResponseSchema,
  BulkUpdateLineItemsResponseSchema,
  BusinessChainAssignedTargetingOptionDetailsSchema,
  BusinessChainSearchTermsSchema,
  CampaignBudgetSchema,
  CampaignFlightSchema,
  CampaignGoalSchema,
  CampaignSchema,
  CarrierAndIspAssignedTargetingOptionDetailsSchema,
  CategoryAssignedTargetingOptionDetailsSchema,
  ChannelAssignedTargetingOptionDetailsSchema,
  ChannelSchema,
  CmTrackingAdSchema,
  CombinedAudienceSchema,
  ContactInfoListSchema,
  ContentDurationAssignedTargetingOptionDetailsSchema,
  ContentGenreAssignedTargetingOptionDetailsSchema,
  ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
  ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
  ContentStreamTypeAssignedTargetingOptionDetailsSchema,
  ConversionCountingConfigSchema,
  CounterEventSchema,
  CreateAssetResponseSchema,
  CreateAssignedTargetingOptionsRequestSchema,
  CreativeConfigSchema,
  CreativeSchema,
  CustomBiddingAlgorithmSchema,
  CustomBiddingModelDetailsSchema,
  CustomBiddingScriptRefSchema,
  CustomBiddingScriptSchema,
  CustomListSchema,
  DayAndTimeAssignedTargetingOptionDetailsSchema,
  DeleteAssignedTargetingOptionsRequestSchema,
  DeviceMakeModelAssignedTargetingOptionDetailsSchema,
  DeviceTypeAssignedTargetingOptionDetailsSchema,
  DigitalContentLabelAssignedTargetingOptionDetailsSchema,
  DimensionsSchema,
  DuplicateLineItemResponseSchema,
  EditCustomerMatchMembersResponseSchema,
  EditGuaranteedOrderReadAccessorsResponseSchema,
  EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema,
  EmptySchema,
  EnvironmentAssignedTargetingOptionDetailsSchema,
  ExchangeAssignedTargetingOptionDetailsSchema,
  ExitEventSchema,
  FirstAndThirdPartyAudienceSchema,
  FloodlightGroupSchema,
  FrequencyCapSchema,
  GenderAssignedTargetingOptionDetailsSchema,
  GeoRegionAssignedTargetingOptionDetailsSchema,
  GeoRegionSearchTermsSchema,
  GoogleAudienceSchema,
  GoogleBytestreamMediaSchema,
  GuaranteedOrderSchema,
  GuaranteedOrderStatusSchema,
  HouseholdIncomeAssignedTargetingOptionDetailsSchema,
  IdFilterSchema,
  InsertionOrderBudgetSchema,
  InsertionOrderSchema,
  IntegrationDetailsSchema,
  InventorySourceAccessorsSchema,
  InventorySourceAssignedTargetingOptionDetailsSchema,
  InventorySourceFilterSchema,
  InventorySourceGroupAssignedTargetingOptionDetailsSchema,
  InventorySourceGroupSchema,
  InventorySourceSchema,
  InventorySourceStatusSchema,
  KeywordAssignedTargetingOptionDetailsSchema,
  LanguageAssignedTargetingOptionDetailsSchema,
  LineItemBudgetSchema,
  LineItemFlightSchema,
  LineItemSchema,
  ListAdvertiserAssignedTargetingOptionsResponseSchema,
  ListAdvertisersResponseSchema,
  ListAssignedInventorySourcesResponseSchema,
  ListAssignedLocationsResponseSchema,
  ListCampaignAssignedTargetingOptionsResponseSchema,
  ListCampaignsResponseSchema,
  ListChannelsResponseSchema,
  ListCombinedAudiencesResponseSchema,
  ListCreativesResponseSchema,
  ListCustomBiddingAlgorithmsResponseSchema,
  ListCustomBiddingScriptsResponseSchema,
  ListCustomListsResponseSchema,
  ListFirstAndThirdPartyAudiencesResponseSchema,
  ListGoogleAudiencesResponseSchema,
  ListGuaranteedOrdersResponseSchema,
  ListInsertionOrderAssignedTargetingOptionsResponseSchema,
  ListInsertionOrdersResponseSchema,
  ListInventorySourceGroupsResponseSchema,
  ListInventorySourcesResponseSchema,
  ListInvoicesResponseSchema,
  ListLineItemAssignedTargetingOptionsResponseSchema,
  ListLineItemsResponseSchema,
  ListLocationListsResponseSchema,
  ListManualTriggersResponseSchema,
  ListNegativeKeywordListsResponseSchema,
  ListNegativeKeywordsResponseSchema,
  ListPartnerAssignedTargetingOptionsResponseSchema,
  ListPartnersResponseSchema,
  ListSitesResponseSchema,
  ListTargetingOptionsResponseSchema,
  ListUsersResponseSchema,
  ListYoutubeAdGroupAdsResponseSchema,
  ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema,
  ListYoutubeAdGroupsResponseSchema,
  LocationListSchema,
  LookupInvoiceCurrencyResponseSchema,
  ManualTriggerSchema,
  MobileAppSchema,
  MobileDeviceIdListSchema,
  NativeContentPositionAssignedTargetingOptionDetailsSchema,
  NegativeKeywordListAssignedTargetingOptionDetailsSchema,
  NegativeKeywordListSchema,
  NegativeKeywordSchema,
  ObaIconSchema,
  OmidAssignedTargetingOptionDetailsSchema,
  OnScreenPositionAssignedTargetingOptionDetailsSchema,
  OperatingSystemAssignedTargetingOptionDetailsSchema,
  OperationSchema,
  PacingSchema,
  ParentEntityFilterSchema,
  ParentalStatusAssignedTargetingOptionDetailsSchema,
  PartnerCostSchema,
  PartnerRevenueModelSchema,
  PartnerSchema,
  PerformanceGoalSchema,
  PoiAssignedTargetingOptionDetailsSchema,
  PoiSearchTermsSchema,
  ProximityLocationListAssignedTargetingOptionDetailsSchema,
  RateDetailsSchema,
  RegionalLocationListAssignedTargetingOptionDetailsSchema,
  ReplaceNegativeKeywordsResponseSchema,
  ReplaceSitesResponseSchema,
  ReviewStatusInfoSchema,
  ScriptErrorSchema,
  SearchTargetingOptionsResponseSchema,
  SensitiveCategoryAssignedTargetingOptionDetailsSchema,
  SessionPositionAssignedTargetingOptionDetailsSchema,
  SiteSchema,
  SubExchangeAssignedTargetingOptionDetailsSchema,
  TargetingExpansionConfigSchema,
  TargetingOptionSchema,
  ThirdPartyUrlSchema,
  ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
  TimeRangeSchema,
  TimerEventSchema,
  TranscodeSchema,
  UniversalAdIdSchema,
  UrlAssignedTargetingOptionDetailsSchema,
  UserRewardedContentAssignedTargetingOptionDetailsSchema,
  UserSchema,
  VideoPlayerSizeAssignedTargetingOptionDetailsSchema,
  ViewabilityAssignedTargetingOptionDetailsSchema,
  YoutubeAdGroupAdSchema,
  YoutubeAdGroupSchema,
  YoutubeAndPartnersSettingsSchema,
  YoutubeChannelAssignedTargetingOptionDetailsSchema,
  YoutubeVideoAssignedTargetingOptionDetailsSchema,
} from './components'

export const contract = {
  getDownloadResourceName: oc
    .route({
      method: 'GET',
      path: '/download/{resourceName}',
      tags: ['media'],
      description:
        'Downloads media. Download is supported on the URI `/download/{resource_name=**}?alt=media.` **Note**: Download requests will not be successful without including `alt=media` query string.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleBytestreamMediaSchema),
  postMediaResourceName: oc
    .route({
      method: 'POST',
      path: '/media/{resourceName}',
      tags: ['media'],
      description:
        'Uploads media. Upload is supported on the URI `/upload/media/{resource_name=**}?upload_type=media.` **Note**: Upload requests will not be successful without including `upload_type=media` query string.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleBytestreamMediaSchema),
  getV2Advertisers: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers',
      tags: ['advertisers'],
      description:
        'Lists advertisers that are accessible to the current user. The order is defined by the order_by parameter. A single partner_id is required. Cross-partner listing is not supported.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListAdvertisersResponseSchema),
  postV2Advertisers: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers',
      tags: ['advertisers'],
      description:
        'Creates a new advertiser. Returns the newly created advertiser if successful. This method can take up to 180 seconds to complete.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        adServerConfig: v.optional(AdvertiserAdServerConfigSchema),
        advertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The unique ID of the advertiser. Assigned by the system.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        billingConfig: v.optional(AdvertiserBillingConfigSchema),
        creativeConfig: v.optional(AdvertiserCreativeConfigSchema),
        dataAccessConfig: v.optional(AdvertiserDataAccessConfigSchema),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the advertiser. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        entityStatus: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_STATUS_UNSPECIFIED',
              'ENTITY_STATUS_ACTIVE',
              'ENTITY_STATUS_ARCHIVED',
              'ENTITY_STATUS_DRAFT',
              'ENTITY_STATUS_PAUSED',
              'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
            ]),
            v.description(
              'Required. Controls whether or not insertion orders and line items of the advertiser can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_PAUSED` and `ENTITY_STATUS_SCHEDULED_FOR_DELETION`. * If set to `ENTITY_STATUS_SCHEDULED_FOR_DELETION`, the advertiser will be deleted 30 days from when it was first scheduled for deletion.',
            ),
          ),
        ),
        generalConfig: v.optional(AdvertiserGeneralConfigSchema),
        integrationDetails: v.optional(IntegrationDetailsSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the advertiser.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        partnerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The unique ID of the partner that the advertiser belongs to.',
            ),
          ),
        ),
        prismaEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether integration with Mediaocean (Prisma) is enabled. By enabling this, you agree to the following: On behalf of my company, I authorize Mediaocean (Prisma) to send budget segment plans to Google, and I authorize Google to send corresponding reporting and invoices from DV360 to Mediaocean for the purposes of budget planning, billing, and reconciliation for this advertiser.',
            ),
          ),
        ),
        servingConfig: v.optional(AdvertiserTargetingConfigSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the advertiser was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(AdvertiserSchema),
  getV2AdvertisersAdvertiserId: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}',
      tags: ['advertisers'],
      description: 'Gets an advertiser.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(AdvertiserSchema),
  deleteV2AdvertisersAdvertiserId: oc
    .route({
      method: 'DELETE',
      path: '/v2/advertisers/{advertiserId}',
      tags: ['advertisers'],
      description:
        'Deletes an advertiser. Deleting an advertiser will delete all of its child resources, for example, campaigns, insertion orders and line items. A deleted advertiser cannot be recovered.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  patchV2AdvertisersAdvertiserId: oc
    .route({
      method: 'PATCH',
      path: '/v2/advertisers/{advertiserId}',
      tags: ['advertisers'],
      description: 'Updates an existing advertiser. Returns the updated advertiser if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        adServerConfig: v.optional(AdvertiserAdServerConfigSchema),
        billingConfig: v.optional(AdvertiserBillingConfigSchema),
        creativeConfig: v.optional(AdvertiserCreativeConfigSchema),
        dataAccessConfig: v.optional(AdvertiserDataAccessConfigSchema),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the advertiser. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        entityStatus: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_STATUS_UNSPECIFIED',
              'ENTITY_STATUS_ACTIVE',
              'ENTITY_STATUS_ARCHIVED',
              'ENTITY_STATUS_DRAFT',
              'ENTITY_STATUS_PAUSED',
              'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
            ]),
            v.description(
              'Required. Controls whether or not insertion orders and line items of the advertiser can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_PAUSED` and `ENTITY_STATUS_SCHEDULED_FOR_DELETION`. * If set to `ENTITY_STATUS_SCHEDULED_FOR_DELETION`, the advertiser will be deleted 30 days from when it was first scheduled for deletion.',
            ),
          ),
        ),
        generalConfig: v.optional(AdvertiserGeneralConfigSchema),
        integrationDetails: v.optional(IntegrationDetailsSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the advertiser.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        partnerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The unique ID of the partner that the advertiser belongs to.',
            ),
          ),
        ),
        prismaEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether integration with Mediaocean (Prisma) is enabled. By enabling this, you agree to the following: On behalf of my company, I authorize Mediaocean (Prisma) to send budget segment plans to Google, and I authorize Google to send corresponding reporting and invoices from DV360 to Mediaocean for the purposes of budget planning, billing, and reconciliation for this advertiser.',
            ),
          ),
        ),
        servingConfig: v.optional(AdvertiserTargetingConfigSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the advertiser was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(AdvertiserSchema),
  postV2AdvertisersAdvertiserIdAssets: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/assets',
      tags: ['advertisers'],
      description:
        'Uploads an asset. Returns the ID of the newly uploaded asset if successful. The asset file size should be no more than 10 MB for images, 200 MB for ZIP files, and 1 GB for videos. Must be used within the [multipart media upload process](/display-video/api/guides/how-tos/upload#multipart). Examples using provided client libraries can be found in our [Creating Creatives guide](/display-video/api/guides/creating-creatives/overview#upload_an_asset).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(CreateAssetResponseSchema),
  getV2AdvertisersAdvertiserIdCampaigns: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/campaigns',
      tags: ['advertisers'],
      description:
        'Lists campaigns in an advertiser. The order is defined by the order_by parameter. If a filter by entity_status is not specified, campaigns with `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCampaignsResponseSchema),
  postV2AdvertisersAdvertiserIdCampaigns: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/campaigns',
      tags: ['advertisers'],
      description: 'Creates a new campaign. Returns the newly created campaign if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        campaignBudgets: v.optional(
          v.pipe(
            v.array(CampaignBudgetSchema),
            v.description(
              'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
            ),
          ),
        ),
        campaignFlight: v.optional(CampaignFlightSchema),
        campaignGoal: v.optional(CampaignGoalSchema),
        campaignId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The unique ID of the campaign. Assigned by the system.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the campaign. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        entityStatus: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_STATUS_UNSPECIFIED',
              'ENTITY_STATUS_ACTIVE',
              'ENTITY_STATUS_ARCHIVED',
              'ENTITY_STATUS_DRAFT',
              'ENTITY_STATUS_PAUSED',
              'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
            ]),
            v.description(
              'Required. Controls whether or not the insertion orders under this campaign can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. * For CreateCampaign method, `ENTITY_STATUS_ARCHIVED` is not allowed.',
            ),
          ),
        ),
        frequencyCap: v.optional(FrequencyCapSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the campaign.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the campaign was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CampaignSchema),
  getV2AdvertisersAdvertiserIdCampaignsCampaignId: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/campaigns/{campaignId}',
      tags: ['advertisers'],
      description: 'Gets a campaign.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        campaignId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(CampaignSchema),
  deleteV2AdvertisersAdvertiserIdCampaignsCampaignId: oc
    .route({
      method: 'DELETE',
      path: '/v2/advertisers/{advertiserId}/campaigns/{campaignId}',
      tags: ['advertisers'],
      description:
        'Permanently deletes a campaign. A deleted campaign cannot be recovered. The campaign should be archived first, i.e. set entity_status to `ENTITY_STATUS_ARCHIVED`, to be able to delete it.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        campaignId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  patchV2AdvertisersAdvertiserIdCampaignsCampaignId: oc
    .route({
      method: 'PATCH',
      path: '/v2/advertisers/{advertiserId}/campaigns/{campaignId}',
      tags: ['advertisers'],
      description: 'Updates an existing campaign. Returns the updated campaign if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        campaignId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        campaignBudgets: v.optional(
          v.pipe(
            v.array(CampaignBudgetSchema),
            v.description(
              'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
            ),
          ),
        ),
        campaignFlight: v.optional(CampaignFlightSchema),
        campaignGoal: v.optional(CampaignGoalSchema),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the campaign. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        entityStatus: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_STATUS_UNSPECIFIED',
              'ENTITY_STATUS_ACTIVE',
              'ENTITY_STATUS_ARCHIVED',
              'ENTITY_STATUS_DRAFT',
              'ENTITY_STATUS_PAUSED',
              'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
            ]),
            v.description(
              'Required. Controls whether or not the insertion orders under this campaign can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. * For CreateCampaign method, `ENTITY_STATUS_ARCHIVED` is not allowed.',
            ),
          ),
        ),
        frequencyCap: v.optional(FrequencyCapSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the campaign.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the campaign was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CampaignSchema),
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    oc
      .route({
        method: 'GET',
        path: '/v2/advertisers/{advertiserId}/campaigns/{campaignId}/targetingTypes/{targetingType}/assignedTargetingOptions',
        tags: ['advertisers'],
        description:
          'Lists the targeting options assigned to a campaign for a specified targeting type.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          campaignId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          filter: v.optional(v.string()),
          orderBy: v.optional(v.string()),
          pageSize: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
          pageToken: v.optional(v.string()),
        }),
      )
      .output(ListCampaignAssignedTargetingOptionsResponseSchema),
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    oc
      .route({
        method: 'GET',
        path: '/v2/advertisers/{advertiserId}/campaigns/{campaignId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
        tags: ['advertisers'],
        description: 'Gets a single targeting option assigned to a campaign.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          campaignId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          assignedTargetingOptionId: v.string(),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
        }),
      )
      .output(AssignedTargetingOptionSchema),
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdListAssignedTargetingOptions: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/campaigns/{campaignId}:listAssignedTargetingOptions',
      tags: ['advertisers'],
      description: 'Lists assigned targeting options of a campaign across targeting types.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        campaignId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(BulkListCampaignAssignedTargetingOptionsResponseSchema),
  getV2AdvertisersAdvertiserIdChannels: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/channels',
      tags: ['advertisers'],
      description: 'Lists channels for a partner or advertiser.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListChannelsResponseSchema),
  postV2AdvertisersAdvertiserIdChannels: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/channels',
      tags: ['advertisers'],
      description: 'Creates a new channel. Returns the newly created channel if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.optional(v.string()),
        channelId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The unique ID of the channel. Assigned by the system.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the channel.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        negativelyTargetedLineItemCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of line items that are directly targeting this channel negatively.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        positivelyTargetedLineItemCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of line items that are directly targeting this channel positively.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ChannelSchema),
  patchV2AdvertisersAdvertiserIdChannelsChannelId: oc
    .route({
      method: 'PATCH',
      path: '/v2/advertisers/{advertiserId}/channels/{channelId}',
      tags: ['advertisers'],
      description: 'Updates a channel. Returns the updated channel if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        channelId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the channel.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        negativelyTargetedLineItemCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of line items that are directly targeting this channel negatively.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        positivelyTargetedLineItemCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of line items that are directly targeting this channel positively.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ChannelSchema),
  getV2AdvertisersAdvertiserIdChannelsChannelIdSites: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/channels/{channelId}/sites',
      tags: ['advertisers'],
      description: 'Lists sites in a channel.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        channelId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListSitesResponseSchema),
  deleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppId: oc
    .route({
      method: 'DELETE',
      path: '/v2/advertisers/{advertiserId}/channels/{channelId}/sites/{urlOrAppId}',
      tags: ['advertisers'],
      description: 'Deletes a site from a channel.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        channelId: v.string(),
        urlOrAppId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEdit: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/channels/{channelId}/sites:bulkEdit',
      tags: ['advertisers'],
      description:
        'Bulk edits sites under a single channel. The operation will delete the sites provided in BulkEditSitesRequest.deleted_sites and then create the sites provided in BulkEditSitesRequest.created_sites.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        channelId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createdSites: v.optional(
          v.pipe(
            v.array(SiteSchema),
            v.description('The sites to create in batch, specified as a list of Sites.'),
          ),
        ),
        deletedSites: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The sites to delete in batch, specified as a list of site url_or_app_ids.',
            ),
          ),
        ),
        partnerId: v.optional(
          v.pipe(v.string(), v.description('The ID of the partner that owns the parent channel.')),
        ),
      }),
    )
    .output(BulkEditSitesResponseSchema),
  postV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplace: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/channels/{channelId}/sites:replace',
      tags: ['advertisers'],
      description:
        'Replaces all of the sites under a single channel. The operation will replace the sites under a channel with the sites provided in ReplaceSitesRequest.new_sites.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        channelId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        newSites: v.optional(
          v.pipe(
            v.array(SiteSchema),
            v.description(
              'The sites that will replace the existing sites assigned to the channel, specified as a list of Sites.',
            ),
          ),
        ),
        partnerId: v.optional(
          v.pipe(v.string(), v.description('The ID of the partner that owns the parent channel.')),
        ),
      }),
    )
    .output(ReplaceSitesResponseSchema),
  getV2AdvertisersAdvertiserIdCreatives: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/creatives',
      tags: ['advertisers'],
      description:
        'Lists creatives in an advertiser. The order is defined by the order_by parameter. If a filter by entity_status is not specified, creatives with `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCreativesResponseSchema),
  postV2AdvertisersAdvertiserIdCreatives: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/creatives',
      tags: ['advertisers'],
      description: 'Creates a new creative. Returns the newly created creative if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        additionalDimensions: v.optional(
          v.pipe(
            v.array(DimensionsSchema),
            v.description(
              'Additional dimensions. Applicable when creative_type is one of: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_LIGHTBOX` * `CREATIVE_TYPE_PUBLISHER_HOSTED` If this field is specified, width_pixels and height_pixels are both required and must be greater than or equal to 0.',
            ),
          ),
        ),
        appendedTag: v.optional(
          v.pipe(
            v.string(),
            v.description('Third-party HTML tracking tag to be appended to the creative tag.'),
          ),
        ),
        assets: v.optional(
          v.pipe(
            v.array(AssetAssociationSchema),
            v.description('Required. Assets associated to this creative.'),
          ),
        ),
        cmPlacementId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the Campaign Manager 360 placement associated with the creative. This field is only applicable for creatives that are synced from Campaign Manager.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        cmTrackingAd: v.optional(CmTrackingAdSchema),
        companionCreativeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The IDs of companion creatives for a video creative. You can assign existing display creatives (with image or HTML5 assets) to serve surrounding the publisher's video player. Companions display around the video player while the video is playing and remain after the video has completed. Creatives contain additional dimensions can not be companion creatives. This field is only supported for following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`",
            ),
          ),
        ),
        counterEvents: v.optional(
          v.pipe(
            v.array(CounterEventSchema),
            v.description(
              'Counter events for a rich media creative. Counters track the number of times that a user interacts with any part of a rich media creative in a specified way (mouse-overs, mouse-outs, clicks, taps, data loading, keyboard entries, etc.). Any event that can be captured in the creative can be recorded as a counter. Leave it empty or unset for creatives containing image assets only.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the creative was created. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        creativeAttributes: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'CREATIVE_ATTRIBUTE_UNSPECIFIED',
                'CREATIVE_ATTRIBUTE_VAST',
                'CREATIVE_ATTRIBUTE_VPAID_LINEAR',
                'CREATIVE_ATTRIBUTE_VPAID_NON_LINEAR',
              ]),
            ),
            v.description(
              'Output only. A list of attributes of the creative that is generated by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        creativeId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The unique ID of the creative. Assigned by the system.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        creativeType: v.optional(
          v.pipe(
            v.picklist([
              'CREATIVE_TYPE_UNSPECIFIED',
              'CREATIVE_TYPE_STANDARD',
              'CREATIVE_TYPE_EXPANDABLE',
              'CREATIVE_TYPE_VIDEO',
              'CREATIVE_TYPE_NATIVE',
              'CREATIVE_TYPE_TEMPLATED_APP_INSTALL',
              'CREATIVE_TYPE_NATIVE_SITE_SQUARE',
              'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_INTERSTITIAL',
              'CREATIVE_TYPE_LIGHTBOX',
              'CREATIVE_TYPE_NATIVE_APP_INSTALL',
              'CREATIVE_TYPE_NATIVE_APP_INSTALL_SQUARE',
              'CREATIVE_TYPE_AUDIO',
              'CREATIVE_TYPE_PUBLISHER_HOSTED',
              'CREATIVE_TYPE_NATIVE_VIDEO',
              'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_VIDEO',
            ]),
            v.description('Required. Immutable. The type of the creative.'),
          ),
        ),
        dimensions: v.optional(DimensionsSchema),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the creative. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        dynamic: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Indicates whether the creative is dynamic.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        entityStatus: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_STATUS_UNSPECIFIED',
              'ENTITY_STATUS_ACTIVE',
              'ENTITY_STATUS_ARCHIVED',
              'ENTITY_STATUS_DRAFT',
              'ENTITY_STATUS_PAUSED',
              'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
            ]),
            v.description(
              'Required. Controls whether or not the creative can serve. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED` * `ENTITY_STATUS_PAUSED`',
            ),
          ),
        ),
        exitEvents: v.optional(
          v.pipe(
            v.array(ExitEventSchema),
            v.description(
              'Required. Exit events for this creative. An exit (also known as a click tag) is any area in your creative that someone can click or tap to open an advertiser\'s landing page. Every creative must include at least one exit. You can add an exit to your creative in any of the following ways: * Use Google Web Designer\'s tap area. * Define a JavaScript variable called "clickTag". * Use the Enabler (Enabler.exit()) to track exits in rich media formats.',
            ),
          ),
        ),
        expandOnHover: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates the creative will automatically expand on hover. Optional and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
            ),
          ),
        ),
        expandingDirection: v.optional(
          v.pipe(
            v.picklist([
              'EXPANDING_DIRECTION_UNSPECIFIED',
              'EXPANDING_DIRECTION_NONE',
              'EXPANDING_DIRECTION_UP',
              'EXPANDING_DIRECTION_DOWN',
              'EXPANDING_DIRECTION_LEFT',
              'EXPANDING_DIRECTION_RIGHT',
              'EXPANDING_DIRECTION_UP_AND_LEFT',
              'EXPANDING_DIRECTION_UP_AND_RIGHT',
              'EXPANDING_DIRECTION_DOWN_AND_LEFT',
              'EXPANDING_DIRECTION_DOWN_AND_RIGHT',
              'EXPANDING_DIRECTION_UP_OR_DOWN',
              'EXPANDING_DIRECTION_LEFT_OR_RIGHT',
              'EXPANDING_DIRECTION_ANY_DIAGONAL',
            ]),
            v.description(
              'Optional. Specifies the expanding direction of the creative. Required and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
            ),
          ),
        ),
        hostingSource: v.optional(
          v.pipe(
            v.picklist([
              'HOSTING_SOURCE_UNSPECIFIED',
              'HOSTING_SOURCE_CM',
              'HOSTING_SOURCE_THIRD_PARTY',
              'HOSTING_SOURCE_HOSTED',
              'HOSTING_SOURCE_RICH_MEDIA',
            ]),
            v.description('Required. Indicates where the creative is hosted.'),
          ),
        ),
        html5Video: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates the third-party VAST tag creative requires HTML5 Video support. Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        iasCampaignMonitoring: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether Integral Ad Science (IAS) campaign monitoring is enabled. To enable this for the creative, make sure the Advertiser.creative_config.ias_client_id has been set to your IAS client ID.',
            ),
          ),
        ),
        integrationCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID information used to link this creative to an external system. Must be UTF-8 encoded with a length of no more than 10,000 characters.',
            ),
          ),
        ),
        jsTrackerUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'JavaScript measurement URL from supported third-party verification providers (ComScore, DoubleVerify, IAS, Moat). HTML script tags are not supported. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`',
            ),
          ),
        ),
        lineItemIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. The IDs of the line items this creative is associated with. To associate a creative to a line item, use LineItem.creative_ids instead.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mediaDuration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Media duration of the creative. Applicable when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_PUBLISHER_HOSTED`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mp3Audio: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates the third-party audio creative supports MP3. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the creative.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User notes for this creative. Must be UTF-8 encoded with a length of no more than 20,000 characters.',
            ),
          ),
        ),
        obaIcon: v.optional(ObaIconSchema),
        oggAudio: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        progressOffset: v.optional(AudioVideoOffsetSchema),
        requireHtml5: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates that the creative relies on HTML5 to render properly. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
            ),
          ),
        ),
        requireMraid: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates that the creative requires MRAID (Mobile Rich Media Ad Interface Definitions system). Set this if the creative relies on mobile gestures for interactivity, such as swiping or tapping. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
            ),
          ),
        ),
        requirePingForAttribution: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates that the creative will wait for a return ping for attribution. Only valid when using a Campaign Manager 360 tracking ad with a third-party ad server parameter and the ${DC_DBM_TOKEN} macro. Optional and only valid for third-party tag creatives or third-party VAST tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
        reviewStatus: v.optional(ReviewStatusInfoSchema),
        skipOffset: v.optional(AudioVideoOffsetSchema),
        skippable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user can choose to skip a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
        thirdPartyTag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The original third-party tag used for the creative. Required and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
            ),
          ),
        ),
        thirdPartyUrls: v.optional(
          v.pipe(
            v.array(ThirdPartyUrlSchema),
            v.description(
              'Tracking URLs from third parties to track interactions with a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
            ),
          ),
        ),
        timerEvents: v.optional(
          v.pipe(
            v.array(TimerEventSchema),
            v.description(
              'Timer custom events for a rich media creative. Timers track the time during which a user views and interacts with a specified part of a rich media creative. A creative can have multiple timer events, each timed independently. Leave it empty or unset for creatives containing image assets only.',
            ),
          ),
        ),
        trackerUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Tracking URLs for analytics providers or third-party ad technology vendors. The URLs must start with https (except on inventory that doesn't require SSL compliance). If using macros in your URL, use only macros supported by Display & Video 360. Standard URLs only, no IMG or SCRIPT tags. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`",
            ),
          ),
        ),
        transcodes: v.optional(
          v.pipe(
            v.array(TranscodeSchema),
            v.description(
              "Output only. Audio/Video transcodes. Display & Video 360 transcodes the main asset into a number of alternative versions that use different file formats or have different properties (resolution, audio bit rate, and video bit rate), each designed for specific video players or bandwidths. These transcodes give a publisher's system more options to choose from for each impression on your video and ensures that the appropriate file serves based on the viewer’s connection and screen size. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_AUDIO`",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        universalAdId: v.optional(UniversalAdIdSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the creative was last updated, either by the user or system (e.g. creative review). Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        vastTagUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The URL of the VAST tag for a third-party VAST tag creative. Required and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
        vpaid: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates the third-party VAST tag creative requires VPAID (Digital Video Player-Ad Interface). Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CreativeSchema),
  getV2AdvertisersAdvertiserIdCreativesCreativeId: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/creatives/{creativeId}',
      tags: ['advertisers'],
      description: 'Gets a creative.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        creativeId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(CreativeSchema),
  deleteV2AdvertisersAdvertiserIdCreativesCreativeId: oc
    .route({
      method: 'DELETE',
      path: '/v2/advertisers/{advertiserId}/creatives/{creativeId}',
      tags: ['advertisers'],
      description:
        'Deletes a creative. Returns error code `NOT_FOUND` if the creative does not exist. The creative should be archived first, i.e. set entity_status to `ENTITY_STATUS_ARCHIVED`, before it can be deleted.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        creativeId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  patchV2AdvertisersAdvertiserIdCreativesCreativeId: oc
    .route({
      method: 'PATCH',
      path: '/v2/advertisers/{advertiserId}/creatives/{creativeId}',
      tags: ['advertisers'],
      description: 'Updates an existing creative. Returns the updated creative if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        creativeId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        additionalDimensions: v.optional(
          v.pipe(
            v.array(DimensionsSchema),
            v.description(
              'Additional dimensions. Applicable when creative_type is one of: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_LIGHTBOX` * `CREATIVE_TYPE_PUBLISHER_HOSTED` If this field is specified, width_pixels and height_pixels are both required and must be greater than or equal to 0.',
            ),
          ),
        ),
        appendedTag: v.optional(
          v.pipe(
            v.string(),
            v.description('Third-party HTML tracking tag to be appended to the creative tag.'),
          ),
        ),
        assets: v.optional(
          v.pipe(
            v.array(AssetAssociationSchema),
            v.description('Required. Assets associated to this creative.'),
          ),
        ),
        cmPlacementId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the Campaign Manager 360 placement associated with the creative. This field is only applicable for creatives that are synced from Campaign Manager.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        cmTrackingAd: v.optional(CmTrackingAdSchema),
        companionCreativeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The IDs of companion creatives for a video creative. You can assign existing display creatives (with image or HTML5 assets) to serve surrounding the publisher's video player. Companions display around the video player while the video is playing and remain after the video has completed. Creatives contain additional dimensions can not be companion creatives. This field is only supported for following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`",
            ),
          ),
        ),
        counterEvents: v.optional(
          v.pipe(
            v.array(CounterEventSchema),
            v.description(
              'Counter events for a rich media creative. Counters track the number of times that a user interacts with any part of a rich media creative in a specified way (mouse-overs, mouse-outs, clicks, taps, data loading, keyboard entries, etc.). Any event that can be captured in the creative can be recorded as a counter. Leave it empty or unset for creatives containing image assets only.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the creative was created. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        creativeAttributes: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'CREATIVE_ATTRIBUTE_UNSPECIFIED',
                'CREATIVE_ATTRIBUTE_VAST',
                'CREATIVE_ATTRIBUTE_VPAID_LINEAR',
                'CREATIVE_ATTRIBUTE_VPAID_NON_LINEAR',
              ]),
            ),
            v.description(
              'Output only. A list of attributes of the creative that is generated by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        creativeType: v.optional(
          v.pipe(
            v.picklist([
              'CREATIVE_TYPE_UNSPECIFIED',
              'CREATIVE_TYPE_STANDARD',
              'CREATIVE_TYPE_EXPANDABLE',
              'CREATIVE_TYPE_VIDEO',
              'CREATIVE_TYPE_NATIVE',
              'CREATIVE_TYPE_TEMPLATED_APP_INSTALL',
              'CREATIVE_TYPE_NATIVE_SITE_SQUARE',
              'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_INTERSTITIAL',
              'CREATIVE_TYPE_LIGHTBOX',
              'CREATIVE_TYPE_NATIVE_APP_INSTALL',
              'CREATIVE_TYPE_NATIVE_APP_INSTALL_SQUARE',
              'CREATIVE_TYPE_AUDIO',
              'CREATIVE_TYPE_PUBLISHER_HOSTED',
              'CREATIVE_TYPE_NATIVE_VIDEO',
              'CREATIVE_TYPE_TEMPLATED_APP_INSTALL_VIDEO',
            ]),
            v.description('Required. Immutable. The type of the creative.'),
          ),
        ),
        dimensions: v.optional(DimensionsSchema),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the creative. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        dynamic: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Indicates whether the creative is dynamic.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        entityStatus: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_STATUS_UNSPECIFIED',
              'ENTITY_STATUS_ACTIVE',
              'ENTITY_STATUS_ARCHIVED',
              'ENTITY_STATUS_DRAFT',
              'ENTITY_STATUS_PAUSED',
              'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
            ]),
            v.description(
              'Required. Controls whether or not the creative can serve. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED` * `ENTITY_STATUS_PAUSED`',
            ),
          ),
        ),
        exitEvents: v.optional(
          v.pipe(
            v.array(ExitEventSchema),
            v.description(
              'Required. Exit events for this creative. An exit (also known as a click tag) is any area in your creative that someone can click or tap to open an advertiser\'s landing page. Every creative must include at least one exit. You can add an exit to your creative in any of the following ways: * Use Google Web Designer\'s tap area. * Define a JavaScript variable called "clickTag". * Use the Enabler (Enabler.exit()) to track exits in rich media formats.',
            ),
          ),
        ),
        expandOnHover: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates the creative will automatically expand on hover. Optional and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
            ),
          ),
        ),
        expandingDirection: v.optional(
          v.pipe(
            v.picklist([
              'EXPANDING_DIRECTION_UNSPECIFIED',
              'EXPANDING_DIRECTION_NONE',
              'EXPANDING_DIRECTION_UP',
              'EXPANDING_DIRECTION_DOWN',
              'EXPANDING_DIRECTION_LEFT',
              'EXPANDING_DIRECTION_RIGHT',
              'EXPANDING_DIRECTION_UP_AND_LEFT',
              'EXPANDING_DIRECTION_UP_AND_RIGHT',
              'EXPANDING_DIRECTION_DOWN_AND_LEFT',
              'EXPANDING_DIRECTION_DOWN_AND_RIGHT',
              'EXPANDING_DIRECTION_UP_OR_DOWN',
              'EXPANDING_DIRECTION_LEFT_OR_RIGHT',
              'EXPANDING_DIRECTION_ANY_DIAGONAL',
            ]),
            v.description(
              'Optional. Specifies the expanding direction of the creative. Required and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
            ),
          ),
        ),
        hostingSource: v.optional(
          v.pipe(
            v.picklist([
              'HOSTING_SOURCE_UNSPECIFIED',
              'HOSTING_SOURCE_CM',
              'HOSTING_SOURCE_THIRD_PARTY',
              'HOSTING_SOURCE_HOSTED',
              'HOSTING_SOURCE_RICH_MEDIA',
            ]),
            v.description('Required. Indicates where the creative is hosted.'),
          ),
        ),
        html5Video: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates the third-party VAST tag creative requires HTML5 Video support. Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        iasCampaignMonitoring: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether Integral Ad Science (IAS) campaign monitoring is enabled. To enable this for the creative, make sure the Advertiser.creative_config.ias_client_id has been set to your IAS client ID.',
            ),
          ),
        ),
        integrationCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID information used to link this creative to an external system. Must be UTF-8 encoded with a length of no more than 10,000 characters.',
            ),
          ),
        ),
        jsTrackerUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'JavaScript measurement URL from supported third-party verification providers (ComScore, DoubleVerify, IAS, Moat). HTML script tags are not supported. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`',
            ),
          ),
        ),
        lineItemIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. The IDs of the line items this creative is associated with. To associate a creative to a line item, use LineItem.creative_ids instead.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mediaDuration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Media duration of the creative. Applicable when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_PUBLISHER_HOSTED`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mp3Audio: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates the third-party audio creative supports MP3. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the creative.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User notes for this creative. Must be UTF-8 encoded with a length of no more than 20,000 characters.',
            ),
          ),
        ),
        obaIcon: v.optional(ObaIconSchema),
        oggAudio: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        progressOffset: v.optional(AudioVideoOffsetSchema),
        requireHtml5: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates that the creative relies on HTML5 to render properly. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
            ),
          ),
        ),
        requireMraid: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates that the creative requires MRAID (Mobile Rich Media Ad Interface Definitions system). Set this if the creative relies on mobile gestures for interactivity, such as swiping or tapping. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
            ),
          ),
        ),
        requirePingForAttribution: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates that the creative will wait for a return ping for attribution. Only valid when using a Campaign Manager 360 tracking ad with a third-party ad server parameter and the ${DC_DBM_TOKEN} macro. Optional and only valid for third-party tag creatives or third-party VAST tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
        reviewStatus: v.optional(ReviewStatusInfoSchema),
        skipOffset: v.optional(AudioVideoOffsetSchema),
        skippable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user can choose to skip a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
        thirdPartyTag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The original third-party tag used for the creative. Required and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
            ),
          ),
        ),
        thirdPartyUrls: v.optional(
          v.pipe(
            v.array(ThirdPartyUrlSchema),
            v.description(
              'Tracking URLs from third parties to track interactions with a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
            ),
          ),
        ),
        timerEvents: v.optional(
          v.pipe(
            v.array(TimerEventSchema),
            v.description(
              'Timer custom events for a rich media creative. Timers track the time during which a user views and interacts with a specified part of a rich media creative. A creative can have multiple timer events, each timed independently. Leave it empty or unset for creatives containing image assets only.',
            ),
          ),
        ),
        trackerUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Tracking URLs for analytics providers or third-party ad technology vendors. The URLs must start with https (except on inventory that doesn't require SSL compliance). If using macros in your URL, use only macros supported by Display & Video 360. Standard URLs only, no IMG or SCRIPT tags. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`",
            ),
          ),
        ),
        transcodes: v.optional(
          v.pipe(
            v.array(TranscodeSchema),
            v.description(
              "Output only. Audio/Video transcodes. Display & Video 360 transcodes the main asset into a number of alternative versions that use different file formats or have different properties (resolution, audio bit rate, and video bit rate), each designed for specific video players or bandwidths. These transcodes give a publisher's system more options to choose from for each impression on your video and ensures that the appropriate file serves based on the viewer’s connection and screen size. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_AUDIO`",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        universalAdId: v.optional(UniversalAdIdSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the creative was last updated, either by the user or system (e.g. creative review). Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        vastTagUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The URL of the VAST tag for a third-party VAST tag creative. Required and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
        vpaid: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates the third-party VAST tag creative requires VPAID (Digital Video Player-Ad Interface). Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CreativeSchema),
  getV2AdvertisersAdvertiserIdInsertionOrders: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/insertionOrders',
      tags: ['advertisers'],
      description:
        'Lists insertion orders in an advertiser. The order is defined by the order_by parameter. If a filter by entity_status is not specified, insertion orders with `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListInsertionOrdersResponseSchema),
  postV2AdvertisersAdvertiserIdInsertionOrders: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/insertionOrders',
      tags: ['advertisers'],
      description:
        'Creates a new insertion order. Returns the newly created insertion order if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        bidStrategy: v.optional(BiddingStrategySchema),
        billableOutcome: v.optional(
          v.pipe(
            v.picklist([
              'BILLABLE_OUTCOME_UNSPECIFIED',
              'BILLABLE_OUTCOME_PAY_PER_IMPRESSION',
              'BILLABLE_OUTCOME_PAY_PER_CLICK',
              'BILLABLE_OUTCOME_PAY_PER_VIEWABLE_IMPRESSION',
            ]),
            v.description('Immutable. The billable outcome of the insertion order.'),
          ),
        ),
        budget: v.optional(InsertionOrderBudgetSchema),
        campaignId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The unique ID of the campaign that the insertion order belongs to.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the insertion order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        entityStatus: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_STATUS_UNSPECIFIED',
              'ENTITY_STATUS_ACTIVE',
              'ENTITY_STATUS_ARCHIVED',
              'ENTITY_STATUS_DRAFT',
              'ENTITY_STATUS_PAUSED',
              'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
            ]),
            v.description(
              'Required. Controls whether or not the insertion order can spend its budget and bid on inventory. * For CreateInsertionOrder method, only `ENTITY_STATUS_DRAFT` is allowed. To activate an insertion order, use UpdateInsertionOrder method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * An insertion order cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * An insertion order cannot be set to `ENTITY_STATUS_ACTIVE` if its parent campaign is not active.',
            ),
          ),
        ),
        frequencyCap: v.optional(FrequencyCapSchema),
        insertionOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the insertion order. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        insertionOrderType: v.optional(
          v.pipe(
            v.picklist(['INSERTION_ORDER_TYPE_UNSPECIFIED', 'RTB', 'OVER_THE_TOP']),
            v.description(
              'The type of insertion order. If this field is unspecified in creation, the value defaults to `RTB`.',
            ),
          ),
        ),
        integrationDetails: v.optional(IntegrationDetailsSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the insertion order.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        pacing: v.optional(PacingSchema),
        partnerCosts: v.optional(
          v.pipe(
            v.array(PartnerCostSchema),
            v.description(
              'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
            ),
          ),
        ),
        performanceGoal: v.optional(PerformanceGoalSchema),
        reservationType: v.optional(
          v.pipe(
            v.picklist([
              'RESERVATION_TYPE_UNSPECIFIED',
              'RESERVATION_TYPE_NOT_GUARANTEED',
              'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
              'RESERVATION_TYPE_TAG_GUARANTEED',
              'RESERVATION_TYPE_PETRA_VIRAL',
              'RESERVATION_TYPE_INSTANT_RESERVE',
            ]),
            v.description('Output only. The reservation type of the insertion order.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the insertion order was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(InsertionOrderSchema),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}',
      tags: ['advertisers'],
      description:
        'Gets an insertion order. Returns error code `NOT_FOUND` if the insertion order does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        insertionOrderId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(InsertionOrderSchema),
  deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId: oc
    .route({
      method: 'DELETE',
      path: '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}',
      tags: ['advertisers'],
      description:
        'Deletes an insertion order. Returns error code `NOT_FOUND` if the insertion order does not exist. The insertion order should be archived first, i.e. set entity_status to `ENTITY_STATUS_ARCHIVED`, to be able to delete it.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        insertionOrderId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  patchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId: oc
    .route({
      method: 'PATCH',
      path: '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}',
      tags: ['advertisers'],
      description:
        'Updates an existing insertion order. Returns the updated insertion order if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        insertionOrderId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        bidStrategy: v.optional(BiddingStrategySchema),
        billableOutcome: v.optional(
          v.pipe(
            v.picklist([
              'BILLABLE_OUTCOME_UNSPECIFIED',
              'BILLABLE_OUTCOME_PAY_PER_IMPRESSION',
              'BILLABLE_OUTCOME_PAY_PER_CLICK',
              'BILLABLE_OUTCOME_PAY_PER_VIEWABLE_IMPRESSION',
            ]),
            v.description('Immutable. The billable outcome of the insertion order.'),
          ),
        ),
        budget: v.optional(InsertionOrderBudgetSchema),
        campaignId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The unique ID of the campaign that the insertion order belongs to.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the insertion order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        entityStatus: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_STATUS_UNSPECIFIED',
              'ENTITY_STATUS_ACTIVE',
              'ENTITY_STATUS_ARCHIVED',
              'ENTITY_STATUS_DRAFT',
              'ENTITY_STATUS_PAUSED',
              'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
            ]),
            v.description(
              'Required. Controls whether or not the insertion order can spend its budget and bid on inventory. * For CreateInsertionOrder method, only `ENTITY_STATUS_DRAFT` is allowed. To activate an insertion order, use UpdateInsertionOrder method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * An insertion order cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * An insertion order cannot be set to `ENTITY_STATUS_ACTIVE` if its parent campaign is not active.',
            ),
          ),
        ),
        frequencyCap: v.optional(FrequencyCapSchema),
        insertionOrderType: v.optional(
          v.pipe(
            v.picklist(['INSERTION_ORDER_TYPE_UNSPECIFIED', 'RTB', 'OVER_THE_TOP']),
            v.description(
              'The type of insertion order. If this field is unspecified in creation, the value defaults to `RTB`.',
            ),
          ),
        ),
        integrationDetails: v.optional(IntegrationDetailsSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the insertion order.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        pacing: v.optional(PacingSchema),
        partnerCosts: v.optional(
          v.pipe(
            v.array(PartnerCostSchema),
            v.description(
              'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
            ),
          ),
        ),
        performanceGoal: v.optional(PerformanceGoalSchema),
        reservationType: v.optional(
          v.pipe(
            v.picklist([
              'RESERVATION_TYPE_UNSPECIFIED',
              'RESERVATION_TYPE_NOT_GUARANTEED',
              'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
              'RESERVATION_TYPE_TAG_GUARANTEED',
              'RESERVATION_TYPE_PETRA_VIRAL',
              'RESERVATION_TYPE_INSTANT_RESERVE',
            ]),
            v.description('Output only. The reservation type of the insertion order.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the insertion order was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(InsertionOrderSchema),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    oc
      .route({
        method: 'GET',
        path: '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}/targetingTypes/{targetingType}/assignedTargetingOptions',
        tags: ['advertisers'],
        description: 'Lists the targeting options assigned to an insertion order.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          insertionOrderId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          filter: v.optional(v.string()),
          orderBy: v.optional(v.string()),
          pageSize: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
          pageToken: v.optional(v.string()),
        }),
      )
      .output(ListInsertionOrderAssignedTargetingOptionsResponseSchema),
  postV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    oc
      .route({
        method: 'POST',
        path: '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}/targetingTypes/{targetingType}/assignedTargetingOptions',
        tags: ['advertisers'],
        description:
          'Assigns a targeting option to an insertion order. Returns the assigned targeting option if successful. Supported targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIEWABILITY`',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          insertionOrderId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          ageRangeDetails: v.optional(AgeRangeAssignedTargetingOptionDetailsSchema),
          appCategoryDetails: v.optional(AppCategoryAssignedTargetingOptionDetailsSchema),
          appDetails: v.optional(AppAssignedTargetingOptionDetailsSchema),
          assignedTargetingOptionId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          assignedTargetingOptionIdAlias: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          audienceGroupDetails: v.optional(AudienceGroupAssignedTargetingOptionDetailsSchema),
          audioContentTypeDetails: v.optional(AudioContentTypeAssignedTargetingOptionDetailsSchema),
          authorizedSellerStatusDetails: v.optional(
            AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
          ),
          browserDetails: v.optional(BrowserAssignedTargetingOptionDetailsSchema),
          businessChainDetails: v.optional(BusinessChainAssignedTargetingOptionDetailsSchema),
          carrierAndIspDetails: v.optional(CarrierAndIspAssignedTargetingOptionDetailsSchema),
          categoryDetails: v.optional(CategoryAssignedTargetingOptionDetailsSchema),
          channelDetails: v.optional(ChannelAssignedTargetingOptionDetailsSchema),
          contentDurationDetails: v.optional(ContentDurationAssignedTargetingOptionDetailsSchema),
          contentGenreDetails: v.optional(ContentGenreAssignedTargetingOptionDetailsSchema),
          contentInstreamPositionDetails: v.optional(
            ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
          ),
          contentOutstreamPositionDetails: v.optional(
            ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
          ),
          contentStreamTypeDetails: v.optional(
            ContentStreamTypeAssignedTargetingOptionDetailsSchema,
          ),
          dayAndTimeDetails: v.optional(DayAndTimeAssignedTargetingOptionDetailsSchema),
          deviceMakeModelDetails: v.optional(DeviceMakeModelAssignedTargetingOptionDetailsSchema),
          deviceTypeDetails: v.optional(DeviceTypeAssignedTargetingOptionDetailsSchema),
          digitalContentLabelExclusionDetails: v.optional(
            DigitalContentLabelAssignedTargetingOptionDetailsSchema,
          ),
          environmentDetails: v.optional(EnvironmentAssignedTargetingOptionDetailsSchema),
          exchangeDetails: v.optional(ExchangeAssignedTargetingOptionDetailsSchema),
          genderDetails: v.optional(GenderAssignedTargetingOptionDetailsSchema),
          geoRegionDetails: v.optional(GeoRegionAssignedTargetingOptionDetailsSchema),
          householdIncomeDetails: v.optional(HouseholdIncomeAssignedTargetingOptionDetailsSchema),
          inheritance: v.optional(
            v.pipe(
              v.picklist([
                'INHERITANCE_UNSPECIFIED',
                'NOT_INHERITED',
                'INHERITED_FROM_PARTNER',
                'INHERITED_FROM_ADVERTISER',
              ]),
              v.description(
                'Output only. The inheritance status of the assigned targeting option.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          inventorySourceDetails: v.optional(InventorySourceAssignedTargetingOptionDetailsSchema),
          inventorySourceGroupDetails: v.optional(
            InventorySourceGroupAssignedTargetingOptionDetailsSchema,
          ),
          keywordDetails: v.optional(KeywordAssignedTargetingOptionDetailsSchema),
          languageDetails: v.optional(LanguageAssignedTargetingOptionDetailsSchema),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description('Output only. The resource name for this assigned targeting option.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          nativeContentPositionDetails: v.optional(
            NativeContentPositionAssignedTargetingOptionDetailsSchema,
          ),
          negativeKeywordListDetails: v.optional(
            NegativeKeywordListAssignedTargetingOptionDetailsSchema,
          ),
          omidDetails: v.optional(OmidAssignedTargetingOptionDetailsSchema),
          onScreenPositionDetails: v.optional(OnScreenPositionAssignedTargetingOptionDetailsSchema),
          operatingSystemDetails: v.optional(OperatingSystemAssignedTargetingOptionDetailsSchema),
          parentalStatusDetails: v.optional(ParentalStatusAssignedTargetingOptionDetailsSchema),
          poiDetails: v.optional(PoiAssignedTargetingOptionDetailsSchema),
          proximityLocationListDetails: v.optional(
            ProximityLocationListAssignedTargetingOptionDetailsSchema,
          ),
          regionalLocationListDetails: v.optional(
            RegionalLocationListAssignedTargetingOptionDetailsSchema,
          ),
          sensitiveCategoryExclusionDetails: v.optional(
            SensitiveCategoryAssignedTargetingOptionDetailsSchema,
          ),
          sessionPositionDetails: v.optional(SessionPositionAssignedTargetingOptionDetailsSchema),
          subExchangeDetails: v.optional(SubExchangeAssignedTargetingOptionDetailsSchema),
          thirdPartyVerifierDetails: v.optional(
            ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
          ),
          urlDetails: v.optional(UrlAssignedTargetingOptionDetailsSchema),
          userRewardedContentDetails: v.optional(
            UserRewardedContentAssignedTargetingOptionDetailsSchema,
          ),
          videoPlayerSizeDetails: v.optional(VideoPlayerSizeAssignedTargetingOptionDetailsSchema),
          viewabilityDetails: v.optional(ViewabilityAssignedTargetingOptionDetailsSchema),
          youtubeChannelDetails: v.optional(YoutubeChannelAssignedTargetingOptionDetailsSchema),
          youtubeVideoDetails: v.optional(YoutubeVideoAssignedTargetingOptionDetailsSchema),
        }),
      )
      .output(AssignedTargetingOptionSchema),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    oc
      .route({
        method: 'GET',
        path: '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
        tags: ['advertisers'],
        description: 'Gets a single targeting option assigned to an insertion order.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          insertionOrderId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          assignedTargetingOptionId: v.string(),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
        }),
      )
      .output(AssignedTargetingOptionSchema),
  deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    oc
      .route({
        method: 'DELETE',
        path: '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
        tags: ['advertisers'],
        description:
          'Deletes an assigned targeting option from an insertion order. Supported targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIEWABILITY`',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          insertionOrderId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          assignedTargetingOptionId: v.string(),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
        }),
      )
      .output(EmptySchema),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdListAssignedTargetingOptions: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/insertionOrders/{insertionOrderId}:listAssignedTargetingOptions',
      tags: ['advertisers'],
      description: 'Lists assigned targeting options of an insertion order across targeting types.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        insertionOrderId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(BulkListInsertionOrderAssignedTargetingOptionsResponseSchema),
  getV2AdvertisersAdvertiserIdInvoices: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/invoices',
      tags: ['advertisers'],
      description:
        'Lists invoices posted for an advertiser in a given month. Invoices generated by billing profiles with a "Partner" invoice level are not retrievable through this method.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        issueMonth: v.optional(v.string()),
        loiSapinInvoiceType: v.optional(
          v.picklist([
            'LOI_SAPIN_INVOICE_TYPE_UNSPECIFIED',
            'LOI_SAPIN_INVOICE_TYPE_MEDIA',
            'LOI_SAPIN_INVOICE_TYPE_PLATFORM',
          ]),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListInvoicesResponseSchema),
  getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrency: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/invoices:lookupInvoiceCurrency',
      tags: ['advertisers'],
      description: 'Retrieves the invoice currency used by an advertiser in a given month.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        invoiceMonth: v.optional(v.string()),
      }),
    )
    .output(LookupInvoiceCurrencyResponseSchema),
  getV2AdvertisersAdvertiserIdLineItems: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/lineItems',
      tags: ['advertisers'],
      description:
        'Lists line items in an advertiser. The order is defined by the order_by parameter. If a filter by entity_status is not specified, line items with `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLineItemsResponseSchema),
  postV2AdvertisersAdvertiserIdLineItems: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/lineItems',
      tags: ['advertisers'],
      description: 'Creates a new line item. Returns the newly created line item if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        bidStrategy: v.optional(BiddingStrategySchema),
        budget: v.optional(LineItemBudgetSchema),
        campaignId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the campaign that the line item belongs to.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        conversionCounting: v.optional(ConversionCountingConfigSchema),
        creativeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The IDs of the creatives associated with the line item.'),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        entityStatus: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_STATUS_UNSPECIFIED',
              'ENTITY_STATUS_ACTIVE',
              'ENTITY_STATUS_ARCHIVED',
              'ENTITY_STATUS_DRAFT',
              'ENTITY_STATUS_PAUSED',
              'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
            ]),
            v.description(
              "Required. Controls whether or not the line item can spend its budget and bid on inventory. * For CreateLineItem method, only `ENTITY_STATUS_DRAFT` is allowed. To activate a line item, use UpdateLineItem method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * A line item cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * If the line item's parent insertion order is not active, the line item can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
            ),
          ),
        ),
        excludeNewExchanges: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to exclude new exchanges from automatically being targeted by the line item. This field is false by default.',
            ),
          ),
        ),
        flight: v.optional(LineItemFlightSchema),
        frequencyCap: v.optional(FrequencyCapSchema),
        insertionOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
            ),
          ),
        ),
        integrationDetails: v.optional(IntegrationDetailsSchema),
        lineItemId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The unique ID of the line item. Assigned by the system.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        lineItemType: v.optional(
          v.pipe(
            v.picklist([
              'LINE_ITEM_TYPE_UNSPECIFIED',
              'LINE_ITEM_TYPE_DISPLAY_DEFAULT',
              'LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL',
              'LINE_ITEM_TYPE_VIDEO_DEFAULT',
              'LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL',
              'LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INVENTORY',
              'LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INVENTORY',
              'LINE_ITEM_TYPE_AUDIO_DEFAULT',
              'LINE_ITEM_TYPE_VIDEO_OVER_THE_TOP',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_ACTION',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_VIDEO_SEQUENCE',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_AUDIO',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE_OVER_THE_TOP',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH_OVER_THE_TOP',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE_OVER_THE_TOP',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_TARGET_FREQUENCY',
            ]),
            v.description('Required. Immutable. The type of the line item.'),
          ),
        ),
        mobileApp: v.optional(MobileAppSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the line item.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        pacing: v.optional(PacingSchema),
        partnerCosts: v.optional(
          v.pipe(
            v.array(PartnerCostSchema),
            v.description(
              'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
            ),
          ),
        ),
        partnerRevenueModel: v.optional(PartnerRevenueModelSchema),
        reservationType: v.optional(
          v.pipe(
            v.picklist([
              'RESERVATION_TYPE_UNSPECIFIED',
              'RESERVATION_TYPE_NOT_GUARANTEED',
              'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
              'RESERVATION_TYPE_TAG_GUARANTEED',
              'RESERVATION_TYPE_PETRA_VIRAL',
              'RESERVATION_TYPE_INSTANT_RESERVE',
            ]),
            v.description('Output only. The reservation type of the line item.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetingExpansion: v.optional(TargetingExpansionConfigSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the line item was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        warningMessages: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'LINE_ITEM_WARNING_MESSAGE_UNSPECIFIED',
                'INVALID_FLIGHT_DATES',
                'EXPIRED',
                'PENDING_FLIGHT',
                'ALL_PARTNER_ENABLED_EXCHANGES_NEGATIVELY_TARGETED',
                'INVALID_INVENTORY_SOURCE',
                'APP_INVENTORY_INVALID_SITE_TARGETING',
                'APP_INVENTORY_INVALID_AUDIENCE_LISTS',
                'NO_VALID_CREATIVE',
                'PARENT_INSERTION_ORDER_PAUSED',
                'PARENT_INSERTION_ORDER_EXPIRED',
                'DEPRECATED_FIRST_PARTY_AUDIENCE_EXCLUSION',
              ]),
            ),
            v.description(
              'Output only. The warning messages generated by the line item. These warnings do not block saving the line item, but some may block the line item from running.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        youtubeAndPartnersSettings: v.optional(YoutubeAndPartnersSettingsSchema),
      }),
    )
    .output(LineItemSchema),
  getV2AdvertisersAdvertiserIdLineItemsLineItemId: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}',
      tags: ['advertisers'],
      description: 'Gets a line item.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        lineItemId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(LineItemSchema),
  deleteV2AdvertisersAdvertiserIdLineItemsLineItemId: oc
    .route({
      method: 'DELETE',
      path: '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}',
      tags: ['advertisers'],
      description:
        'Deletes a line item. Returns error code `NOT_FOUND` if the line item does not exist. The line item should be archived first, i.e. set entity_status to `ENTITY_STATUS_ARCHIVED`, to be able to delete it.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        lineItemId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  patchV2AdvertisersAdvertiserIdLineItemsLineItemId: oc
    .route({
      method: 'PATCH',
      path: '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}',
      tags: ['advertisers'],
      description:
        'Updates an existing line item. Returns the updated line item if successful. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkEditAssignedTargetingOptions * BulkUpdateLineItems * CreateLineItemAssignedTargetingOption * DeleteLineItemAssignedTargetingOption',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        lineItemId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        bidStrategy: v.optional(BiddingStrategySchema),
        budget: v.optional(LineItemBudgetSchema),
        campaignId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the campaign that the line item belongs to.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        conversionCounting: v.optional(ConversionCountingConfigSchema),
        creativeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The IDs of the creatives associated with the line item.'),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        entityStatus: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_STATUS_UNSPECIFIED',
              'ENTITY_STATUS_ACTIVE',
              'ENTITY_STATUS_ARCHIVED',
              'ENTITY_STATUS_DRAFT',
              'ENTITY_STATUS_PAUSED',
              'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
            ]),
            v.description(
              "Required. Controls whether or not the line item can spend its budget and bid on inventory. * For CreateLineItem method, only `ENTITY_STATUS_DRAFT` is allowed. To activate a line item, use UpdateLineItem method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * A line item cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * If the line item's parent insertion order is not active, the line item can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
            ),
          ),
        ),
        excludeNewExchanges: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to exclude new exchanges from automatically being targeted by the line item. This field is false by default.',
            ),
          ),
        ),
        flight: v.optional(LineItemFlightSchema),
        frequencyCap: v.optional(FrequencyCapSchema),
        insertionOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
            ),
          ),
        ),
        integrationDetails: v.optional(IntegrationDetailsSchema),
        lineItemType: v.optional(
          v.pipe(
            v.picklist([
              'LINE_ITEM_TYPE_UNSPECIFIED',
              'LINE_ITEM_TYPE_DISPLAY_DEFAULT',
              'LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL',
              'LINE_ITEM_TYPE_VIDEO_DEFAULT',
              'LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL',
              'LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INVENTORY',
              'LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INVENTORY',
              'LINE_ITEM_TYPE_AUDIO_DEFAULT',
              'LINE_ITEM_TYPE_VIDEO_OVER_THE_TOP',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_ACTION',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_VIDEO_SEQUENCE',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_AUDIO',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE_OVER_THE_TOP',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH_OVER_THE_TOP',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE_OVER_THE_TOP',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_TARGET_FREQUENCY',
            ]),
            v.description('Required. Immutable. The type of the line item.'),
          ),
        ),
        mobileApp: v.optional(MobileAppSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the line item.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        pacing: v.optional(PacingSchema),
        partnerCosts: v.optional(
          v.pipe(
            v.array(PartnerCostSchema),
            v.description(
              'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
            ),
          ),
        ),
        partnerRevenueModel: v.optional(PartnerRevenueModelSchema),
        reservationType: v.optional(
          v.pipe(
            v.picklist([
              'RESERVATION_TYPE_UNSPECIFIED',
              'RESERVATION_TYPE_NOT_GUARANTEED',
              'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
              'RESERVATION_TYPE_TAG_GUARANTEED',
              'RESERVATION_TYPE_PETRA_VIRAL',
              'RESERVATION_TYPE_INSTANT_RESERVE',
            ]),
            v.description('Output only. The reservation type of the line item.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetingExpansion: v.optional(TargetingExpansionConfigSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the line item was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        warningMessages: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'LINE_ITEM_WARNING_MESSAGE_UNSPECIFIED',
                'INVALID_FLIGHT_DATES',
                'EXPIRED',
                'PENDING_FLIGHT',
                'ALL_PARTNER_ENABLED_EXCHANGES_NEGATIVELY_TARGETED',
                'INVALID_INVENTORY_SOURCE',
                'APP_INVENTORY_INVALID_SITE_TARGETING',
                'APP_INVENTORY_INVALID_AUDIENCE_LISTS',
                'NO_VALID_CREATIVE',
                'PARENT_INSERTION_ORDER_PAUSED',
                'PARENT_INSERTION_ORDER_EXPIRED',
                'DEPRECATED_FIRST_PARTY_AUDIENCE_EXCLUSION',
              ]),
            ),
            v.description(
              'Output only. The warning messages generated by the line item. These warnings do not block saving the line item, but some may block the line item from running.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        youtubeAndPartnersSettings: v.optional(YoutubeAndPartnersSettingsSchema),
      }),
    )
    .output(LineItemSchema),
  getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    oc
      .route({
        method: 'GET',
        path: '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}/targetingTypes/{targetingType}/assignedTargetingOptions',
        tags: ['advertisers'],
        description: 'Lists the targeting options assigned to a line item.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          lineItemId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          filter: v.optional(v.string()),
          orderBy: v.optional(v.string()),
          pageSize: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
          pageToken: v.optional(v.string()),
        }),
      )
      .output(ListLineItemAssignedTargetingOptionsResponseSchema),
  postV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    oc
      .route({
        method: 'POST',
        path: '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}/targetingTypes/{targetingType}/assignedTargetingOptions',
        tags: ['advertisers'],
        description:
          'Assigns a targeting option to a line item. Returns the assigned targeting option if successful. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkEditAssignedTargetingOptions * BulkUpdate * UpdateLineItem * DeleteLineItemAssignedTargetingOption',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          lineItemId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          ageRangeDetails: v.optional(AgeRangeAssignedTargetingOptionDetailsSchema),
          appCategoryDetails: v.optional(AppCategoryAssignedTargetingOptionDetailsSchema),
          appDetails: v.optional(AppAssignedTargetingOptionDetailsSchema),
          assignedTargetingOptionId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          assignedTargetingOptionIdAlias: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          audienceGroupDetails: v.optional(AudienceGroupAssignedTargetingOptionDetailsSchema),
          audioContentTypeDetails: v.optional(AudioContentTypeAssignedTargetingOptionDetailsSchema),
          authorizedSellerStatusDetails: v.optional(
            AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
          ),
          browserDetails: v.optional(BrowserAssignedTargetingOptionDetailsSchema),
          businessChainDetails: v.optional(BusinessChainAssignedTargetingOptionDetailsSchema),
          carrierAndIspDetails: v.optional(CarrierAndIspAssignedTargetingOptionDetailsSchema),
          categoryDetails: v.optional(CategoryAssignedTargetingOptionDetailsSchema),
          channelDetails: v.optional(ChannelAssignedTargetingOptionDetailsSchema),
          contentDurationDetails: v.optional(ContentDurationAssignedTargetingOptionDetailsSchema),
          contentGenreDetails: v.optional(ContentGenreAssignedTargetingOptionDetailsSchema),
          contentInstreamPositionDetails: v.optional(
            ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
          ),
          contentOutstreamPositionDetails: v.optional(
            ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
          ),
          contentStreamTypeDetails: v.optional(
            ContentStreamTypeAssignedTargetingOptionDetailsSchema,
          ),
          dayAndTimeDetails: v.optional(DayAndTimeAssignedTargetingOptionDetailsSchema),
          deviceMakeModelDetails: v.optional(DeviceMakeModelAssignedTargetingOptionDetailsSchema),
          deviceTypeDetails: v.optional(DeviceTypeAssignedTargetingOptionDetailsSchema),
          digitalContentLabelExclusionDetails: v.optional(
            DigitalContentLabelAssignedTargetingOptionDetailsSchema,
          ),
          environmentDetails: v.optional(EnvironmentAssignedTargetingOptionDetailsSchema),
          exchangeDetails: v.optional(ExchangeAssignedTargetingOptionDetailsSchema),
          genderDetails: v.optional(GenderAssignedTargetingOptionDetailsSchema),
          geoRegionDetails: v.optional(GeoRegionAssignedTargetingOptionDetailsSchema),
          householdIncomeDetails: v.optional(HouseholdIncomeAssignedTargetingOptionDetailsSchema),
          inheritance: v.optional(
            v.pipe(
              v.picklist([
                'INHERITANCE_UNSPECIFIED',
                'NOT_INHERITED',
                'INHERITED_FROM_PARTNER',
                'INHERITED_FROM_ADVERTISER',
              ]),
              v.description(
                'Output only. The inheritance status of the assigned targeting option.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          inventorySourceDetails: v.optional(InventorySourceAssignedTargetingOptionDetailsSchema),
          inventorySourceGroupDetails: v.optional(
            InventorySourceGroupAssignedTargetingOptionDetailsSchema,
          ),
          keywordDetails: v.optional(KeywordAssignedTargetingOptionDetailsSchema),
          languageDetails: v.optional(LanguageAssignedTargetingOptionDetailsSchema),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description('Output only. The resource name for this assigned targeting option.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          nativeContentPositionDetails: v.optional(
            NativeContentPositionAssignedTargetingOptionDetailsSchema,
          ),
          negativeKeywordListDetails: v.optional(
            NegativeKeywordListAssignedTargetingOptionDetailsSchema,
          ),
          omidDetails: v.optional(OmidAssignedTargetingOptionDetailsSchema),
          onScreenPositionDetails: v.optional(OnScreenPositionAssignedTargetingOptionDetailsSchema),
          operatingSystemDetails: v.optional(OperatingSystemAssignedTargetingOptionDetailsSchema),
          parentalStatusDetails: v.optional(ParentalStatusAssignedTargetingOptionDetailsSchema),
          poiDetails: v.optional(PoiAssignedTargetingOptionDetailsSchema),
          proximityLocationListDetails: v.optional(
            ProximityLocationListAssignedTargetingOptionDetailsSchema,
          ),
          regionalLocationListDetails: v.optional(
            RegionalLocationListAssignedTargetingOptionDetailsSchema,
          ),
          sensitiveCategoryExclusionDetails: v.optional(
            SensitiveCategoryAssignedTargetingOptionDetailsSchema,
          ),
          sessionPositionDetails: v.optional(SessionPositionAssignedTargetingOptionDetailsSchema),
          subExchangeDetails: v.optional(SubExchangeAssignedTargetingOptionDetailsSchema),
          thirdPartyVerifierDetails: v.optional(
            ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
          ),
          urlDetails: v.optional(UrlAssignedTargetingOptionDetailsSchema),
          userRewardedContentDetails: v.optional(
            UserRewardedContentAssignedTargetingOptionDetailsSchema,
          ),
          videoPlayerSizeDetails: v.optional(VideoPlayerSizeAssignedTargetingOptionDetailsSchema),
          viewabilityDetails: v.optional(ViewabilityAssignedTargetingOptionDetailsSchema),
          youtubeChannelDetails: v.optional(YoutubeChannelAssignedTargetingOptionDetailsSchema),
          youtubeVideoDetails: v.optional(YoutubeVideoAssignedTargetingOptionDetailsSchema),
        }),
      )
      .output(AssignedTargetingOptionSchema),
  getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    oc
      .route({
        method: 'GET',
        path: '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
        tags: ['advertisers'],
        description: 'Gets a single targeting option assigned to a line item.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          lineItemId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          assignedTargetingOptionId: v.string(),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
        }),
      )
      .output(AssignedTargetingOptionSchema),
  deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    oc
      .route({
        method: 'DELETE',
        path: '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
        tags: ['advertisers'],
        description:
          'Deletes an assigned targeting option from a line item. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkEditAssignedTargetingOptions * BulkUpdate * UpdateLineItem * CreateLineItemAssignedTargetingOption',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          lineItemId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          assignedTargetingOptionId: v.string(),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
        }),
      )
      .output(EmptySchema),
  postV2AdvertisersAdvertiserIdLineItemsLineItemIdDuplicate: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/lineItems/{lineItemId}:duplicate',
      tags: ['advertisers'],
      description: 'Duplicates a line item. Returns the ID of the created line item if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        lineItemId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        targetDisplayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The display name of the new line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
      }),
    )
    .output(DuplicateLineItemResponseSchema),
  postV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptions: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/lineItems:bulkEditAssignedTargetingOptions',
      tags: ['advertisers'],
      description:
        'Bulk edits targeting options under multiple line items. The operation will delete the assigned targeting options provided in BulkEditAssignedTargetingOptionsRequest.delete_requests and then create the assigned targeting options provided in BulkEditAssignedTargetingOptionsRequest.create_requests. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkUpdate * UpdateLineItem * CreateLineItemAssignedTargetingOption * DeleteLineItemAssignedTargetingOption',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createRequests: v.optional(
          v.pipe(
            v.array(CreateAssignedTargetingOptionsRequestSchema),
            v.description(
              'The assigned targeting options to create in batch, specified as a list of CreateAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
            ),
          ),
        ),
        deleteRequests: v.optional(
          v.pipe(
            v.array(DeleteAssignedTargetingOptionsRequestSchema),
            v.description(
              'The assigned targeting options to delete in batch, specified as a list of DeleteAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
            ),
          ),
        ),
        lineItemIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Required. The ID of the line items whose targeting is being updated.'),
          ),
        ),
      }),
    )
    .output(BulkEditAssignedTargetingOptionsResponseSchema),
  getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptions: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/lineItems:bulkListAssignedTargetingOptions',
      tags: ['advertisers'],
      description:
        'Lists assigned targeting options for multiple line items across targeting types.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        lineItemIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(BulkListAssignedTargetingOptionsResponseSchema),
  postV2AdvertisersAdvertiserIdLineItemsBulkUpdate: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/lineItems:bulkUpdate',
      tags: ['advertisers'],
      description:
        'Updates multiple line items. Requests to this endpoint cannot be made concurrently with the following requests updating the same line item: * BulkEditAssignedTargetingOptions * UpdateLineItem * CreateLineItemAssignedTargetingOption * DeleteLineItemAssignedTargetingOption',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        lineItemIds: v.optional(
          v.pipe(v.array(v.string()), v.description('Required. IDs of line items to update.')),
        ),
        targetLineItem: v.optional(LineItemSchema),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A field mask identifying which fields to update. Only the following fields are currently supported: * entityStatus',
            ),
          ),
        ),
      }),
    )
    .output(BulkUpdateLineItemsResponseSchema),
  postV2AdvertisersAdvertiserIdLineItemsGenerateDefault: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/lineItems:generateDefault',
      tags: ['advertisers'],
      description:
        "Creates a new line item with settings (including targeting) inherited from the insertion order and an `ENTITY_STATUS_DRAFT` entity_status. Returns the newly created line item if successful. There are default values based on the three fields: * The insertion order's insertion_order_type * The insertion order's automation_type * The given line_item_type",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        insertionOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The unique ID of the insertion order that the line item belongs to.',
            ),
          ),
        ),
        lineItemType: v.optional(
          v.pipe(
            v.picklist([
              'LINE_ITEM_TYPE_UNSPECIFIED',
              'LINE_ITEM_TYPE_DISPLAY_DEFAULT',
              'LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL',
              'LINE_ITEM_TYPE_VIDEO_DEFAULT',
              'LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL',
              'LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INVENTORY',
              'LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INVENTORY',
              'LINE_ITEM_TYPE_AUDIO_DEFAULT',
              'LINE_ITEM_TYPE_VIDEO_OVER_THE_TOP',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_ACTION',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_VIDEO_SEQUENCE',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_AUDIO',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_NON_SKIPPABLE_OVER_THE_TOP',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_REACH_OVER_THE_TOP',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_SIMPLE_OVER_THE_TOP',
              'LINE_ITEM_TYPE_YOUTUBE_AND_PARTNERS_TARGET_FREQUENCY',
            ]),
            v.description('Required. The type of the line item.'),
          ),
        ),
        mobileApp: v.optional(MobileAppSchema),
      }),
    )
    .output(LineItemSchema),
  getV2AdvertisersAdvertiserIdLocationLists: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/locationLists',
      tags: ['advertisers'],
      description: 'Lists location lists based on a given advertiser id.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLocationListsResponseSchema),
  postV2AdvertisersAdvertiserIdLocationLists: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/locationLists',
      tags: ['advertisers'],
      description:
        'Creates a new location list. Returns the newly created location list if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the location list. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        locationListId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the location list. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        locationType: v.optional(
          v.pipe(
            v.picklist([
              'TARGETING_LOCATION_TYPE_UNSPECIFIED',
              'TARGETING_LOCATION_TYPE_PROXIMITY',
              'TARGETING_LOCATION_TYPE_REGIONAL',
            ]),
            v.description(
              'Required. Immutable. The type of location. All locations in the list will share this type.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the location list.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(LocationListSchema),
  patchV2AdvertisersAdvertiserIdLocationListsLocationListId: oc
    .route({
      method: 'PATCH',
      path: '/v2/advertisers/{advertiserId}/locationLists/{locationListId}',
      tags: ['advertisers'],
      description: 'Updates a location list. Returns the updated location list if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        locationListId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the location list. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        locationType: v.optional(
          v.pipe(
            v.picklist([
              'TARGETING_LOCATION_TYPE_UNSPECIFIED',
              'TARGETING_LOCATION_TYPE_PROXIMITY',
              'TARGETING_LOCATION_TYPE_REGIONAL',
            ]),
            v.description(
              'Required. Immutable. The type of location. All locations in the list will share this type.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the location list.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(LocationListSchema),
  getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocations: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/locationLists/{locationListId}/assignedLocations',
      tags: ['advertisers'],
      description: 'Lists locations assigned to a location list.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        locationListId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListAssignedLocationsResponseSchema),
  postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocations: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/locationLists/{locationListId}/assignedLocations',
      tags: ['advertisers'],
      description: 'Creates an assignment between a location and a location list.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        locationListId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        assignedLocationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the assigned location. The ID is only unique within a location list. It may be reused in other contexts.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the assigned location.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetingOptionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The ID of the targeting option assigned to the location list. Must be of type TARGETING_TYPE_GEO_REGION.',
            ),
          ),
        ),
      }),
    )
    .output(AssignedLocationSchema),
  deleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationId: oc
    .route({
      method: 'DELETE',
      path: '/v2/advertisers/{advertiserId}/locationLists/{locationListId}/assignedLocations/{assignedLocationId}',
      tags: ['advertisers'],
      description: 'Deletes the assignment between a location and a location list.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        locationListId: v.string(),
        assignedLocationId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEdit: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/locationLists/{locationListId}/assignedLocations:bulkEdit',
      tags: ['advertisers'],
      description:
        'Bulk edits multiple assignments between locations and a single location list. The operation will delete the assigned locations provided in BulkEditAssignedLocationsRequest.deleted_assigned_locations and then create the assigned locations provided in BulkEditAssignedLocationsRequest.created_assigned_locations.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        locationListId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createdAssignedLocations: v.optional(
          v.pipe(
            v.array(AssignedLocationSchema),
            v.description(
              'The assigned locations to create in bulk, specified as a list of AssignedLocations.',
            ),
          ),
        ),
        deletedAssignedLocations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The IDs of the assigned locations to delete in bulk, specified as a list of assigned_location_ids.',
            ),
          ),
        ),
      }),
    )
    .output(BulkEditAssignedLocationsResponseSchema),
  getV2AdvertisersAdvertiserIdManualTriggers: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/manualTriggers',
      tags: ['advertisers'],
      description:
        'Lists manual triggers that are accessible to the current user for a given advertiser ID. The order is defined by the order_by parameter. A single advertiser_id is required.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListManualTriggersResponseSchema),
  postV2AdvertisersAdvertiserIdManualTriggers: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/manualTriggers',
      tags: ['advertisers'],
      description:
        'Creates a new manual trigger. Returns the newly created manual trigger if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        activationDurationMinutes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The maximum duration of each activation in minutes. Must be between 1 and 360 inclusive. After this duration, the trigger will be automatically deactivated.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the manual trigger. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        latestActivationTime: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. The timestamp of the trigger's latest activation."),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the manual trigger.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE']),
            v.description(
              'Output only. The state of the manual trigger. Will be set to the `INACTIVE` state upon creation.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        triggerId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The unique ID of the manual trigger.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ManualTriggerSchema),
  getV2AdvertisersAdvertiserIdManualTriggersTriggerId: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/manualTriggers/{triggerId}',
      tags: ['advertisers'],
      description: 'Gets a manual trigger.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        triggerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ManualTriggerSchema),
  patchV2AdvertisersAdvertiserIdManualTriggersTriggerId: oc
    .route({
      method: 'PATCH',
      path: '/v2/advertisers/{advertiserId}/manualTriggers/{triggerId}',
      tags: ['advertisers'],
      description: 'Updates a manual trigger. Returns the updated manual trigger if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        triggerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        activationDurationMinutes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The maximum duration of each activation in minutes. Must be between 1 and 360 inclusive. After this duration, the trigger will be automatically deactivated.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the manual trigger. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        latestActivationTime: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. The timestamp of the trigger's latest activation."),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the manual trigger.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE']),
            v.description(
              'Output only. The state of the manual trigger. Will be set to the `INACTIVE` state upon creation.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ManualTriggerSchema),
  postV2AdvertisersAdvertiserIdManualTriggersTriggerIdActivate: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/manualTriggers/{triggerId}:activate',
      tags: ['advertisers'],
      description:
        'Activates a manual trigger. Each activation of the manual trigger must be at least 5 minutes apart, otherwise an error will be returned.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        triggerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ManualTriggerSchema),
  postV2AdvertisersAdvertiserIdManualTriggersTriggerIdDeactivate: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/manualTriggers/{triggerId}:deactivate',
      tags: ['advertisers'],
      description: 'Deactivates a manual trigger.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        triggerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ManualTriggerSchema),
  getV2AdvertisersAdvertiserIdNegativeKeywordLists: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/negativeKeywordLists',
      tags: ['advertisers'],
      description: 'Lists negative keyword lists based on a given advertiser id.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListNegativeKeywordListsResponseSchema),
  postV2AdvertisersAdvertiserIdNegativeKeywordLists: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/negativeKeywordLists',
      tags: ['advertisers'],
      description:
        'Creates a new negative keyword list. Returns the newly created negative keyword list if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the negative keyword list. Must be UTF-8 encoded with a maximum size of 255 bytes.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the negative keyword list.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        negativeKeywordListId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the negative keyword list. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetedLineItemCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of line items that are directly targeting this negative keyword list.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(NegativeKeywordListSchema),
  patchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListId: oc
    .route({
      method: 'PATCH',
      path: '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}',
      tags: ['advertisers'],
      description:
        'Updates a negative keyword list. Returns the updated negative keyword list if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        negativeKeywordListId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the negative keyword list. Must be UTF-8 encoded with a maximum size of 255 bytes.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the negative keyword list.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetedLineItemCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of line items that are directly targeting this negative keyword list.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(NegativeKeywordListSchema),
  getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywords: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}/negativeKeywords',
      tags: ['advertisers'],
      description: 'Lists negative keywords in a negative keyword list.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        negativeKeywordListId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListNegativeKeywordsResponseSchema),
  deleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValue:
    oc
      .route({
        method: 'DELETE',
        path: '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}/negativeKeywords/{keywordValue}',
        tags: ['advertisers'],
        description: 'Deletes a negative keyword from a negative keyword list.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          negativeKeywordListId: v.string(),
          keywordValue: v.string(),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
        }),
      )
      .output(EmptySchema),
  postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEdit: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}/negativeKeywords:bulkEdit',
      tags: ['advertisers'],
      description:
        'Bulk edits negative keywords in a single negative keyword list. The operation will delete the negative keywords provided in BulkEditNegativeKeywordsRequest.deleted_negative_keywords and then create the negative keywords provided in BulkEditNegativeKeywordsRequest.created_negative_keywords. This operation is guaranteed to be atomic and will never result in a partial success or partial failure.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        negativeKeywordListId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createdNegativeKeywords: v.optional(
          v.pipe(
            v.array(NegativeKeywordSchema),
            v.description(
              'The negative keywords to create in batch, specified as a list of NegativeKeywords.',
            ),
          ),
        ),
        deletedNegativeKeywords: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The negative keywords to delete in batch, specified as a list of keyword_values.',
            ),
          ),
        ),
      }),
    )
    .output(BulkEditNegativeKeywordsResponseSchema),
  postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplace: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/negativeKeywordLists/{negativeKeywordListId}/negativeKeywords:replace',
      tags: ['advertisers'],
      description:
        'Replaces all negative keywords in a single negative keyword list. The operation will replace the keywords in a negative keyword list with keywords provided in ReplaceNegativeKeywordsRequest.new_negative_keywords.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        negativeKeywordListId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        newNegativeKeywords: v.optional(
          v.pipe(
            v.array(NegativeKeywordSchema),
            v.description(
              'The negative keywords that will replace the existing keywords in the negative keyword list, specified as a list of NegativeKeywords.',
            ),
          ),
        ),
      }),
    )
    .output(ReplaceNegativeKeywordsResponseSchema),
  getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptions: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/targetingTypes/{targetingType}/assignedTargetingOptions',
      tags: ['advertisers'],
      description: 'Lists the targeting options assigned to an advertiser.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        targetingType: v.picklist([
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ]),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListAdvertiserAssignedTargetingOptionsResponseSchema),
  postV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptions: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}/targetingTypes/{targetingType}/assignedTargetingOptions',
      tags: ['advertisers'],
      description:
        'Assigns a targeting option to an advertiser. Returns the assigned targeting option if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        targetingType: v.picklist([
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ]),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        ageRangeDetails: v.optional(AgeRangeAssignedTargetingOptionDetailsSchema),
        appCategoryDetails: v.optional(AppCategoryAssignedTargetingOptionDetailsSchema),
        appDetails: v.optional(AppAssignedTargetingOptionDetailsSchema),
        assignedTargetingOptionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        assignedTargetingOptionIdAlias: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        audienceGroupDetails: v.optional(AudienceGroupAssignedTargetingOptionDetailsSchema),
        audioContentTypeDetails: v.optional(AudioContentTypeAssignedTargetingOptionDetailsSchema),
        authorizedSellerStatusDetails: v.optional(
          AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
        ),
        browserDetails: v.optional(BrowserAssignedTargetingOptionDetailsSchema),
        businessChainDetails: v.optional(BusinessChainAssignedTargetingOptionDetailsSchema),
        carrierAndIspDetails: v.optional(CarrierAndIspAssignedTargetingOptionDetailsSchema),
        categoryDetails: v.optional(CategoryAssignedTargetingOptionDetailsSchema),
        channelDetails: v.optional(ChannelAssignedTargetingOptionDetailsSchema),
        contentDurationDetails: v.optional(ContentDurationAssignedTargetingOptionDetailsSchema),
        contentGenreDetails: v.optional(ContentGenreAssignedTargetingOptionDetailsSchema),
        contentInstreamPositionDetails: v.optional(
          ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
        ),
        contentOutstreamPositionDetails: v.optional(
          ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
        ),
        contentStreamTypeDetails: v.optional(ContentStreamTypeAssignedTargetingOptionDetailsSchema),
        dayAndTimeDetails: v.optional(DayAndTimeAssignedTargetingOptionDetailsSchema),
        deviceMakeModelDetails: v.optional(DeviceMakeModelAssignedTargetingOptionDetailsSchema),
        deviceTypeDetails: v.optional(DeviceTypeAssignedTargetingOptionDetailsSchema),
        digitalContentLabelExclusionDetails: v.optional(
          DigitalContentLabelAssignedTargetingOptionDetailsSchema,
        ),
        environmentDetails: v.optional(EnvironmentAssignedTargetingOptionDetailsSchema),
        exchangeDetails: v.optional(ExchangeAssignedTargetingOptionDetailsSchema),
        genderDetails: v.optional(GenderAssignedTargetingOptionDetailsSchema),
        geoRegionDetails: v.optional(GeoRegionAssignedTargetingOptionDetailsSchema),
        householdIncomeDetails: v.optional(HouseholdIncomeAssignedTargetingOptionDetailsSchema),
        inheritance: v.optional(
          v.pipe(
            v.picklist([
              'INHERITANCE_UNSPECIFIED',
              'NOT_INHERITED',
              'INHERITED_FROM_PARTNER',
              'INHERITED_FROM_ADVERTISER',
            ]),
            v.description('Output only. The inheritance status of the assigned targeting option.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        inventorySourceDetails: v.optional(InventorySourceAssignedTargetingOptionDetailsSchema),
        inventorySourceGroupDetails: v.optional(
          InventorySourceGroupAssignedTargetingOptionDetailsSchema,
        ),
        keywordDetails: v.optional(KeywordAssignedTargetingOptionDetailsSchema),
        languageDetails: v.optional(LanguageAssignedTargetingOptionDetailsSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name for this assigned targeting option.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        nativeContentPositionDetails: v.optional(
          NativeContentPositionAssignedTargetingOptionDetailsSchema,
        ),
        negativeKeywordListDetails: v.optional(
          NegativeKeywordListAssignedTargetingOptionDetailsSchema,
        ),
        omidDetails: v.optional(OmidAssignedTargetingOptionDetailsSchema),
        onScreenPositionDetails: v.optional(OnScreenPositionAssignedTargetingOptionDetailsSchema),
        operatingSystemDetails: v.optional(OperatingSystemAssignedTargetingOptionDetailsSchema),
        parentalStatusDetails: v.optional(ParentalStatusAssignedTargetingOptionDetailsSchema),
        poiDetails: v.optional(PoiAssignedTargetingOptionDetailsSchema),
        proximityLocationListDetails: v.optional(
          ProximityLocationListAssignedTargetingOptionDetailsSchema,
        ),
        regionalLocationListDetails: v.optional(
          RegionalLocationListAssignedTargetingOptionDetailsSchema,
        ),
        sensitiveCategoryExclusionDetails: v.optional(
          SensitiveCategoryAssignedTargetingOptionDetailsSchema,
        ),
        sessionPositionDetails: v.optional(SessionPositionAssignedTargetingOptionDetailsSchema),
        subExchangeDetails: v.optional(SubExchangeAssignedTargetingOptionDetailsSchema),
        thirdPartyVerifierDetails: v.optional(
          ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
        ),
        urlDetails: v.optional(UrlAssignedTargetingOptionDetailsSchema),
        userRewardedContentDetails: v.optional(
          UserRewardedContentAssignedTargetingOptionDetailsSchema,
        ),
        videoPlayerSizeDetails: v.optional(VideoPlayerSizeAssignedTargetingOptionDetailsSchema),
        viewabilityDetails: v.optional(ViewabilityAssignedTargetingOptionDetailsSchema),
        youtubeChannelDetails: v.optional(YoutubeChannelAssignedTargetingOptionDetailsSchema),
        youtubeVideoDetails: v.optional(YoutubeVideoAssignedTargetingOptionDetailsSchema),
      }),
    )
    .output(AssignedTargetingOptionSchema),
  getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    oc
      .route({
        method: 'GET',
        path: '/v2/advertisers/{advertiserId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
        tags: ['advertisers'],
        description: 'Gets a single targeting option assigned to an advertiser.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          assignedTargetingOptionId: v.string(),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
        }),
      )
      .output(AssignedTargetingOptionSchema),
  deleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    oc
      .route({
        method: 'DELETE',
        path: '/v2/advertisers/{advertiserId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
        tags: ['advertisers'],
        description: 'Deletes an assigned targeting option from an advertiser.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          assignedTargetingOptionId: v.string(),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
        }),
      )
      .output(EmptySchema),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupAds: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/youtubeAdGroupAds',
      tags: ['advertisers'],
      description: 'Lists YouTube ad group ads.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListYoutubeAdGroupAdsResponseSchema),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdId: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/youtubeAdGroupAds/{youtubeAdGroupAdId}',
      tags: ['advertisers'],
      description: 'Gets a YouTube ad group ad.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        youtubeAdGroupAdId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(YoutubeAdGroupAdSchema),
  getV2AdvertisersAdvertiserIdYoutubeAdGroups: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/youtubeAdGroups',
      tags: ['advertisers'],
      description: 'Lists YouTube ad groups.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListYoutubeAdGroupsResponseSchema),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupId: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/youtubeAdGroups/{youtubeAdGroupId}',
      tags: ['advertisers'],
      description: 'Gets a YouTube ad group.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        youtubeAdGroupId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(YoutubeAdGroupSchema),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    oc
      .route({
        method: 'GET',
        path: '/v2/advertisers/{advertiserId}/youtubeAdGroups/{youtubeAdGroupId}/targetingTypes/{targetingType}/assignedTargetingOptions',
        tags: ['advertisers'],
        description:
          'Lists the targeting options assigned to a YouTube ad group. Inherited assigned targeting options are not included.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          youtubeAdGroupId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          filter: v.optional(v.string()),
          orderBy: v.optional(v.string()),
          pageSize: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
          pageToken: v.optional(v.string()),
        }),
      )
      .output(ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    oc
      .route({
        method: 'GET',
        path: '/v2/advertisers/{advertiserId}/youtubeAdGroups/{youtubeAdGroupId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
        tags: ['advertisers'],
        description:
          'Gets a single targeting option assigned to a YouTube ad group. Inherited assigned targeting options are not included.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          advertiserId: v.string(),
          youtubeAdGroupId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          assignedTargetingOptionId: v.string(),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
        }),
      )
      .output(AssignedTargetingOptionSchema),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptions: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}/youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions',
      tags: ['advertisers'],
      description:
        'Lists assigned targeting options for multiple YouTube ad groups across targeting types. Inherieted assigned targeting options are not included.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        youtubeAdGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(BulkListAdGroupAssignedTargetingOptionsResponseSchema),
  getV2AdvertisersAdvertiserIdAudit: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}:audit',
      tags: ['advertisers'],
      description:
        'Audits an advertiser. Returns the counts of used entities per resource type under the advertiser provided. Used entities count towards their respective resource limit. See https://support.google.com/displayvideo/answer/6071450.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        readMask: v.optional(v.string()),
      }),
    )
    .output(AuditAdvertiserResponseSchema),
  postV2AdvertisersAdvertiserIdEditAssignedTargetingOptions: oc
    .route({
      method: 'POST',
      path: '/v2/advertisers/{advertiserId}:editAssignedTargetingOptions',
      tags: ['advertisers'],
      description:
        'Edits targeting options under a single advertiser. The operation will delete the assigned targeting options provided in BulkEditAdvertiserAssignedTargetingOptionsRequest.delete_requests and then create the assigned targeting options provided in BulkEditAdvertiserAssignedTargetingOptionsRequest.create_requests .',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createRequests: v.optional(
          v.pipe(
            v.array(CreateAssignedTargetingOptionsRequestSchema),
            v.description(
              'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
            ),
          ),
        ),
        deleteRequests: v.optional(
          v.pipe(
            v.array(DeleteAssignedTargetingOptionsRequestSchema),
            v.description(
              'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
            ),
          ),
        ),
      }),
    )
    .output(BulkEditAdvertiserAssignedTargetingOptionsResponseSchema),
  getV2AdvertisersAdvertiserIdListAssignedTargetingOptions: oc
    .route({
      method: 'GET',
      path: '/v2/advertisers/{advertiserId}:listAssignedTargetingOptions',
      tags: ['advertisers'],
      description: 'Lists assigned targeting options of an advertiser across targeting types.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        advertiserId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(BulkListAdvertiserAssignedTargetingOptionsResponseSchema),
  getV2CombinedAudiences: oc
    .route({
      method: 'GET',
      path: '/v2/combinedAudiences',
      tags: ['combinedAudiences'],
      description: 'Lists combined audiences. The order is defined by the order_by parameter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListCombinedAudiencesResponseSchema),
  getV2CombinedAudiencesCombinedAudienceId: oc
    .route({
      method: 'GET',
      path: '/v2/combinedAudiences/{combinedAudienceId}',
      tags: ['combinedAudiences'],
      description: 'Gets a combined audience.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        combinedAudienceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(CombinedAudienceSchema),
  getV2CustomBiddingAlgorithms: oc
    .route({
      method: 'GET',
      path: '/v2/customBiddingAlgorithms',
      tags: ['customBiddingAlgorithms'],
      description:
        'Lists custom bidding algorithms that are accessible to the current user and can be used in bidding stratgies. The order is defined by the order_by parameter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListCustomBiddingAlgorithmsResponseSchema),
  postV2CustomBiddingAlgorithms: oc
    .route({
      method: 'POST',
      path: '/v2/customBiddingAlgorithms',
      tags: ['customBiddingAlgorithms'],
      description:
        'Creates a new custom bidding algorithm. Returns the newly created custom bidding algorithm if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The unique ID of the advertiser that owns the custom bidding algorithm.',
            ),
          ),
        ),
        customBiddingAlgorithmId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the custom bidding algorithm. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        customBiddingAlgorithmType: v.optional(
          v.pipe(
            v.picklist([
              'CUSTOM_BIDDING_ALGORITHM_TYPE_UNSPECIFIED',
              'SCRIPT_BASED',
              'ADS_DATA_HUB_BASED',
              'GOAL_BUILDER_BASED',
            ]),
            v.description('Required. Immutable. The type of custom bidding algorithm.'),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the custom bidding algorithm. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        entityStatus: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_STATUS_UNSPECIFIED',
              'ENTITY_STATUS_ACTIVE',
              'ENTITY_STATUS_ARCHIVED',
              'ENTITY_STATUS_DRAFT',
              'ENTITY_STATUS_PAUSED',
              'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
            ]),
            v.description(
              'Controls whether or not the custom bidding algorithm can be used as a bidding strategy. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED`',
            ),
          ),
        ),
        modelDetails: v.optional(
          v.pipe(
            v.array(CustomBiddingModelDetailsSchema),
            v.description(
              'Output only. The details of custom bidding models for each advertiser who has access. This field may only include the details of the queried advertiser if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the custom bidding algorithm.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        partnerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The unique ID of the partner that owns the custom bidding algorithm.',
            ),
          ),
        ),
        sharedAdvertiserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The IDs of the advertisers who have access to this algorithm. If advertiser_id is set, this field will only consist of that value. This field will not be set if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
            ),
          ),
        ),
      }),
    )
    .output(CustomBiddingAlgorithmSchema),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId: oc
    .route({
      method: 'GET',
      path: '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}',
      tags: ['customBiddingAlgorithms'],
      description: 'Gets a custom bidding algorithm.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customBiddingAlgorithmId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(CustomBiddingAlgorithmSchema),
  patchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId: oc
    .route({
      method: 'PATCH',
      path: '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}',
      tags: ['customBiddingAlgorithms'],
      description:
        'Updates an existing custom bidding algorithm. Returns the updated custom bidding algorithm if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customBiddingAlgorithmId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        advertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The unique ID of the advertiser that owns the custom bidding algorithm.',
            ),
          ),
        ),
        customBiddingAlgorithmType: v.optional(
          v.pipe(
            v.picklist([
              'CUSTOM_BIDDING_ALGORITHM_TYPE_UNSPECIFIED',
              'SCRIPT_BASED',
              'ADS_DATA_HUB_BASED',
              'GOAL_BUILDER_BASED',
            ]),
            v.description('Required. Immutable. The type of custom bidding algorithm.'),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the custom bidding algorithm. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        entityStatus: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_STATUS_UNSPECIFIED',
              'ENTITY_STATUS_ACTIVE',
              'ENTITY_STATUS_ARCHIVED',
              'ENTITY_STATUS_DRAFT',
              'ENTITY_STATUS_PAUSED',
              'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
            ]),
            v.description(
              'Controls whether or not the custom bidding algorithm can be used as a bidding strategy. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED`',
            ),
          ),
        ),
        modelDetails: v.optional(
          v.pipe(
            v.array(CustomBiddingModelDetailsSchema),
            v.description(
              'Output only. The details of custom bidding models for each advertiser who has access. This field may only include the details of the queried advertiser if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the custom bidding algorithm.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        partnerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The unique ID of the partner that owns the custom bidding algorithm.',
            ),
          ),
        ),
        sharedAdvertiserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The IDs of the advertisers who have access to this algorithm. If advertiser_id is set, this field will only consist of that value. This field will not be set if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
            ),
          ),
        ),
      }),
    )
    .output(CustomBiddingAlgorithmSchema),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts: oc
    .route({
      method: 'GET',
      path: '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}/scripts',
      tags: ['customBiddingAlgorithms'],
      description:
        'Lists custom bidding scripts that belong to the given algorithm. The order is defined by the order_by parameter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customBiddingAlgorithmId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListCustomBiddingScriptsResponseSchema),
  postV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts: oc
    .route({
      method: 'POST',
      path: '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}/scripts',
      tags: ['customBiddingAlgorithms'],
      description:
        'Creates a new custom bidding script. Returns the newly created script if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customBiddingAlgorithmId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the script is currently being used for scoring by the parent algorithm.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the script was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customBiddingScriptId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The unique ID of the custom bidding script.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        errors: v.optional(
          v.pipe(
            v.array(ScriptErrorSchema),
            v.description(
              'Output only. Error details of a rejected custom bidding script. This field will only be populated when Script.state is REJECTED.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the custom bidding script.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        script: v.optional(CustomBiddingScriptRefSchema),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACCEPTED', 'REJECTED', 'PENDING']),
            v.description('Output only. The state of the custom bidding script.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CustomBiddingScriptSchema),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptId: oc
    .route({
      method: 'GET',
      path: '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}/scripts/{customBiddingScriptId}',
      tags: ['customBiddingAlgorithms'],
      description: 'Gets a custom bidding script.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customBiddingAlgorithmId: v.string(),
        customBiddingScriptId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(CustomBiddingScriptSchema),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdUploadScript: oc
    .route({
      method: 'GET',
      path: '/v2/customBiddingAlgorithms/{customBiddingAlgorithmId}:uploadScript',
      tags: ['customBiddingAlgorithms'],
      description:
        'Creates a custom bidding script reference object for a script file. The resulting reference object provides a resource path to which the script file should be uploaded. This reference object should be included in when creating a new custom bidding script object.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customBiddingAlgorithmId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(CustomBiddingScriptRefSchema),
  getV2CustomLists: oc
    .route({
      method: 'GET',
      path: '/v2/customLists',
      tags: ['customLists'],
      description: 'Lists custom lists. The order is defined by the order_by parameter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCustomListsResponseSchema),
  getV2CustomListsCustomListId: oc
    .route({
      method: 'GET',
      path: '/v2/customLists/{customListId}',
      tags: ['customLists'],
      description: 'Gets a custom list.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customListId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
      }),
    )
    .output(CustomListSchema),
  getV2FirstAndThirdPartyAudiences: oc
    .route({
      method: 'GET',
      path: '/v2/firstAndThirdPartyAudiences',
      tags: ['firstAndThirdPartyAudiences'],
      description:
        'Lists first and third party audiences. The order is defined by the order_by parameter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListFirstAndThirdPartyAudiencesResponseSchema),
  postV2FirstAndThirdPartyAudiences: oc
    .route({
      method: 'POST',
      path: '/v2/firstAndThirdPartyAudiences',
      tags: ['firstAndThirdPartyAudiences'],
      description:
        'Creates a FirstAndThirdPartyAudience. Only supported for the following audience_type: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        activeDisplayAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated audience size for the Display network in the past month. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        appId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The app_id matches with the type of the mobile_device_ids being uploaded. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
            ),
          ),
        ),
        audienceSource: v.optional(
          v.pipe(
            v.picklist([
              'AUDIENCE_SOURCE_UNSPECIFIED',
              'DISPLAY_VIDEO_360',
              'CAMPAIGN_MANAGER',
              'AD_MANAGER',
              'SEARCH_ADS_360',
              'YOUTUBE',
              'ADS_DATA_HUB',
            ]),
            v.description('Output only. The source of the audience.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        audienceType: v.optional(
          v.pipe(
            v.picklist([
              'AUDIENCE_TYPE_UNSPECIFIED',
              'CUSTOMER_MATCH_CONTACT_INFO',
              'CUSTOMER_MATCH_DEVICE_ID',
              'CUSTOMER_MATCH_USER_ID',
              'ACTIVITY_BASED',
              'FREQUENCY_CAP',
              'TAG_BASED',
              'YOUTUBE_USERS',
              'LICENSED',
            ]),
            v.description('The type of the audience.'),
          ),
        ),
        contactInfoList: v.optional(ContactInfoListSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user-provided description of the audience. Only applicable to first party audiences.',
            ),
          ),
        ),
        displayAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated audience size for the Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayDesktopAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated desktop audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayMobileAppAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated mobile app audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayMobileWebAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated mobile web audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The display name of the first and third party audience.'),
          ),
        ),
        firstAndThirdPartyAudienceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the first and third party audience. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        firstAndThirdPartyAudienceType: v.optional(
          v.pipe(
            v.picklist([
              'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_UNSPECIFIED',
              'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_FIRST_PARTY',
              'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_THIRD_PARTY',
            ]),
            v.description('Whether the audience is a first or third party audience.'),
          ),
        ),
        gmailAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated audience size for Gmail network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        membershipDurationDays: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The duration in days that an entry remains in the audience after the qualifying event. If the audience has no expiration, set the value of this field to 10000. Otherwise, the set value must be greater than 0 and less than or equal to 540. Only applicable to first party audiences. This field is required if one of the following audience_type is used: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
            ),
          ),
        ),
        mobileDeviceIdList: v.optional(MobileDeviceIdListSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the first and third party audience.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        youtubeAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated audience size for YouTube network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(FirstAndThirdPartyAudienceSchema),
  getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId: oc
    .route({
      method: 'GET',
      path: '/v2/firstAndThirdPartyAudiences/{firstAndThirdPartyAudienceId}',
      tags: ['firstAndThirdPartyAudiences'],
      description: 'Gets a first and third party audience.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        firstAndThirdPartyAudienceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(FirstAndThirdPartyAudienceSchema),
  patchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId: oc
    .route({
      method: 'PATCH',
      path: '/v2/firstAndThirdPartyAudiences/{firstAndThirdPartyAudienceId}',
      tags: ['firstAndThirdPartyAudiences'],
      description:
        'Updates an existing FirstAndThirdPartyAudience. Only supported for the following audience_type: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        firstAndThirdPartyAudienceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        activeDisplayAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated audience size for the Display network in the past month. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        appId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The app_id matches with the type of the mobile_device_ids being uploaded. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
            ),
          ),
        ),
        audienceSource: v.optional(
          v.pipe(
            v.picklist([
              'AUDIENCE_SOURCE_UNSPECIFIED',
              'DISPLAY_VIDEO_360',
              'CAMPAIGN_MANAGER',
              'AD_MANAGER',
              'SEARCH_ADS_360',
              'YOUTUBE',
              'ADS_DATA_HUB',
            ]),
            v.description('Output only. The source of the audience.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        audienceType: v.optional(
          v.pipe(
            v.picklist([
              'AUDIENCE_TYPE_UNSPECIFIED',
              'CUSTOMER_MATCH_CONTACT_INFO',
              'CUSTOMER_MATCH_DEVICE_ID',
              'CUSTOMER_MATCH_USER_ID',
              'ACTIVITY_BASED',
              'FREQUENCY_CAP',
              'TAG_BASED',
              'YOUTUBE_USERS',
              'LICENSED',
            ]),
            v.description('The type of the audience.'),
          ),
        ),
        contactInfoList: v.optional(ContactInfoListSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user-provided description of the audience. Only applicable to first party audiences.',
            ),
          ),
        ),
        displayAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated audience size for the Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayDesktopAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated desktop audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayMobileAppAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated mobile app audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayMobileWebAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated mobile web audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The display name of the first and third party audience.'),
          ),
        ),
        firstAndThirdPartyAudienceType: v.optional(
          v.pipe(
            v.picklist([
              'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_UNSPECIFIED',
              'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_FIRST_PARTY',
              'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_THIRD_PARTY',
            ]),
            v.description('Whether the audience is a first or third party audience.'),
          ),
        ),
        gmailAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated audience size for Gmail network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        membershipDurationDays: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The duration in days that an entry remains in the audience after the qualifying event. If the audience has no expiration, set the value of this field to 10000. Otherwise, the set value must be greater than 0 and less than or equal to 540. Only applicable to first party audiences. This field is required if one of the following audience_type is used: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
            ),
          ),
        ),
        mobileDeviceIdList: v.optional(MobileDeviceIdListSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the first and third party audience.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        youtubeAudienceSize: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated audience size for YouTube network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(FirstAndThirdPartyAudienceSchema),
  postV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdEditCustomerMatchMembers: oc
    .route({
      method: 'POST',
      path: '/v2/firstAndThirdPartyAudiences/{firstAndThirdPartyAudienceId}:editCustomerMatchMembers',
      tags: ['firstAndThirdPartyAudiences'],
      description:
        'Updates the member list of a Customer Match audience. Only supported for the following audience_type: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        firstAndThirdPartyAudienceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        addedContactInfoList: v.optional(ContactInfoListSchema),
        addedMobileDeviceIdList: v.optional(MobileDeviceIdListSchema),
        advertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The ID of the owner advertiser of the updated Customer Match FirstAndThirdPartyAudience.',
            ),
          ),
        ),
      }),
    )
    .output(EditCustomerMatchMembersResponseSchema),
  getV2FloodlightGroupsFloodlightGroupId: oc
    .route({
      method: 'GET',
      path: '/v2/floodlightGroups/{floodlightGroupId}',
      tags: ['floodlightGroups'],
      description: 'Gets a Floodlight group.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        floodlightGroupId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(FloodlightGroupSchema),
  getV2GoogleAudiences: oc
    .route({
      method: 'GET',
      path: '/v2/googleAudiences',
      tags: ['googleAudiences'],
      description: 'Lists Google audiences. The order is defined by the order_by parameter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListGoogleAudiencesResponseSchema),
  getV2GoogleAudiencesGoogleAudienceId: oc
    .route({
      method: 'GET',
      path: '/v2/googleAudiences/{googleAudienceId}',
      tags: ['googleAudiences'],
      description: 'Gets a Google audience.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        googleAudienceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(GoogleAudienceSchema),
  getV2GuaranteedOrders: oc
    .route({
      method: 'GET',
      path: '/v2/guaranteedOrders',
      tags: ['guaranteedOrders'],
      description:
        'Lists guaranteed orders that are accessible to the current user. The order is defined by the order_by parameter. If a filter by entity_status is not specified, guaranteed orders with entity status `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListGuaranteedOrdersResponseSchema),
  postV2GuaranteedOrders: oc
    .route({
      method: 'POST',
      path: '/v2/guaranteedOrders',
      tags: ['guaranteedOrders'],
      description:
        'Creates a new guaranteed order. Returns the newly created guaranteed order if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
        defaultAdvertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The ID of default advertiser of the guaranteed order. The default advertiser is either the read_write_advertiser_id or, if that is not set, the first advertiser listed in read_advertiser_ids. Otherwise, there is no default advertiser.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        defaultCampaignId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the default campaign that is assigned to the guaranteed order. The default campaign must belong to the default advertiser.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        exchange: v.optional(
          v.pipe(
            v.picklist([
              'EXCHANGE_UNSPECIFIED',
              'EXCHANGE_GOOGLE_AD_MANAGER',
              'EXCHANGE_APPNEXUS',
              'EXCHANGE_BRIGHTROLL',
              'EXCHANGE_ADFORM',
              'EXCHANGE_ADMETA',
              'EXCHANGE_ADMIXER',
              'EXCHANGE_ADSMOGO',
              'EXCHANGE_ADSWIZZ',
              'EXCHANGE_BIDSWITCH',
              'EXCHANGE_BRIGHTROLL_DISPLAY',
              'EXCHANGE_CADREON',
              'EXCHANGE_DAILYMOTION',
              'EXCHANGE_FIVE',
              'EXCHANGE_FLUCT',
              'EXCHANGE_FREEWHEEL',
              'EXCHANGE_GENIEE',
              'EXCHANGE_GUMGUM',
              'EXCHANGE_IMOBILE',
              'EXCHANGE_IBILLBOARD',
              'EXCHANGE_IMPROVE_DIGITAL',
              'EXCHANGE_INDEX',
              'EXCHANGE_KARGO',
              'EXCHANGE_MICROAD',
              'EXCHANGE_MOPUB',
              'EXCHANGE_NEND',
              'EXCHANGE_ONE_BY_AOL_DISPLAY',
              'EXCHANGE_ONE_BY_AOL_MOBILE',
              'EXCHANGE_ONE_BY_AOL_VIDEO',
              'EXCHANGE_OOYALA',
              'EXCHANGE_OPENX',
              'EXCHANGE_PERMODO',
              'EXCHANGE_PLATFORMONE',
              'EXCHANGE_PLATFORMID',
              'EXCHANGE_PUBMATIC',
              'EXCHANGE_PULSEPOINT',
              'EXCHANGE_REVENUEMAX',
              'EXCHANGE_RUBICON',
              'EXCHANGE_SMARTCLIP',
              'EXCHANGE_SMARTRTB',
              'EXCHANGE_SMARTSTREAMTV',
              'EXCHANGE_SOVRN',
              'EXCHANGE_SPOTXCHANGE',
              'EXCHANGE_STROER',
              'EXCHANGE_TEADSTV',
              'EXCHANGE_TELARIA',
              'EXCHANGE_TVN',
              'EXCHANGE_UNITED',
              'EXCHANGE_YIELDLAB',
              'EXCHANGE_YIELDMO',
              'EXCHANGE_UNRULYX',
              'EXCHANGE_OPEN8',
              'EXCHANGE_TRITON',
              'EXCHANGE_TRIPLELIFT',
              'EXCHANGE_TABOOLA',
              'EXCHANGE_INMOBI',
              'EXCHANGE_SMAATO',
              'EXCHANGE_AJA',
              'EXCHANGE_SUPERSHIP',
              'EXCHANGE_NEXSTAR_DIGITAL',
              'EXCHANGE_WAZE',
              'EXCHANGE_SOUNDCAST',
              'EXCHANGE_SHARETHROUGH',
              'EXCHANGE_FYBER',
              'EXCHANGE_RED_FOR_PUBLISHERS',
              'EXCHANGE_MEDIANET',
              'EXCHANGE_TAPJOY',
              'EXCHANGE_VISTAR',
              'EXCHANGE_DAX',
              'EXCHANGE_JCD',
              'EXCHANGE_PLACE_EXCHANGE',
              'EXCHANGE_APPLOVIN',
              'EXCHANGE_CONNATIX',
              'EXCHANGE_RESET_DIGITAL',
              'EXCHANGE_HIVESTACK',
            ]),
            v.description(
              'Required. Immutable. The exchange where the guaranteed order originated.',
            ),
          ),
        ),
        guaranteedOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique identifier of the guaranteed order. The guaranteed order IDs have the format `{exchange}-{legacy_guaranteed_order_id}`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        legacyGuaranteedOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The legacy ID of the guaranteed order. Assigned by the original exchange. The legacy ID is unique within one exchange, but is not guaranteed to be unique across all guaranteed orders. This ID is used in SDF and UI.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the guaranteed order.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        publisherName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The publisher name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        readAccessInherited: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether all advertisers of read_write_partner_id have read access to the guaranteed order. Only applicable if read_write_partner_id is set. If True, overrides read_advertiser_ids.',
            ),
          ),
        ),
        readAdvertiserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The IDs of advertisers with read access to the guaranteed order. This field must not include the advertiser assigned to read_write_advertiser_id if it is set. All advertisers in this field must belong to read_write_partner_id or the same partner as read_write_advertiser_id.',
            ),
          ),
        ),
        readWriteAdvertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The advertiser with read/write access to the guaranteed order. This is also the default advertiser of the guaranteed order.',
            ),
          ),
        ),
        readWritePartnerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The partner with read/write access to the guaranteed order.'),
          ),
        ),
        status: v.optional(GuaranteedOrderStatusSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GuaranteedOrderSchema),
  getV2GuaranteedOrdersGuaranteedOrderId: oc
    .route({
      method: 'GET',
      path: '/v2/guaranteedOrders/{guaranteedOrderId}',
      tags: ['guaranteedOrders'],
      description: 'Gets a guaranteed order.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        guaranteedOrderId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(GuaranteedOrderSchema),
  patchV2GuaranteedOrdersGuaranteedOrderId: oc
    .route({
      method: 'PATCH',
      path: '/v2/guaranteedOrders/{guaranteedOrderId}',
      tags: ['guaranteedOrders'],
      description:
        'Updates an existing guaranteed order. Returns the updated guaranteed order if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        guaranteedOrderId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        defaultAdvertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The ID of default advertiser of the guaranteed order. The default advertiser is either the read_write_advertiser_id or, if that is not set, the first advertiser listed in read_advertiser_ids. Otherwise, there is no default advertiser.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        defaultCampaignId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the default campaign that is assigned to the guaranteed order. The default campaign must belong to the default advertiser.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        exchange: v.optional(
          v.pipe(
            v.picklist([
              'EXCHANGE_UNSPECIFIED',
              'EXCHANGE_GOOGLE_AD_MANAGER',
              'EXCHANGE_APPNEXUS',
              'EXCHANGE_BRIGHTROLL',
              'EXCHANGE_ADFORM',
              'EXCHANGE_ADMETA',
              'EXCHANGE_ADMIXER',
              'EXCHANGE_ADSMOGO',
              'EXCHANGE_ADSWIZZ',
              'EXCHANGE_BIDSWITCH',
              'EXCHANGE_BRIGHTROLL_DISPLAY',
              'EXCHANGE_CADREON',
              'EXCHANGE_DAILYMOTION',
              'EXCHANGE_FIVE',
              'EXCHANGE_FLUCT',
              'EXCHANGE_FREEWHEEL',
              'EXCHANGE_GENIEE',
              'EXCHANGE_GUMGUM',
              'EXCHANGE_IMOBILE',
              'EXCHANGE_IBILLBOARD',
              'EXCHANGE_IMPROVE_DIGITAL',
              'EXCHANGE_INDEX',
              'EXCHANGE_KARGO',
              'EXCHANGE_MICROAD',
              'EXCHANGE_MOPUB',
              'EXCHANGE_NEND',
              'EXCHANGE_ONE_BY_AOL_DISPLAY',
              'EXCHANGE_ONE_BY_AOL_MOBILE',
              'EXCHANGE_ONE_BY_AOL_VIDEO',
              'EXCHANGE_OOYALA',
              'EXCHANGE_OPENX',
              'EXCHANGE_PERMODO',
              'EXCHANGE_PLATFORMONE',
              'EXCHANGE_PLATFORMID',
              'EXCHANGE_PUBMATIC',
              'EXCHANGE_PULSEPOINT',
              'EXCHANGE_REVENUEMAX',
              'EXCHANGE_RUBICON',
              'EXCHANGE_SMARTCLIP',
              'EXCHANGE_SMARTRTB',
              'EXCHANGE_SMARTSTREAMTV',
              'EXCHANGE_SOVRN',
              'EXCHANGE_SPOTXCHANGE',
              'EXCHANGE_STROER',
              'EXCHANGE_TEADSTV',
              'EXCHANGE_TELARIA',
              'EXCHANGE_TVN',
              'EXCHANGE_UNITED',
              'EXCHANGE_YIELDLAB',
              'EXCHANGE_YIELDMO',
              'EXCHANGE_UNRULYX',
              'EXCHANGE_OPEN8',
              'EXCHANGE_TRITON',
              'EXCHANGE_TRIPLELIFT',
              'EXCHANGE_TABOOLA',
              'EXCHANGE_INMOBI',
              'EXCHANGE_SMAATO',
              'EXCHANGE_AJA',
              'EXCHANGE_SUPERSHIP',
              'EXCHANGE_NEXSTAR_DIGITAL',
              'EXCHANGE_WAZE',
              'EXCHANGE_SOUNDCAST',
              'EXCHANGE_SHARETHROUGH',
              'EXCHANGE_FYBER',
              'EXCHANGE_RED_FOR_PUBLISHERS',
              'EXCHANGE_MEDIANET',
              'EXCHANGE_TAPJOY',
              'EXCHANGE_VISTAR',
              'EXCHANGE_DAX',
              'EXCHANGE_JCD',
              'EXCHANGE_PLACE_EXCHANGE',
              'EXCHANGE_APPLOVIN',
              'EXCHANGE_CONNATIX',
              'EXCHANGE_RESET_DIGITAL',
              'EXCHANGE_HIVESTACK',
            ]),
            v.description(
              'Required. Immutable. The exchange where the guaranteed order originated.',
            ),
          ),
        ),
        legacyGuaranteedOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The legacy ID of the guaranteed order. Assigned by the original exchange. The legacy ID is unique within one exchange, but is not guaranteed to be unique across all guaranteed orders. This ID is used in SDF and UI.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the guaranteed order.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        publisherName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The publisher name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        readAccessInherited: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether all advertisers of read_write_partner_id have read access to the guaranteed order. Only applicable if read_write_partner_id is set. If True, overrides read_advertiser_ids.',
            ),
          ),
        ),
        readAdvertiserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The IDs of advertisers with read access to the guaranteed order. This field must not include the advertiser assigned to read_write_advertiser_id if it is set. All advertisers in this field must belong to read_write_partner_id or the same partner as read_write_advertiser_id.',
            ),
          ),
        ),
        readWriteAdvertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The advertiser with read/write access to the guaranteed order. This is also the default advertiser of the guaranteed order.',
            ),
          ),
        ),
        readWritePartnerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The partner with read/write access to the guaranteed order.'),
          ),
        ),
        status: v.optional(GuaranteedOrderStatusSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GuaranteedOrderSchema),
  postV2GuaranteedOrdersGuaranteedOrderIdEditGuaranteedOrderReadAccessors: oc
    .route({
      method: 'POST',
      path: '/v2/guaranteedOrders/{guaranteedOrderId}:editGuaranteedOrderReadAccessors',
      tags: ['guaranteedOrders'],
      description: 'Edits read advertisers of a guaranteed order.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        guaranteedOrderId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        addedAdvertisers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The advertisers to add as read accessors to the guaranteed order.'),
          ),
        ),
        partnerId: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The partner context in which the change is being made.'),
          ),
        ),
        readAccessInherited: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to give all advertisers of the read/write accessor partner read access to the guaranteed order. Only applicable if read_write_partner_id is set in the guaranteed order.',
            ),
          ),
        ),
        removedAdvertisers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The advertisers to remove as read accessors to the guaranteed order.'),
          ),
        ),
      }),
    )
    .output(EditGuaranteedOrderReadAccessorsResponseSchema),
  getV2InventorySourceGroups: oc
    .route({
      method: 'GET',
      path: '/v2/inventorySourceGroups',
      tags: ['inventorySourceGroups'],
      description:
        'Lists inventory source groups that are accessible to the current user. The order is defined by the order_by parameter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListInventorySourceGroupsResponseSchema),
  postV2InventorySourceGroups: oc
    .route({
      method: 'POST',
      path: '/v2/inventorySourceGroups',
      tags: ['inventorySourceGroups'],
      description:
        'Creates a new inventory source group. Returns the newly created inventory source group if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the inventory source group. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        inventorySourceGroupId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the inventory source group. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the inventory source group.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(InventorySourceGroupSchema),
  getV2InventorySourceGroupsInventorySourceGroupId: oc
    .route({
      method: 'GET',
      path: '/v2/inventorySourceGroups/{inventorySourceGroupId}',
      tags: ['inventorySourceGroups'],
      description: 'Gets an inventory source group.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        inventorySourceGroupId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(InventorySourceGroupSchema),
  deleteV2InventorySourceGroupsInventorySourceGroupId: oc
    .route({
      method: 'DELETE',
      path: '/v2/inventorySourceGroups/{inventorySourceGroupId}',
      tags: ['inventorySourceGroups'],
      description: 'Deletes an inventory source group.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        inventorySourceGroupId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySources: oc
    .route({
      method: 'GET',
      path: '/v2/inventorySourceGroups/{inventorySourceGroupId}/assignedInventorySources',
      tags: ['inventorySourceGroups'],
      description: 'Lists inventory sources assigned to an inventory source group.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        inventorySourceGroupId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListAssignedInventorySourcesResponseSchema),
  postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySources: oc
    .route({
      method: 'POST',
      path: '/v2/inventorySourceGroups/{inventorySourceGroupId}/assignedInventorySources',
      tags: ['inventorySourceGroups'],
      description:
        'Creates an assignment between an inventory source and an inventory source group.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        inventorySourceGroupId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
        assignedInventorySourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the assigned inventory source. The ID is only unique within a given inventory source group. It may be reused in other contexts.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        inventorySourceId: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The ID of the inventory source entity being targeted.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the assigned inventory source.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(AssignedInventorySourceSchema),
  deleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceId:
    oc
      .route({
        method: 'DELETE',
        path: '/v2/inventorySourceGroups/{inventorySourceGroupId}/assignedInventorySources/{assignedInventorySourceId}',
        tags: ['inventorySourceGroups'],
        description:
          'Deletes the assignment between an inventory source and an inventory source group.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          inventorySourceGroupId: v.string(),
          assignedInventorySourceId: v.string(),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          advertiserId: v.optional(v.string()),
          partnerId: v.optional(v.string()),
        }),
      )
      .output(EmptySchema),
  postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEdit: oc
    .route({
      method: 'POST',
      path: '/v2/inventorySourceGroups/{inventorySourceGroupId}/assignedInventorySources:bulkEdit',
      tags: ['inventorySourceGroups'],
      description:
        'Bulk edits multiple assignments between inventory sources and a single inventory source group. The operation will delete the assigned inventory sources provided in BulkEditAssignedInventorySourcesRequest.deleted_assigned_inventory_sources and then create the assigned inventory sources provided in BulkEditAssignedInventorySourcesRequest.created_assigned_inventory_sources.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        inventorySourceGroupId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the advertiser that owns the parent inventory source group. The parent partner does not have access to these assigned inventory sources.',
            ),
          ),
        ),
        createdAssignedInventorySources: v.optional(
          v.pipe(
            v.array(AssignedInventorySourceSchema),
            v.description(
              'The assigned inventory sources to create in bulk, specified as a list of AssignedInventorySources.',
            ),
          ),
        ),
        deletedAssignedInventorySources: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The IDs of the assigned inventory sources to delete in bulk, specified as a list of assigned_inventory_source_ids.',
            ),
          ),
        ),
        partnerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the partner that owns the inventory source group. Only this partner has write access to these assigned inventory sources.',
            ),
          ),
        ),
      }),
    )
    .output(BulkEditAssignedInventorySourcesResponseSchema),
  getV2InventorySources: oc
    .route({
      method: 'GET',
      path: '/v2/inventorySources',
      tags: ['inventorySources'],
      description:
        'Lists inventory sources that are accessible to the current user. The order is defined by the order_by parameter. If a filter by entity_status is not specified, inventory sources with entity status `ENTITY_STATUS_ARCHIVED` will not be included in the results.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListInventorySourcesResponseSchema),
  postV2InventorySources: oc
    .route({
      method: 'POST',
      path: '/v2/inventorySources',
      tags: ['inventorySources'],
      description:
        'Creates a new inventory source. Returns the newly created inventory source if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
        commitment: v.optional(
          v.pipe(
            v.picklist([
              'INVENTORY_SOURCE_COMMITMENT_UNSPECIFIED',
              'INVENTORY_SOURCE_COMMITMENT_GUARANTEED',
              'INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED',
            ]),
            v.description(
              'Whether the inventory source has a guaranteed or non-guaranteed delivery.',
            ),
          ),
        ),
        creativeConfigs: v.optional(
          v.pipe(
            v.array(CreativeConfigSchema),
            v.description(
              'The creative requirements of the inventory source. Not applicable for auction packages.',
            ),
          ),
        ),
        dealId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID in the exchange space that uniquely identifies the inventory source. Must be unique across buyers within each exchange but not necessarily unique across exchanges.',
            ),
          ),
        ),
        deliveryMethod: v.optional(
          v.pipe(
            v.picklist([
              'INVENTORY_SOURCE_DELIVERY_METHOD_UNSPECIFIED',
              'INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC',
              'INVENTORY_SOURCE_DELIVERY_METHOD_TAG',
            ]),
            v.description(
              'The delivery method of the inventory source. * For non-guaranteed inventory sources, the only acceptable value is `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`. * For guaranteed inventory sources, acceptable values are `INVENTORY_SOURCE_DELIVERY_METHOD_TAG` and `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The display name of the inventory source. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        exchange: v.optional(
          v.pipe(
            v.picklist([
              'EXCHANGE_UNSPECIFIED',
              'EXCHANGE_GOOGLE_AD_MANAGER',
              'EXCHANGE_APPNEXUS',
              'EXCHANGE_BRIGHTROLL',
              'EXCHANGE_ADFORM',
              'EXCHANGE_ADMETA',
              'EXCHANGE_ADMIXER',
              'EXCHANGE_ADSMOGO',
              'EXCHANGE_ADSWIZZ',
              'EXCHANGE_BIDSWITCH',
              'EXCHANGE_BRIGHTROLL_DISPLAY',
              'EXCHANGE_CADREON',
              'EXCHANGE_DAILYMOTION',
              'EXCHANGE_FIVE',
              'EXCHANGE_FLUCT',
              'EXCHANGE_FREEWHEEL',
              'EXCHANGE_GENIEE',
              'EXCHANGE_GUMGUM',
              'EXCHANGE_IMOBILE',
              'EXCHANGE_IBILLBOARD',
              'EXCHANGE_IMPROVE_DIGITAL',
              'EXCHANGE_INDEX',
              'EXCHANGE_KARGO',
              'EXCHANGE_MICROAD',
              'EXCHANGE_MOPUB',
              'EXCHANGE_NEND',
              'EXCHANGE_ONE_BY_AOL_DISPLAY',
              'EXCHANGE_ONE_BY_AOL_MOBILE',
              'EXCHANGE_ONE_BY_AOL_VIDEO',
              'EXCHANGE_OOYALA',
              'EXCHANGE_OPENX',
              'EXCHANGE_PERMODO',
              'EXCHANGE_PLATFORMONE',
              'EXCHANGE_PLATFORMID',
              'EXCHANGE_PUBMATIC',
              'EXCHANGE_PULSEPOINT',
              'EXCHANGE_REVENUEMAX',
              'EXCHANGE_RUBICON',
              'EXCHANGE_SMARTCLIP',
              'EXCHANGE_SMARTRTB',
              'EXCHANGE_SMARTSTREAMTV',
              'EXCHANGE_SOVRN',
              'EXCHANGE_SPOTXCHANGE',
              'EXCHANGE_STROER',
              'EXCHANGE_TEADSTV',
              'EXCHANGE_TELARIA',
              'EXCHANGE_TVN',
              'EXCHANGE_UNITED',
              'EXCHANGE_YIELDLAB',
              'EXCHANGE_YIELDMO',
              'EXCHANGE_UNRULYX',
              'EXCHANGE_OPEN8',
              'EXCHANGE_TRITON',
              'EXCHANGE_TRIPLELIFT',
              'EXCHANGE_TABOOLA',
              'EXCHANGE_INMOBI',
              'EXCHANGE_SMAATO',
              'EXCHANGE_AJA',
              'EXCHANGE_SUPERSHIP',
              'EXCHANGE_NEXSTAR_DIGITAL',
              'EXCHANGE_WAZE',
              'EXCHANGE_SOUNDCAST',
              'EXCHANGE_SHARETHROUGH',
              'EXCHANGE_FYBER',
              'EXCHANGE_RED_FOR_PUBLISHERS',
              'EXCHANGE_MEDIANET',
              'EXCHANGE_TAPJOY',
              'EXCHANGE_VISTAR',
              'EXCHANGE_DAX',
              'EXCHANGE_JCD',
              'EXCHANGE_PLACE_EXCHANGE',
              'EXCHANGE_APPLOVIN',
              'EXCHANGE_CONNATIX',
              'EXCHANGE_RESET_DIGITAL',
              'EXCHANGE_HIVESTACK',
            ]),
            v.description('The exchange to which the inventory source belongs.'),
          ),
        ),
        guaranteedOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The ID of the guaranteed order that this inventory source belongs to. Only applicable when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`.',
            ),
          ),
        ),
        inventorySourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the inventory source. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        inventorySourceProductType: v.optional(
          v.pipe(
            v.picklist([
              'INVENTORY_SOURCE_PRODUCT_TYPE_UNSPECIFIED',
              'PREFERRED_DEAL',
              'PRIVATE_AUCTION',
              'PROGRAMMATIC_GUARANTEED',
              'TAG_GUARANTEED',
              'YOUTUBE_RESERVE',
              'INSTANT_RESERVE',
              'GUARANTEED_PACKAGE',
              'PROGRAMMATIC_TV',
              'AUCTION_PACKAGE',
            ]),
            v.description(
              'Output only. The product type of the inventory source, denoting the way through which it sells inventory.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        inventorySourceType: v.optional(
          v.pipe(
            v.picklist([
              'INVENTORY_SOURCE_TYPE_UNSPECIFIED',
              'INVENTORY_SOURCE_TYPE_PRIVATE',
              'INVENTORY_SOURCE_TYPE_AUCTION_PACKAGE',
            ]),
            v.description('Denotes the type of the inventory source.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the inventory source.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        publisherName: v.optional(
          v.pipe(v.string(), v.description('The publisher/seller name of the inventory source.')),
        ),
        rateDetails: v.optional(RateDetailsSchema),
        readAdvertiserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. The IDs of advertisers with read-only access to the inventory source.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        readPartnerIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        readWriteAccessors: v.optional(InventorySourceAccessorsSchema),
        status: v.optional(InventorySourceStatusSchema),
        subSitePropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
            ),
          ),
        ),
        timeRange: v.optional(TimeRangeSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(InventorySourceSchema),
  getV2InventorySourcesInventorySourceId: oc
    .route({
      method: 'GET',
      path: '/v2/inventorySources/{inventorySourceId}',
      tags: ['inventorySources'],
      description: 'Gets an inventory source.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        inventorySourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(InventorySourceSchema),
  patchV2InventorySourcesInventorySourceId: oc
    .route({
      method: 'PATCH',
      path: '/v2/inventorySources/{inventorySourceId}',
      tags: ['inventorySources'],
      description:
        'Updates an existing inventory source. Returns the updated inventory source if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        inventorySourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        commitment: v.optional(
          v.pipe(
            v.picklist([
              'INVENTORY_SOURCE_COMMITMENT_UNSPECIFIED',
              'INVENTORY_SOURCE_COMMITMENT_GUARANTEED',
              'INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED',
            ]),
            v.description(
              'Whether the inventory source has a guaranteed or non-guaranteed delivery.',
            ),
          ),
        ),
        creativeConfigs: v.optional(
          v.pipe(
            v.array(CreativeConfigSchema),
            v.description(
              'The creative requirements of the inventory source. Not applicable for auction packages.',
            ),
          ),
        ),
        dealId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID in the exchange space that uniquely identifies the inventory source. Must be unique across buyers within each exchange but not necessarily unique across exchanges.',
            ),
          ),
        ),
        deliveryMethod: v.optional(
          v.pipe(
            v.picklist([
              'INVENTORY_SOURCE_DELIVERY_METHOD_UNSPECIFIED',
              'INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC',
              'INVENTORY_SOURCE_DELIVERY_METHOD_TAG',
            ]),
            v.description(
              'The delivery method of the inventory source. * For non-guaranteed inventory sources, the only acceptable value is `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`. * For guaranteed inventory sources, acceptable values are `INVENTORY_SOURCE_DELIVERY_METHOD_TAG` and `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The display name of the inventory source. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        exchange: v.optional(
          v.pipe(
            v.picklist([
              'EXCHANGE_UNSPECIFIED',
              'EXCHANGE_GOOGLE_AD_MANAGER',
              'EXCHANGE_APPNEXUS',
              'EXCHANGE_BRIGHTROLL',
              'EXCHANGE_ADFORM',
              'EXCHANGE_ADMETA',
              'EXCHANGE_ADMIXER',
              'EXCHANGE_ADSMOGO',
              'EXCHANGE_ADSWIZZ',
              'EXCHANGE_BIDSWITCH',
              'EXCHANGE_BRIGHTROLL_DISPLAY',
              'EXCHANGE_CADREON',
              'EXCHANGE_DAILYMOTION',
              'EXCHANGE_FIVE',
              'EXCHANGE_FLUCT',
              'EXCHANGE_FREEWHEEL',
              'EXCHANGE_GENIEE',
              'EXCHANGE_GUMGUM',
              'EXCHANGE_IMOBILE',
              'EXCHANGE_IBILLBOARD',
              'EXCHANGE_IMPROVE_DIGITAL',
              'EXCHANGE_INDEX',
              'EXCHANGE_KARGO',
              'EXCHANGE_MICROAD',
              'EXCHANGE_MOPUB',
              'EXCHANGE_NEND',
              'EXCHANGE_ONE_BY_AOL_DISPLAY',
              'EXCHANGE_ONE_BY_AOL_MOBILE',
              'EXCHANGE_ONE_BY_AOL_VIDEO',
              'EXCHANGE_OOYALA',
              'EXCHANGE_OPENX',
              'EXCHANGE_PERMODO',
              'EXCHANGE_PLATFORMONE',
              'EXCHANGE_PLATFORMID',
              'EXCHANGE_PUBMATIC',
              'EXCHANGE_PULSEPOINT',
              'EXCHANGE_REVENUEMAX',
              'EXCHANGE_RUBICON',
              'EXCHANGE_SMARTCLIP',
              'EXCHANGE_SMARTRTB',
              'EXCHANGE_SMARTSTREAMTV',
              'EXCHANGE_SOVRN',
              'EXCHANGE_SPOTXCHANGE',
              'EXCHANGE_STROER',
              'EXCHANGE_TEADSTV',
              'EXCHANGE_TELARIA',
              'EXCHANGE_TVN',
              'EXCHANGE_UNITED',
              'EXCHANGE_YIELDLAB',
              'EXCHANGE_YIELDMO',
              'EXCHANGE_UNRULYX',
              'EXCHANGE_OPEN8',
              'EXCHANGE_TRITON',
              'EXCHANGE_TRIPLELIFT',
              'EXCHANGE_TABOOLA',
              'EXCHANGE_INMOBI',
              'EXCHANGE_SMAATO',
              'EXCHANGE_AJA',
              'EXCHANGE_SUPERSHIP',
              'EXCHANGE_NEXSTAR_DIGITAL',
              'EXCHANGE_WAZE',
              'EXCHANGE_SOUNDCAST',
              'EXCHANGE_SHARETHROUGH',
              'EXCHANGE_FYBER',
              'EXCHANGE_RED_FOR_PUBLISHERS',
              'EXCHANGE_MEDIANET',
              'EXCHANGE_TAPJOY',
              'EXCHANGE_VISTAR',
              'EXCHANGE_DAX',
              'EXCHANGE_JCD',
              'EXCHANGE_PLACE_EXCHANGE',
              'EXCHANGE_APPLOVIN',
              'EXCHANGE_CONNATIX',
              'EXCHANGE_RESET_DIGITAL',
              'EXCHANGE_HIVESTACK',
            ]),
            v.description('The exchange to which the inventory source belongs.'),
          ),
        ),
        guaranteedOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The ID of the guaranteed order that this inventory source belongs to. Only applicable when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`.',
            ),
          ),
        ),
        inventorySourceProductType: v.optional(
          v.pipe(
            v.picklist([
              'INVENTORY_SOURCE_PRODUCT_TYPE_UNSPECIFIED',
              'PREFERRED_DEAL',
              'PRIVATE_AUCTION',
              'PROGRAMMATIC_GUARANTEED',
              'TAG_GUARANTEED',
              'YOUTUBE_RESERVE',
              'INSTANT_RESERVE',
              'GUARANTEED_PACKAGE',
              'PROGRAMMATIC_TV',
              'AUCTION_PACKAGE',
            ]),
            v.description(
              'Output only. The product type of the inventory source, denoting the way through which it sells inventory.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        inventorySourceType: v.optional(
          v.pipe(
            v.picklist([
              'INVENTORY_SOURCE_TYPE_UNSPECIFIED',
              'INVENTORY_SOURCE_TYPE_PRIVATE',
              'INVENTORY_SOURCE_TYPE_AUCTION_PACKAGE',
            ]),
            v.description('Denotes the type of the inventory source.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the inventory source.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        publisherName: v.optional(
          v.pipe(v.string(), v.description('The publisher/seller name of the inventory source.')),
        ),
        rateDetails: v.optional(RateDetailsSchema),
        readAdvertiserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. The IDs of advertisers with read-only access to the inventory source.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        readPartnerIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        readWriteAccessors: v.optional(InventorySourceAccessorsSchema),
        status: v.optional(InventorySourceStatusSchema),
        subSitePropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
            ),
          ),
        ),
        timeRange: v.optional(TimeRangeSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(InventorySourceSchema),
  postV2InventorySourcesInventorySourceIdEditInventorySourceReadWriteAccessors: oc
    .route({
      method: 'POST',
      path: '/v2/inventorySources/{inventorySourceId}:editInventorySourceReadWriteAccessors',
      tags: ['inventorySources'],
      description:
        'Edits read/write accessors of an inventory source. Returns the updated read_write_accessors for the inventory source.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        inventorySourceId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertisersUpdate: v.optional(
          EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema,
        ),
        assignPartner: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set the partner context as read/write accessor of the inventory source. This will remove all other current read/write advertiser accessors.',
            ),
          ),
        ),
        partnerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The partner context by which the accessors change is being made.',
            ),
          ),
        ),
      }),
    )
    .output(InventorySourceAccessorsSchema),
  getV2Partners: oc
    .route({
      method: 'GET',
      path: '/v2/partners',
      tags: ['partners'],
      description:
        'Lists partners that are accessible to the current user. The order is defined by the order_by parameter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListPartnersResponseSchema),
  getV2PartnersPartnerId: oc
    .route({
      method: 'GET',
      path: '/v2/partners/{partnerId}',
      tags: ['partners'],
      description: 'Gets a partner.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        partnerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(PartnerSchema),
  getV2PartnersPartnerIdChannels: oc
    .route({
      method: 'GET',
      path: '/v2/partners/{partnerId}/channels',
      tags: ['partners'],
      description: 'Lists channels for a partner or advertiser.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        partnerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListChannelsResponseSchema),
  postV2PartnersPartnerIdChannels: oc
    .route({
      method: 'POST',
      path: '/v2/partners/{partnerId}/channels',
      tags: ['partners'],
      description: 'Creates a new channel. Returns the newly created channel if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        partnerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        channelId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The unique ID of the channel. Assigned by the system.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the channel.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        negativelyTargetedLineItemCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of line items that are directly targeting this channel negatively.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        positivelyTargetedLineItemCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of line items that are directly targeting this channel positively.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ChannelSchema),
  patchV2PartnersPartnerIdChannelsChannelId: oc
    .route({
      method: 'PATCH',
      path: '/v2/partners/{partnerId}/channels/{channelId}',
      tags: ['partners'],
      description: 'Updates a channel. Returns the updated channel if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        partnerId: v.string(),
        channelId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the channel.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        negativelyTargetedLineItemCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of line items that are directly targeting this channel negatively.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        positivelyTargetedLineItemCount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Number of line items that are directly targeting this channel positively.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ChannelSchema),
  getV2PartnersPartnerIdChannelsChannelIdSites: oc
    .route({
      method: 'GET',
      path: '/v2/partners/{partnerId}/channels/{channelId}/sites',
      tags: ['partners'],
      description: 'Lists sites in a channel.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        partnerId: v.string(),
        channelId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListSitesResponseSchema),
  deleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppId: oc
    .route({
      method: 'DELETE',
      path: '/v2/partners/{partnerId}/channels/{channelId}/sites/{urlOrAppId}',
      tags: ['partners'],
      description: 'Deletes a site from a channel.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        partnerId: v.string(),
        channelId: v.string(),
        urlOrAppId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postV2PartnersPartnerIdChannelsChannelIdSitesBulkEdit: oc
    .route({
      method: 'POST',
      path: '/v2/partners/{partnerId}/channels/{channelId}/sites:bulkEdit',
      tags: ['partners'],
      description:
        'Bulk edits sites under a single channel. The operation will delete the sites provided in BulkEditSitesRequest.deleted_sites and then create the sites provided in BulkEditSitesRequest.created_sites.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        partnerId: v.string(),
        channelId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the advertiser that owns the parent channel.'),
          ),
        ),
        createdSites: v.optional(
          v.pipe(
            v.array(SiteSchema),
            v.description('The sites to create in batch, specified as a list of Sites.'),
          ),
        ),
        deletedSites: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The sites to delete in batch, specified as a list of site url_or_app_ids.',
            ),
          ),
        ),
      }),
    )
    .output(BulkEditSitesResponseSchema),
  postV2PartnersPartnerIdChannelsChannelIdSitesReplace: oc
    .route({
      method: 'POST',
      path: '/v2/partners/{partnerId}/channels/{channelId}/sites:replace',
      tags: ['partners'],
      description:
        'Replaces all of the sites under a single channel. The operation will replace the sites under a channel with the sites provided in ReplaceSitesRequest.new_sites.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        partnerId: v.string(),
        channelId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the advertiser that owns the parent channel.'),
          ),
        ),
        newSites: v.optional(
          v.pipe(
            v.array(SiteSchema),
            v.description(
              'The sites that will replace the existing sites assigned to the channel, specified as a list of Sites.',
            ),
          ),
        ),
      }),
    )
    .output(ReplaceSitesResponseSchema),
  getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptions: oc
    .route({
      method: 'GET',
      path: '/v2/partners/{partnerId}/targetingTypes/{targetingType}/assignedTargetingOptions',
      tags: ['partners'],
      description: 'Lists the targeting options assigned to a partner.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        partnerId: v.string(),
        targetingType: v.picklist([
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ]),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListPartnerAssignedTargetingOptionsResponseSchema),
  postV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptions: oc
    .route({
      method: 'POST',
      path: '/v2/partners/{partnerId}/targetingTypes/{targetingType}/assignedTargetingOptions',
      tags: ['partners'],
      description:
        'Assigns a targeting option to a partner. Returns the assigned targeting option if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        partnerId: v.string(),
        targetingType: v.picklist([
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ]),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        ageRangeDetails: v.optional(AgeRangeAssignedTargetingOptionDetailsSchema),
        appCategoryDetails: v.optional(AppCategoryAssignedTargetingOptionDetailsSchema),
        appDetails: v.optional(AppAssignedTargetingOptionDetailsSchema),
        assignedTargetingOptionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        assignedTargetingOptionIdAlias: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        audienceGroupDetails: v.optional(AudienceGroupAssignedTargetingOptionDetailsSchema),
        audioContentTypeDetails: v.optional(AudioContentTypeAssignedTargetingOptionDetailsSchema),
        authorizedSellerStatusDetails: v.optional(
          AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
        ),
        browserDetails: v.optional(BrowserAssignedTargetingOptionDetailsSchema),
        businessChainDetails: v.optional(BusinessChainAssignedTargetingOptionDetailsSchema),
        carrierAndIspDetails: v.optional(CarrierAndIspAssignedTargetingOptionDetailsSchema),
        categoryDetails: v.optional(CategoryAssignedTargetingOptionDetailsSchema),
        channelDetails: v.optional(ChannelAssignedTargetingOptionDetailsSchema),
        contentDurationDetails: v.optional(ContentDurationAssignedTargetingOptionDetailsSchema),
        contentGenreDetails: v.optional(ContentGenreAssignedTargetingOptionDetailsSchema),
        contentInstreamPositionDetails: v.optional(
          ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
        ),
        contentOutstreamPositionDetails: v.optional(
          ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
        ),
        contentStreamTypeDetails: v.optional(ContentStreamTypeAssignedTargetingOptionDetailsSchema),
        dayAndTimeDetails: v.optional(DayAndTimeAssignedTargetingOptionDetailsSchema),
        deviceMakeModelDetails: v.optional(DeviceMakeModelAssignedTargetingOptionDetailsSchema),
        deviceTypeDetails: v.optional(DeviceTypeAssignedTargetingOptionDetailsSchema),
        digitalContentLabelExclusionDetails: v.optional(
          DigitalContentLabelAssignedTargetingOptionDetailsSchema,
        ),
        environmentDetails: v.optional(EnvironmentAssignedTargetingOptionDetailsSchema),
        exchangeDetails: v.optional(ExchangeAssignedTargetingOptionDetailsSchema),
        genderDetails: v.optional(GenderAssignedTargetingOptionDetailsSchema),
        geoRegionDetails: v.optional(GeoRegionAssignedTargetingOptionDetailsSchema),
        householdIncomeDetails: v.optional(HouseholdIncomeAssignedTargetingOptionDetailsSchema),
        inheritance: v.optional(
          v.pipe(
            v.picklist([
              'INHERITANCE_UNSPECIFIED',
              'NOT_INHERITED',
              'INHERITED_FROM_PARTNER',
              'INHERITED_FROM_ADVERTISER',
            ]),
            v.description('Output only. The inheritance status of the assigned targeting option.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        inventorySourceDetails: v.optional(InventorySourceAssignedTargetingOptionDetailsSchema),
        inventorySourceGroupDetails: v.optional(
          InventorySourceGroupAssignedTargetingOptionDetailsSchema,
        ),
        keywordDetails: v.optional(KeywordAssignedTargetingOptionDetailsSchema),
        languageDetails: v.optional(LanguageAssignedTargetingOptionDetailsSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name for this assigned targeting option.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        nativeContentPositionDetails: v.optional(
          NativeContentPositionAssignedTargetingOptionDetailsSchema,
        ),
        negativeKeywordListDetails: v.optional(
          NegativeKeywordListAssignedTargetingOptionDetailsSchema,
        ),
        omidDetails: v.optional(OmidAssignedTargetingOptionDetailsSchema),
        onScreenPositionDetails: v.optional(OnScreenPositionAssignedTargetingOptionDetailsSchema),
        operatingSystemDetails: v.optional(OperatingSystemAssignedTargetingOptionDetailsSchema),
        parentalStatusDetails: v.optional(ParentalStatusAssignedTargetingOptionDetailsSchema),
        poiDetails: v.optional(PoiAssignedTargetingOptionDetailsSchema),
        proximityLocationListDetails: v.optional(
          ProximityLocationListAssignedTargetingOptionDetailsSchema,
        ),
        regionalLocationListDetails: v.optional(
          RegionalLocationListAssignedTargetingOptionDetailsSchema,
        ),
        sensitiveCategoryExclusionDetails: v.optional(
          SensitiveCategoryAssignedTargetingOptionDetailsSchema,
        ),
        sessionPositionDetails: v.optional(SessionPositionAssignedTargetingOptionDetailsSchema),
        subExchangeDetails: v.optional(SubExchangeAssignedTargetingOptionDetailsSchema),
        thirdPartyVerifierDetails: v.optional(
          ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
        ),
        urlDetails: v.optional(UrlAssignedTargetingOptionDetailsSchema),
        userRewardedContentDetails: v.optional(
          UserRewardedContentAssignedTargetingOptionDetailsSchema,
        ),
        videoPlayerSizeDetails: v.optional(VideoPlayerSizeAssignedTargetingOptionDetailsSchema),
        viewabilityDetails: v.optional(ViewabilityAssignedTargetingOptionDetailsSchema),
        youtubeChannelDetails: v.optional(YoutubeChannelAssignedTargetingOptionDetailsSchema),
        youtubeVideoDetails: v.optional(YoutubeVideoAssignedTargetingOptionDetailsSchema),
      }),
    )
    .output(AssignedTargetingOptionSchema),
  getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    oc
      .route({
        method: 'GET',
        path: '/v2/partners/{partnerId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
        tags: ['partners'],
        description: 'Gets a single targeting option assigned to a partner.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          partnerId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          assignedTargetingOptionId: v.string(),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
        }),
      )
      .output(AssignedTargetingOptionSchema),
  deleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    oc
      .route({
        method: 'DELETE',
        path: '/v2/partners/{partnerId}/targetingTypes/{targetingType}/assignedTargetingOptions/{assignedTargetingOptionId}',
        tags: ['partners'],
        description: 'Deletes an assigned targeting option from a partner.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          partnerId: v.string(),
          targetingType: v.picklist([
            'TARGETING_TYPE_UNSPECIFIED',
            'TARGETING_TYPE_CHANNEL',
            'TARGETING_TYPE_APP_CATEGORY',
            'TARGETING_TYPE_APP',
            'TARGETING_TYPE_URL',
            'TARGETING_TYPE_DAY_AND_TIME',
            'TARGETING_TYPE_AGE_RANGE',
            'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
            'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
            'TARGETING_TYPE_GENDER',
            'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
            'TARGETING_TYPE_USER_REWARDED_CONTENT',
            'TARGETING_TYPE_PARENTAL_STATUS',
            'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
            'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
            'TARGETING_TYPE_DEVICE_TYPE',
            'TARGETING_TYPE_AUDIENCE_GROUP',
            'TARGETING_TYPE_BROWSER',
            'TARGETING_TYPE_HOUSEHOLD_INCOME',
            'TARGETING_TYPE_ON_SCREEN_POSITION',
            'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
            'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
            'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
            'TARGETING_TYPE_ENVIRONMENT',
            'TARGETING_TYPE_CARRIER_AND_ISP',
            'TARGETING_TYPE_OPERATING_SYSTEM',
            'TARGETING_TYPE_DEVICE_MAKE_MODEL',
            'TARGETING_TYPE_KEYWORD',
            'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
            'TARGETING_TYPE_VIEWABILITY',
            'TARGETING_TYPE_CATEGORY',
            'TARGETING_TYPE_INVENTORY_SOURCE',
            'TARGETING_TYPE_LANGUAGE',
            'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
            'TARGETING_TYPE_GEO_REGION',
            'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
            'TARGETING_TYPE_EXCHANGE',
            'TARGETING_TYPE_SUB_EXCHANGE',
            'TARGETING_TYPE_POI',
            'TARGETING_TYPE_BUSINESS_CHAIN',
            'TARGETING_TYPE_CONTENT_DURATION',
            'TARGETING_TYPE_CONTENT_STREAM_TYPE',
            'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
            'TARGETING_TYPE_OMID',
            'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
            'TARGETING_TYPE_CONTENT_GENRE',
            'TARGETING_TYPE_YOUTUBE_VIDEO',
            'TARGETING_TYPE_YOUTUBE_CHANNEL',
            'TARGETING_TYPE_SESSION_POSITION',
          ]),
          assignedTargetingOptionId: v.string(),
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
        }),
      )
      .output(EmptySchema),
  postV2PartnersPartnerIdEditAssignedTargetingOptions: oc
    .route({
      method: 'POST',
      path: '/v2/partners/{partnerId}:editAssignedTargetingOptions',
      tags: ['partners'],
      description:
        'Edits targeting options under a single partner. The operation will delete the assigned targeting options provided in BulkEditPartnerAssignedTargetingOptionsRequest.deleteRequests and then create the assigned targeting options provided in BulkEditPartnerAssignedTargetingOptionsRequest.createRequests .',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        partnerId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createRequests: v.optional(
          v.pipe(
            v.array(CreateAssignedTargetingOptionsRequestSchema),
            v.description(
              'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
            ),
          ),
        ),
        deleteRequests: v.optional(
          v.pipe(
            v.array(DeleteAssignedTargetingOptionsRequestSchema),
            v.description(
              'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
            ),
          ),
        ),
      }),
    )
    .output(BulkEditPartnerAssignedTargetingOptionsResponseSchema),
  postV2Sdfdownloadtasks: oc
    .route({
      method: 'POST',
      path: '/v2/sdfdownloadtasks',
      tags: ['sdfdownloadtasks'],
      description:
        'Creates an SDF Download Task. Returns an Operation. An SDF Download Task is a long-running, asynchronous operation. The metadata type of this operation is SdfDownloadTaskMetadata. If the request is successful, the response type of the operation is SdfDownloadTask. The response will not include the download files, which must be retrieved with media.download. The state of operation can be retrieved with sdfdownloadtask.operations.get. Any errors can be found in the error.message. Note that error.details is expected to be empty.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(
          v.pipe(v.string(), v.description('The ID of the advertiser to download SDF for.')),
        ),
        idFilter: v.optional(IdFilterSchema),
        inventorySourceFilter: v.optional(InventorySourceFilterSchema),
        parentEntityFilter: v.optional(ParentEntityFilterSchema),
        partnerId: v.optional(
          v.pipe(v.string(), v.description('The ID of the partner to download SDF for.')),
        ),
        version: v.optional(
          v.pipe(
            v.picklist([
              'SDF_VERSION_UNSPECIFIED',
              'SDF_VERSION_3_1',
              'SDF_VERSION_4',
              'SDF_VERSION_4_1',
              'SDF_VERSION_4_2',
              'SDF_VERSION_5',
              'SDF_VERSION_5_1',
              'SDF_VERSION_5_2',
              'SDF_VERSION_5_3',
              'SDF_VERSION_5_4',
              'SDF_VERSION_5_5',
            ]),
            v.description(
              'Required. The SDF version of the downloaded file. If set to `SDF_VERSION_UNSPECIFIED`, this will default to the version specified by the advertiser or partner identified by `root_id`. An advertiser inherits its SDF version from its partner unless configured otherwise.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV2TargetingTypesTargetingTypeTargetingOptions: oc
    .route({
      method: 'GET',
      path: '/v2/targetingTypes/{targetingType}/targetingOptions',
      tags: ['targetingTypes'],
      description: 'Lists targeting options of a given type.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        targetingType: v.picklist([
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ]),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListTargetingOptionsResponseSchema),
  getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionId: oc
    .route({
      method: 'GET',
      path: '/v2/targetingTypes/{targetingType}/targetingOptions/{targetingOptionId}',
      tags: ['targetingTypes'],
      description: 'Gets a single targeting option.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        targetingType: v.picklist([
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ]),
        targetingOptionId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
      }),
    )
    .output(TargetingOptionSchema),
  postV2TargetingTypesTargetingTypeTargetingOptionsSearch: oc
    .route({
      method: 'POST',
      path: '/v2/targetingTypes/{targetingType}/targetingOptions:search',
      tags: ['targetingTypes'],
      description:
        'Searches for targeting options of a given type based on the given search terms.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        targetingType: v.picklist([
          'TARGETING_TYPE_UNSPECIFIED',
          'TARGETING_TYPE_CHANNEL',
          'TARGETING_TYPE_APP_CATEGORY',
          'TARGETING_TYPE_APP',
          'TARGETING_TYPE_URL',
          'TARGETING_TYPE_DAY_AND_TIME',
          'TARGETING_TYPE_AGE_RANGE',
          'TARGETING_TYPE_REGIONAL_LOCATION_LIST',
          'TARGETING_TYPE_PROXIMITY_LOCATION_LIST',
          'TARGETING_TYPE_GENDER',
          'TARGETING_TYPE_VIDEO_PLAYER_SIZE',
          'TARGETING_TYPE_USER_REWARDED_CONTENT',
          'TARGETING_TYPE_PARENTAL_STATUS',
          'TARGETING_TYPE_CONTENT_INSTREAM_POSITION',
          'TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION',
          'TARGETING_TYPE_DEVICE_TYPE',
          'TARGETING_TYPE_AUDIENCE_GROUP',
          'TARGETING_TYPE_BROWSER',
          'TARGETING_TYPE_HOUSEHOLD_INCOME',
          'TARGETING_TYPE_ON_SCREEN_POSITION',
          'TARGETING_TYPE_THIRD_PARTY_VERIFIER',
          'TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION',
          'TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION',
          'TARGETING_TYPE_ENVIRONMENT',
          'TARGETING_TYPE_CARRIER_AND_ISP',
          'TARGETING_TYPE_OPERATING_SYSTEM',
          'TARGETING_TYPE_DEVICE_MAKE_MODEL',
          'TARGETING_TYPE_KEYWORD',
          'TARGETING_TYPE_NEGATIVE_KEYWORD_LIST',
          'TARGETING_TYPE_VIEWABILITY',
          'TARGETING_TYPE_CATEGORY',
          'TARGETING_TYPE_INVENTORY_SOURCE',
          'TARGETING_TYPE_LANGUAGE',
          'TARGETING_TYPE_AUTHORIZED_SELLER_STATUS',
          'TARGETING_TYPE_GEO_REGION',
          'TARGETING_TYPE_INVENTORY_SOURCE_GROUP',
          'TARGETING_TYPE_EXCHANGE',
          'TARGETING_TYPE_SUB_EXCHANGE',
          'TARGETING_TYPE_POI',
          'TARGETING_TYPE_BUSINESS_CHAIN',
          'TARGETING_TYPE_CONTENT_DURATION',
          'TARGETING_TYPE_CONTENT_STREAM_TYPE',
          'TARGETING_TYPE_NATIVE_CONTENT_POSITION',
          'TARGETING_TYPE_OMID',
          'TARGETING_TYPE_AUDIO_CONTENT_TYPE',
          'TARGETING_TYPE_CONTENT_GENRE',
          'TARGETING_TYPE_YOUTUBE_VIDEO',
          'TARGETING_TYPE_YOUTUBE_CHANNEL',
          'TARGETING_TYPE_SESSION_POSITION',
        ]),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The Advertiser this request is being made in the context of.'),
          ),
        ),
        businessChainSearchTerms: v.optional(BusinessChainSearchTermsSchema),
        geoRegionSearchTerms: v.optional(GeoRegionSearchTermsSchema),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Requested page size. Must be between `1` and `200`. If unspecified will default to `100`. Returns error code `INVALID_ARGUMENT` if an invalid value is specified.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A token identifying a page of results the server should return. Typically, this is the value of next_page_token returned from the previous call to `SearchTargetingOptions` method. If not specified, the first page of results will be returned.',
            ),
          ),
        ),
        poiSearchTerms: v.optional(PoiSearchTermsSchema),
      }),
    )
    .output(SearchTargetingOptionsResponseSchema),
  getV2Users: oc
    .route({
      method: 'GET',
      path: '/v2/users',
      tags: ['users'],
      description:
        'Lists users that are accessible to the current user. If two users have user roles on the same partner or advertiser, they can access each other.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListUsersResponseSchema),
  postV2Users: oc
    .route({
      method: 'POST',
      path: '/v2/users',
      tags: ['users'],
      description: 'Creates a new user. Returns the newly created user if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        assignedUserRoles: v.optional(
          v.pipe(
            v.array(AssignedUserRoleSchema),
            v.description(
              'The assigned user roles. Required in CreateUser. Output only in UpdateUser. Can only be updated through BulkEditAssignedUserRoles.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the user. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. Immutable. The email address used to identify the user.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the user.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The unique ID of the user. Assigned by the system.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(UserSchema),
  getV2UsersUserId: oc
    .route({
      method: 'GET',
      path: '/v2/users/{userId}',
      tags: ['users'],
      description: 'Gets a user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        userId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(UserSchema),
  deleteV2UsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/v2/users/{userId}',
      tags: ['users'],
      description: 'Deletes a user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        userId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  patchV2UsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/v2/users/{userId}',
      tags: ['users'],
      description: 'Updates an existing user. Returns the updated user if successful.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        userId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        assignedUserRoles: v.optional(
          v.pipe(
            v.array(AssignedUserRoleSchema),
            v.description(
              'The assigned user roles. Required in CreateUser. Output only in UpdateUser. Can only be updated through BulkEditAssignedUserRoles.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the user. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. Immutable. The email address used to identify the user.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the user.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(UserSchema),
  postV2UsersUserIdBulkEditAssignedUserRoles: oc
    .route({
      method: 'POST',
      path: '/v2/users/{userId}:bulkEditAssignedUserRoles',
      tags: ['users'],
      description:
        'Bulk edits user roles for a user. The operation will delete the assigned user roles provided in BulkEditAssignedUserRolesRequest.deletedAssignedUserRoles and then assign the user roles provided in BulkEditAssignedUserRolesRequest.createdAssignedUserRoles.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        userId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createdAssignedUserRoles: v.optional(
          v.pipe(
            v.array(AssignedUserRoleSchema),
            v.description(
              'The assigned user roles to create in batch, specified as a list of AssignedUserRoles.',
            ),
          ),
        ),
        deletedAssignedUserRoles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The assigned user roles to delete in batch, specified as a list of assigned_user_role_ids. The format of assigned_user_role_id is `entityType-entityid`, for example `partner-123`.',
            ),
          ),
        ),
      }),
    )
    .output(BulkEditAssignedUserRolesResponseSchema),
  getV2Name: oc
    .route({
      method: 'GET',
      path: '/v2/{name}',
      tags: ['sdfdownloadtasks'],
      description:
        'Gets the latest state of an asynchronous SDF download task operation. Clients should poll this method at intervals of 30 seconds.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
}
