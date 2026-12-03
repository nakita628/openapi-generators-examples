import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Advertisers: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          partnerId: v.string(),
        }),
      ),
    )
    .output(ListAdvertisersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Advertisers: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          adServerConfig: v.pipe(
            AdvertiserAdServerConfigSchema,
            v.description('Required. Immutable. Ad server related settings of the advertiser.'),
          ),
          advertiserId: v.pipe(
            v.string(),
            v.description('Output only. The unique ID of the advertiser. Assigned by the system.'),
            v.metadata({ readOnly: true }),
          ),
          billingConfig: v.pipe(
            AdvertiserBillingConfigSchema,
            v.description('Billing related settings of the advertiser.'),
          ),
          creativeConfig: v.pipe(
            AdvertiserCreativeConfigSchema,
            v.description('Required. Creative related settings of the advertiser.'),
          ),
          dataAccessConfig: v.pipe(
            AdvertiserDataAccessConfigSchema,
            v.description('Settings that control how advertiser data may be accessed.'),
          ),
          displayName: v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the advertiser. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
          entityStatus: v.pipe(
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
          generalConfig: v.pipe(
            AdvertiserGeneralConfigSchema,
            v.description('Required. General settings of the advertiser.'),
          ),
          integrationDetails: v.pipe(
            IntegrationDetailsSchema,
            v.description(
              'Integration details of the advertiser. Only integrationCode is currently applicable to advertiser. Other fields of IntegrationDetails are not supported and will be ignored if provided.',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('Output only. The resource name of the advertiser.'),
            v.metadata({ readOnly: true }),
          ),
          partnerId: v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The unique ID of the partner that the advertiser belongs to.',
            ),
          ),
          prismaEnabled: v.pipe(
            v.boolean(),
            v.description(
              'Whether integration with Mediaocean (Prisma) is enabled. By enabling this, you agree to the following: On behalf of my company, I authorize Mediaocean (Prisma) to send budget segment plans to Google, and I authorize Google to send corresponding reporting and invoices from DV360 to Mediaocean for the purposes of budget planning, billing, and reconciliation for this advertiser.',
            ),
          ),
          servingConfig: v.pipe(
            AdvertiserTargetingConfigSchema,
            v.description('Targeting settings related to ad serving of the advertiser.'),
          ),
          updateTime: v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the advertiser was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(AdvertiserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
      }),
    )
    .output(AdvertiserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        updateMask: v.optional(v.string()),
        adServerConfig: v.optional(
          v.pipe(
            AdvertiserAdServerConfigSchema,
            v.description('Required. Immutable. Ad server related settings of the advertiser.'),
          ),
        ),
        billingConfig: v.optional(
          v.pipe(
            AdvertiserBillingConfigSchema,
            v.description('Billing related settings of the advertiser.'),
          ),
        ),
        creativeConfig: v.optional(
          v.pipe(
            AdvertiserCreativeConfigSchema,
            v.description('Required. Creative related settings of the advertiser.'),
          ),
        ),
        dataAccessConfig: v.optional(
          v.pipe(
            AdvertiserDataAccessConfigSchema,
            v.description('Settings that control how advertiser data may be accessed.'),
          ),
        ),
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
        generalConfig: v.optional(
          v.pipe(
            AdvertiserGeneralConfigSchema,
            v.description('Required. General settings of the advertiser.'),
          ),
        ),
        integrationDetails: v.optional(
          v.pipe(
            IntegrationDetailsSchema,
            v.description(
              'Integration details of the advertiser. Only integrationCode is currently applicable to advertiser. Other fields of IntegrationDetails are not supported and will be ignored if provided.',
            ),
          ),
        ),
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
        servingConfig: v.optional(
          v.pipe(
            AdvertiserTargetingConfigSchema,
            v.description('Targeting settings related to ad serving of the advertiser.'),
          ),
        ),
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
    .output(AdvertiserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdAssets: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
      }),
    )
    .output(CreateAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCampaigns: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCampaignsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdCampaigns: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        campaignBudgets: v.optional(
          v.pipe(
            v.array(CampaignBudgetSchema),
            v.description(
              'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
            ),
          ),
        ),
        campaignFlight: v.optional(
          v.pipe(
            CampaignFlightSchema,
            v.description('Required. The planned spend and duration of the campaign.'),
          ),
        ),
        campaignGoal: v.optional(
          v.pipe(CampaignGoalSchema, v.description('Required. The goal of the campaign.')),
        ),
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
        frequencyCap: v.optional(
          v.pipe(
            FrequencyCapSchema,
            v.description('Required. The frequency cap setting of the campaign.'),
          ),
        ),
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
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCampaignsCampaignId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        campaignId: v.string(),
      }),
    )
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdCampaignsCampaignId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        campaignId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdCampaignsCampaignId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        campaignId: v.string(),
        updateMask: v.optional(v.string()),
        campaignBudgets: v.optional(
          v.pipe(
            v.array(CampaignBudgetSchema),
            v.description(
              'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
            ),
          ),
        ),
        campaignFlight: v.optional(
          v.pipe(
            CampaignFlightSchema,
            v.description('Required. The planned spend and duration of the campaign.'),
          ),
        ),
        campaignGoal: v.optional(
          v.pipe(CampaignGoalSchema, v.description('Required. The goal of the campaign.')),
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
        frequencyCap: v.optional(
          v.pipe(
            FrequencyCapSchema,
            v.description('Required. The frequency cap setting of the campaign.'),
          ),
        ),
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
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
          filter: v.optional(v.string()),
          orderBy: v.optional(v.string()),
          pageSize: v.optional(v.pipe(v.number(), v.integer())),
          pageToken: v.optional(v.string()),
        }),
      )
      .output(ListCampaignAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdListAssignedTargetingOptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        campaignId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(BulkListCampaignAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdChannels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdChannels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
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
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdChannelsChannelId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        channelId: v.string(),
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
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdChannelsChannelIdSites: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        channelId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListSitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        channelId: v.string(),
        urlOrAppId: v.string(),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEdit: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        channelId: v.string(),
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
    .output(BulkEditSitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplace: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        channelId: v.string(),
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
    .output(ReplaceSitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCreatives: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCreativesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdCreatives: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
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
        cmTrackingAd: v.optional(
          v.pipe(
            CmTrackingAdSchema,
            v.description(
              'The Campaign Manager 360 tracking ad associated with the creative. Optional for the following creative_type when created by an advertiser that uses both Campaign Manager 360 and third-party ad serving: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` Output only for other cases.',
            ),
          ),
        ),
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
        dimensions: v.optional(
          v.pipe(
            DimensionsSchema,
            v.description(
              'Required. Primary dimensions of the creative. Applicable to all creative types. The value of width_pixels and height_pixels defaults to `0` when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
            ),
          ),
        ),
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
        obaIcon: v.optional(
          v.pipe(
            ObaIconSchema,
            v.description(
              'Specifies the OBA icon for a video creative. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
        oggAudio: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        progressOffset: v.optional(
          v.pipe(
            AudioVideoOffsetSchema,
            v.description(
              'Amount of time to play the video before counting a view. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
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
        reviewStatus: v.optional(
          v.pipe(
            ReviewStatusInfoSchema,
            v.description('Output only. The current status of the creative review process.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        skipOffset: v.optional(
          v.pipe(
            AudioVideoOffsetSchema,
            v.description(
              'Amount of time to play the video before the skip button appears. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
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
        universalAdId: v.optional(
          v.pipe(
            UniversalAdIdSchema,
            v.description(
              'Optional. An optional creative identifier provided by a registry that is unique across all platforms. Universal Ad ID is part of the VAST 4.0 standard. It can be modified after the creative is created. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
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
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCreativesCreativeId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        creativeId: v.string(),
      }),
    )
    .output(CreativeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdCreativesCreativeId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        creativeId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdCreativesCreativeId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        creativeId: v.string(),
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
        cmTrackingAd: v.optional(
          v.pipe(
            CmTrackingAdSchema,
            v.description(
              'The Campaign Manager 360 tracking ad associated with the creative. Optional for the following creative_type when created by an advertiser that uses both Campaign Manager 360 and third-party ad serving: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` Output only for other cases.',
            ),
          ),
        ),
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
        dimensions: v.optional(
          v.pipe(
            DimensionsSchema,
            v.description(
              'Required. Primary dimensions of the creative. Applicable to all creative types. The value of width_pixels and height_pixels defaults to `0` when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
            ),
          ),
        ),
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
        obaIcon: v.optional(
          v.pipe(
            ObaIconSchema,
            v.description(
              'Specifies the OBA icon for a video creative. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
        oggAudio: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        progressOffset: v.optional(
          v.pipe(
            AudioVideoOffsetSchema,
            v.description(
              'Amount of time to play the video before counting a view. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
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
        reviewStatus: v.optional(
          v.pipe(
            ReviewStatusInfoSchema,
            v.description('Output only. The current status of the creative review process.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        skipOffset: v.optional(
          v.pipe(
            AudioVideoOffsetSchema,
            v.description(
              'Amount of time to play the video before the skip button appears. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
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
        universalAdId: v.optional(
          v.pipe(
            UniversalAdIdSchema,
            v.description(
              'Optional. An optional creative identifier provided by a registry that is unique across all platforms. Universal Ad ID is part of the VAST 4.0 standard. It can be modified after the creative is created. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
            ),
          ),
        ),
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
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdInsertionOrders: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListInsertionOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdInsertionOrders: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        bidStrategy: v.optional(
          v.pipe(
            BiddingStrategySchema,
            v.description(
              'The bidding strategy of the insertion order. By default, fixed_bid is set.',
            ),
          ),
        ),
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
        budget: v.optional(
          v.pipe(
            InsertionOrderBudgetSchema,
            v.description('Required. The budget allocation settings of the insertion order.'),
          ),
        ),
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
        frequencyCap: v.optional(
          v.pipe(
            FrequencyCapSchema,
            v.description('Required. The frequency capping setting of the insertion order.'),
          ),
        ),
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
        integrationDetails: v.optional(
          v.pipe(
            IntegrationDetailsSchema,
            v.description('Additional integration details of the insertion order.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the insertion order.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        pacing: v.optional(
          v.pipe(
            PacingSchema,
            v.description('Required. The budget spending speed setting of the insertion order.'),
          ),
        ),
        partnerCosts: v.optional(
          v.pipe(
            v.array(PartnerCostSchema),
            v.description(
              'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
            ),
          ),
        ),
        performanceGoal: v.optional(
          v.pipe(
            PerformanceGoalSchema,
            v.description('Required. Performance goal of the insertion order.'),
          ),
        ),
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
    .output(InsertionOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        insertionOrderId: v.string(),
      }),
    )
    .output(InsertionOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        insertionOrderId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        insertionOrderId: v.string(),
        updateMask: v.optional(v.string()),
        bidStrategy: v.optional(
          v.pipe(
            BiddingStrategySchema,
            v.description(
              'The bidding strategy of the insertion order. By default, fixed_bid is set.',
            ),
          ),
        ),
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
        budget: v.optional(
          v.pipe(
            InsertionOrderBudgetSchema,
            v.description('Required. The budget allocation settings of the insertion order.'),
          ),
        ),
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
        frequencyCap: v.optional(
          v.pipe(
            FrequencyCapSchema,
            v.description('Required. The frequency capping setting of the insertion order.'),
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
        integrationDetails: v.optional(
          v.pipe(
            IntegrationDetailsSchema,
            v.description('Additional integration details of the insertion order.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the insertion order.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        pacing: v.optional(
          v.pipe(
            PacingSchema,
            v.description('Required. The budget spending speed setting of the insertion order.'),
          ),
        ),
        partnerCosts: v.optional(
          v.pipe(
            v.array(PartnerCostSchema),
            v.description(
              'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
            ),
          ),
        ),
        performanceGoal: v.optional(
          v.pipe(
            PerformanceGoalSchema,
            v.description('Required. Performance goal of the insertion order.'),
          ),
        ),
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
    .output(InsertionOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
          filter: v.optional(v.string()),
          orderBy: v.optional(v.string()),
          pageSize: v.optional(v.pipe(v.number(), v.integer())),
          pageToken: v.optional(v.string()),
        }),
      )
      .output(ListInsertionOrderAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
          ageRangeDetails: v.optional(
            v.pipe(
              AgeRangeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
              ),
            ),
          ),
          appCategoryDetails: v.optional(
            v.pipe(
              AppCategoryAssignedTargetingOptionDetailsSchema,
              v.description(
                'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
              ),
            ),
          ),
          appDetails: v.optional(
            v.pipe(
              AppAssignedTargetingOptionDetailsSchema,
              v.description(
                'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
              ),
            ),
          ),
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
          audienceGroupDetails: v.optional(
            v.pipe(
              AudienceGroupAssignedTargetingOptionDetailsSchema,
              v.description(
                'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
              ),
            ),
          ),
          audioContentTypeDetails: v.optional(
            v.pipe(
              AudioContentTypeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
              ),
            ),
          ),
          authorizedSellerStatusDetails: v.optional(
            v.pipe(
              AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
              v.description(
                "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
              ),
            ),
          ),
          browserDetails: v.optional(
            v.pipe(
              BrowserAssignedTargetingOptionDetailsSchema,
              v.description(
                'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
              ),
            ),
          ),
          businessChainDetails: v.optional(
            v.pipe(
              BusinessChainAssignedTargetingOptionDetailsSchema,
              v.description(
                'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
              ),
            ),
          ),
          carrierAndIspDetails: v.optional(
            v.pipe(
              CarrierAndIspAssignedTargetingOptionDetailsSchema,
              v.description(
                'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
              ),
            ),
          ),
          categoryDetails: v.optional(
            v.pipe(
              CategoryAssignedTargetingOptionDetailsSchema,
              v.description(
                'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
              ),
            ),
          ),
          channelDetails: v.optional(
            v.pipe(
              ChannelAssignedTargetingOptionDetailsSchema,
              v.description(
                'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
              ),
            ),
          ),
          contentDurationDetails: v.optional(
            v.pipe(
              ContentDurationAssignedTargetingOptionDetailsSchema,
              v.description(
                'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
              ),
            ),
          ),
          contentGenreDetails: v.optional(
            v.pipe(
              ContentGenreAssignedTargetingOptionDetailsSchema,
              v.description(
                'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
              ),
            ),
          ),
          contentInstreamPositionDetails: v.optional(
            v.pipe(
              ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
              v.description(
                'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
              ),
            ),
          ),
          contentOutstreamPositionDetails: v.optional(
            v.pipe(
              ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
              v.description(
                'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
              ),
            ),
          ),
          contentStreamTypeDetails: v.optional(
            v.pipe(
              ContentStreamTypeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
              ),
            ),
          ),
          dayAndTimeDetails: v.optional(
            v.pipe(
              DayAndTimeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
              ),
            ),
          ),
          deviceMakeModelDetails: v.optional(
            v.pipe(
              DeviceMakeModelAssignedTargetingOptionDetailsSchema,
              v.description(
                'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
              ),
            ),
          ),
          deviceTypeDetails: v.optional(
            v.pipe(
              DeviceTypeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
              ),
            ),
          ),
          digitalContentLabelExclusionDetails: v.optional(
            v.pipe(
              DigitalContentLabelAssignedTargetingOptionDetailsSchema,
              v.description(
                "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
              ),
            ),
          ),
          environmentDetails: v.optional(
            v.pipe(
              EnvironmentAssignedTargetingOptionDetailsSchema,
              v.description(
                'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
              ),
            ),
          ),
          exchangeDetails: v.optional(
            v.pipe(
              ExchangeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
              ),
            ),
          ),
          genderDetails: v.optional(
            v.pipe(
              GenderAssignedTargetingOptionDetailsSchema,
              v.description(
                'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
              ),
            ),
          ),
          geoRegionDetails: v.optional(
            v.pipe(
              GeoRegionAssignedTargetingOptionDetailsSchema,
              v.description(
                'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
              ),
            ),
          ),
          householdIncomeDetails: v.optional(
            v.pipe(
              HouseholdIncomeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
              ),
            ),
          ),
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
          inventorySourceDetails: v.optional(
            v.pipe(
              InventorySourceAssignedTargetingOptionDetailsSchema,
              v.description(
                'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
              ),
            ),
          ),
          inventorySourceGroupDetails: v.optional(
            v.pipe(
              InventorySourceGroupAssignedTargetingOptionDetailsSchema,
              v.description(
                'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
              ),
            ),
          ),
          keywordDetails: v.optional(
            v.pipe(
              KeywordAssignedTargetingOptionDetailsSchema,
              v.description(
                'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
              ),
            ),
          ),
          languageDetails: v.optional(
            v.pipe(
              LanguageAssignedTargetingOptionDetailsSchema,
              v.description(
                'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description('Output only. The resource name for this assigned targeting option.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          nativeContentPositionDetails: v.optional(
            v.pipe(
              NativeContentPositionAssignedTargetingOptionDetailsSchema,
              v.description(
                'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
              ),
            ),
          ),
          negativeKeywordListDetails: v.optional(
            v.pipe(
              NegativeKeywordListAssignedTargetingOptionDetailsSchema,
              v.description(
                'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
              ),
            ),
          ),
          omidDetails: v.optional(
            v.pipe(
              OmidAssignedTargetingOptionDetailsSchema,
              v.description(
                'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
              ),
            ),
          ),
          onScreenPositionDetails: v.optional(
            v.pipe(
              OnScreenPositionAssignedTargetingOptionDetailsSchema,
              v.description(
                'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
              ),
            ),
          ),
          operatingSystemDetails: v.optional(
            v.pipe(
              OperatingSystemAssignedTargetingOptionDetailsSchema,
              v.description(
                'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
              ),
            ),
          ),
          parentalStatusDetails: v.optional(
            v.pipe(
              ParentalStatusAssignedTargetingOptionDetailsSchema,
              v.description(
                'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
              ),
            ),
          ),
          poiDetails: v.optional(
            v.pipe(
              PoiAssignedTargetingOptionDetailsSchema,
              v.description(
                'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
              ),
            ),
          ),
          proximityLocationListDetails: v.optional(
            v.pipe(
              ProximityLocationListAssignedTargetingOptionDetailsSchema,
              v.description(
                'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
              ),
            ),
          ),
          regionalLocationListDetails: v.optional(
            v.pipe(
              RegionalLocationListAssignedTargetingOptionDetailsSchema,
              v.description(
                'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
              ),
            ),
          ),
          sensitiveCategoryExclusionDetails: v.optional(
            v.pipe(
              SensitiveCategoryAssignedTargetingOptionDetailsSchema,
              v.description(
                "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
              ),
            ),
          ),
          sessionPositionDetails: v.optional(
            v.pipe(
              SessionPositionAssignedTargetingOptionDetailsSchema,
              v.description(
                'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
              ),
            ),
          ),
          subExchangeDetails: v.optional(
            v.pipe(
              SubExchangeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
              ),
            ),
          ),
          thirdPartyVerifierDetails: v.optional(
            v.pipe(
              ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
              v.description(
                'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
              ),
            ),
          ),
          urlDetails: v.optional(
            v.pipe(
              UrlAssignedTargetingOptionDetailsSchema,
              v.description(
                'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
              ),
            ),
          ),
          userRewardedContentDetails: v.optional(
            v.pipe(
              UserRewardedContentAssignedTargetingOptionDetailsSchema,
              v.description(
                'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
              ),
            ),
          ),
          videoPlayerSizeDetails: v.optional(
            v.pipe(
              VideoPlayerSizeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
              ),
            ),
          ),
          viewabilityDetails: v.optional(
            v.pipe(
              ViewabilityAssignedTargetingOptionDetailsSchema,
              v.description(
                'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
              ),
            ),
          ),
          youtubeChannelDetails: v.optional(
            v.pipe(
              YoutubeChannelAssignedTargetingOptionDetailsSchema,
              v.description(
                'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
              ),
            ),
          ),
          youtubeVideoDetails: v.optional(
            v.pipe(
              YoutubeVideoAssignedTargetingOptionDetailsSchema,
              v.description(
                'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
              ),
            ),
          ),
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdListAssignedTargetingOptions:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          advertiserId: v.string(),
          insertionOrderId: v.string(),
          filter: v.optional(v.string()),
          orderBy: v.optional(v.string()),
          pageSize: v.optional(v.pipe(v.number(), v.integer())),
          pageToken: v.optional(v.string()),
        }),
      )
      .output(BulkListInsertionOrderAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdInvoices: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        issueMonth: v.optional(v.string()),
        loiSapinInvoiceType: v.optional(
          v.picklist([
            'LOI_SAPIN_INVOICE_TYPE_UNSPECIFIED',
            'LOI_SAPIN_INVOICE_TYPE_MEDIA',
            'LOI_SAPIN_INVOICE_TYPE_PLATFORM',
          ]),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListInvoicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrency: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        invoiceMonth: v.optional(v.string()),
      }),
    )
    .output(LookupInvoiceCurrencyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLineItems: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLineItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLineItems: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        bidStrategy: v.optional(
          v.pipe(
            BiddingStrategySchema,
            v.description('Required. The bidding strategy of the line item.'),
          ),
        ),
        budget: v.optional(
          v.pipe(
            LineItemBudgetSchema,
            v.description('Required. The budget allocation setting of the line item.'),
          ),
        ),
        campaignId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the campaign that the line item belongs to.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        conversionCounting: v.optional(
          v.pipe(
            ConversionCountingConfigSchema,
            v.description('The conversion tracking setting of the line item.'),
          ),
        ),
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
        flight: v.optional(
          v.pipe(
            LineItemFlightSchema,
            v.description("Required. The start and end time of the line item's flight."),
          ),
        ),
        frequencyCap: v.optional(
          v.pipe(
            FrequencyCapSchema,
            v.description(
              'Required. The impression frequency cap settings of the line item. The max_impressions field in this settings object must be used if assigning a limited cap.',
            ),
          ),
        ),
        insertionOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
            ),
          ),
        ),
        integrationDetails: v.optional(
          v.pipe(IntegrationDetailsSchema, v.description('Integration details of the line item.')),
        ),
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
        mobileApp: v.optional(
          v.pipe(
            MobileAppSchema,
            v.description(
              'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the line item.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        pacing: v.optional(
          v.pipe(
            PacingSchema,
            v.description('Required. The budget spending speed setting of the line item.'),
          ),
        ),
        partnerCosts: v.optional(
          v.pipe(
            v.array(PartnerCostSchema),
            v.description(
              'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
            ),
          ),
        ),
        partnerRevenueModel: v.optional(
          v.pipe(
            PartnerRevenueModelSchema,
            v.description('Required. The partner revenue model setting of the line item.'),
          ),
        ),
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
        targetingExpansion: v.optional(
          v.pipe(
            TargetingExpansionConfigSchema,
            v.description(
              'The [targeting expansion](//support.google.com/displayvideo/answer/10191558) settings of the line item. This config is only applicable when eligible audience list targeting is assigned to the line item. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
            ),
          ),
        ),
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
        youtubeAndPartnersSettings: v.optional(
          v.pipe(
            YoutubeAndPartnersSettingsSchema,
            v.description('Output only. Settings specific to YouTube and Partners line items.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(LineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLineItemsLineItemId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        lineItemId: v.string(),
      }),
    )
    .output(LineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdLineItemsLineItemId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        lineItemId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdLineItemsLineItemId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        lineItemId: v.string(),
        updateMask: v.optional(v.string()),
        bidStrategy: v.optional(
          v.pipe(
            BiddingStrategySchema,
            v.description('Required. The bidding strategy of the line item.'),
          ),
        ),
        budget: v.optional(
          v.pipe(
            LineItemBudgetSchema,
            v.description('Required. The budget allocation setting of the line item.'),
          ),
        ),
        campaignId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the campaign that the line item belongs to.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        conversionCounting: v.optional(
          v.pipe(
            ConversionCountingConfigSchema,
            v.description('The conversion tracking setting of the line item.'),
          ),
        ),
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
        flight: v.optional(
          v.pipe(
            LineItemFlightSchema,
            v.description("Required. The start and end time of the line item's flight."),
          ),
        ),
        frequencyCap: v.optional(
          v.pipe(
            FrequencyCapSchema,
            v.description(
              'Required. The impression frequency cap settings of the line item. The max_impressions field in this settings object must be used if assigning a limited cap.',
            ),
          ),
        ),
        insertionOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
            ),
          ),
        ),
        integrationDetails: v.optional(
          v.pipe(IntegrationDetailsSchema, v.description('Integration details of the line item.')),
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
        mobileApp: v.optional(
          v.pipe(
            MobileAppSchema,
            v.description(
              'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the line item.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        pacing: v.optional(
          v.pipe(
            PacingSchema,
            v.description('Required. The budget spending speed setting of the line item.'),
          ),
        ),
        partnerCosts: v.optional(
          v.pipe(
            v.array(PartnerCostSchema),
            v.description(
              'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
            ),
          ),
        ),
        partnerRevenueModel: v.optional(
          v.pipe(
            PartnerRevenueModelSchema,
            v.description('Required. The partner revenue model setting of the line item.'),
          ),
        ),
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
        targetingExpansion: v.optional(
          v.pipe(
            TargetingExpansionConfigSchema,
            v.description(
              'The [targeting expansion](//support.google.com/displayvideo/answer/10191558) settings of the line item. This config is only applicable when eligible audience list targeting is assigned to the line item. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
            ),
          ),
        ),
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
        youtubeAndPartnersSettings: v.optional(
          v.pipe(
            YoutubeAndPartnersSettingsSchema,
            v.description('Output only. Settings specific to YouTube and Partners line items.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(LineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
          filter: v.optional(v.string()),
          orderBy: v.optional(v.string()),
          pageSize: v.optional(v.pipe(v.number(), v.integer())),
          pageToken: v.optional(v.string()),
        }),
      )
      .output(ListLineItemAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
          ageRangeDetails: v.optional(
            v.pipe(
              AgeRangeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
              ),
            ),
          ),
          appCategoryDetails: v.optional(
            v.pipe(
              AppCategoryAssignedTargetingOptionDetailsSchema,
              v.description(
                'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
              ),
            ),
          ),
          appDetails: v.optional(
            v.pipe(
              AppAssignedTargetingOptionDetailsSchema,
              v.description(
                'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
              ),
            ),
          ),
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
          audienceGroupDetails: v.optional(
            v.pipe(
              AudienceGroupAssignedTargetingOptionDetailsSchema,
              v.description(
                'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
              ),
            ),
          ),
          audioContentTypeDetails: v.optional(
            v.pipe(
              AudioContentTypeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
              ),
            ),
          ),
          authorizedSellerStatusDetails: v.optional(
            v.pipe(
              AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
              v.description(
                "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
              ),
            ),
          ),
          browserDetails: v.optional(
            v.pipe(
              BrowserAssignedTargetingOptionDetailsSchema,
              v.description(
                'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
              ),
            ),
          ),
          businessChainDetails: v.optional(
            v.pipe(
              BusinessChainAssignedTargetingOptionDetailsSchema,
              v.description(
                'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
              ),
            ),
          ),
          carrierAndIspDetails: v.optional(
            v.pipe(
              CarrierAndIspAssignedTargetingOptionDetailsSchema,
              v.description(
                'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
              ),
            ),
          ),
          categoryDetails: v.optional(
            v.pipe(
              CategoryAssignedTargetingOptionDetailsSchema,
              v.description(
                'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
              ),
            ),
          ),
          channelDetails: v.optional(
            v.pipe(
              ChannelAssignedTargetingOptionDetailsSchema,
              v.description(
                'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
              ),
            ),
          ),
          contentDurationDetails: v.optional(
            v.pipe(
              ContentDurationAssignedTargetingOptionDetailsSchema,
              v.description(
                'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
              ),
            ),
          ),
          contentGenreDetails: v.optional(
            v.pipe(
              ContentGenreAssignedTargetingOptionDetailsSchema,
              v.description(
                'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
              ),
            ),
          ),
          contentInstreamPositionDetails: v.optional(
            v.pipe(
              ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
              v.description(
                'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
              ),
            ),
          ),
          contentOutstreamPositionDetails: v.optional(
            v.pipe(
              ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
              v.description(
                'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
              ),
            ),
          ),
          contentStreamTypeDetails: v.optional(
            v.pipe(
              ContentStreamTypeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
              ),
            ),
          ),
          dayAndTimeDetails: v.optional(
            v.pipe(
              DayAndTimeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
              ),
            ),
          ),
          deviceMakeModelDetails: v.optional(
            v.pipe(
              DeviceMakeModelAssignedTargetingOptionDetailsSchema,
              v.description(
                'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
              ),
            ),
          ),
          deviceTypeDetails: v.optional(
            v.pipe(
              DeviceTypeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
              ),
            ),
          ),
          digitalContentLabelExclusionDetails: v.optional(
            v.pipe(
              DigitalContentLabelAssignedTargetingOptionDetailsSchema,
              v.description(
                "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
              ),
            ),
          ),
          environmentDetails: v.optional(
            v.pipe(
              EnvironmentAssignedTargetingOptionDetailsSchema,
              v.description(
                'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
              ),
            ),
          ),
          exchangeDetails: v.optional(
            v.pipe(
              ExchangeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
              ),
            ),
          ),
          genderDetails: v.optional(
            v.pipe(
              GenderAssignedTargetingOptionDetailsSchema,
              v.description(
                'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
              ),
            ),
          ),
          geoRegionDetails: v.optional(
            v.pipe(
              GeoRegionAssignedTargetingOptionDetailsSchema,
              v.description(
                'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
              ),
            ),
          ),
          householdIncomeDetails: v.optional(
            v.pipe(
              HouseholdIncomeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
              ),
            ),
          ),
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
          inventorySourceDetails: v.optional(
            v.pipe(
              InventorySourceAssignedTargetingOptionDetailsSchema,
              v.description(
                'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
              ),
            ),
          ),
          inventorySourceGroupDetails: v.optional(
            v.pipe(
              InventorySourceGroupAssignedTargetingOptionDetailsSchema,
              v.description(
                'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
              ),
            ),
          ),
          keywordDetails: v.optional(
            v.pipe(
              KeywordAssignedTargetingOptionDetailsSchema,
              v.description(
                'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
              ),
            ),
          ),
          languageDetails: v.optional(
            v.pipe(
              LanguageAssignedTargetingOptionDetailsSchema,
              v.description(
                'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description('Output only. The resource name for this assigned targeting option.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          nativeContentPositionDetails: v.optional(
            v.pipe(
              NativeContentPositionAssignedTargetingOptionDetailsSchema,
              v.description(
                'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
              ),
            ),
          ),
          negativeKeywordListDetails: v.optional(
            v.pipe(
              NegativeKeywordListAssignedTargetingOptionDetailsSchema,
              v.description(
                'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
              ),
            ),
          ),
          omidDetails: v.optional(
            v.pipe(
              OmidAssignedTargetingOptionDetailsSchema,
              v.description(
                'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
              ),
            ),
          ),
          onScreenPositionDetails: v.optional(
            v.pipe(
              OnScreenPositionAssignedTargetingOptionDetailsSchema,
              v.description(
                'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
              ),
            ),
          ),
          operatingSystemDetails: v.optional(
            v.pipe(
              OperatingSystemAssignedTargetingOptionDetailsSchema,
              v.description(
                'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
              ),
            ),
          ),
          parentalStatusDetails: v.optional(
            v.pipe(
              ParentalStatusAssignedTargetingOptionDetailsSchema,
              v.description(
                'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
              ),
            ),
          ),
          poiDetails: v.optional(
            v.pipe(
              PoiAssignedTargetingOptionDetailsSchema,
              v.description(
                'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
              ),
            ),
          ),
          proximityLocationListDetails: v.optional(
            v.pipe(
              ProximityLocationListAssignedTargetingOptionDetailsSchema,
              v.description(
                'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
              ),
            ),
          ),
          regionalLocationListDetails: v.optional(
            v.pipe(
              RegionalLocationListAssignedTargetingOptionDetailsSchema,
              v.description(
                'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
              ),
            ),
          ),
          sensitiveCategoryExclusionDetails: v.optional(
            v.pipe(
              SensitiveCategoryAssignedTargetingOptionDetailsSchema,
              v.description(
                "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
              ),
            ),
          ),
          sessionPositionDetails: v.optional(
            v.pipe(
              SessionPositionAssignedTargetingOptionDetailsSchema,
              v.description(
                'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
              ),
            ),
          ),
          subExchangeDetails: v.optional(
            v.pipe(
              SubExchangeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
              ),
            ),
          ),
          thirdPartyVerifierDetails: v.optional(
            v.pipe(
              ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
              v.description(
                'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
              ),
            ),
          ),
          urlDetails: v.optional(
            v.pipe(
              UrlAssignedTargetingOptionDetailsSchema,
              v.description(
                'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
              ),
            ),
          ),
          userRewardedContentDetails: v.optional(
            v.pipe(
              UserRewardedContentAssignedTargetingOptionDetailsSchema,
              v.description(
                'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
              ),
            ),
          ),
          videoPlayerSizeDetails: v.optional(
            v.pipe(
              VideoPlayerSizeAssignedTargetingOptionDetailsSchema,
              v.description(
                'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
              ),
            ),
          ),
          viewabilityDetails: v.optional(
            v.pipe(
              ViewabilityAssignedTargetingOptionDetailsSchema,
              v.description(
                'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
              ),
            ),
          ),
          youtubeChannelDetails: v.optional(
            v.pipe(
              YoutubeChannelAssignedTargetingOptionDetailsSchema,
              v.description(
                'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
              ),
            ),
          ),
          youtubeVideoDetails: v.optional(
            v.pipe(
              YoutubeVideoAssignedTargetingOptionDetailsSchema,
              v.description(
                'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
              ),
            ),
          ),
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdLineItemsLineItemIdDuplicate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        lineItemId: v.string(),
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
    .output(DuplicateLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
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
    .output(BulkEditAssignedTargetingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        filter: v.optional(v.string()),
        lineItemIds: v.optional(v.array(v.string())),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(BulkListAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLineItemsBulkUpdate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        lineItemIds: v.optional(
          v.pipe(v.array(v.string()), v.description('Required. IDs of line items to update.')),
        ),
        targetLineItem: v.optional(
          v.pipe(
            LineItemSchema,
            v.description(
              'Required. A line item object containing the fields to be updated and the new values to assign to all line items specified in line_item_ids."',
            ),
          ),
        ),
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
    .output(BulkUpdateLineItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLineItemsGenerateDefault: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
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
        mobileApp: v.optional(
          v.pipe(
            MobileAppSchema,
            v.description(
              'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
            ),
          ),
        ),
      }),
    )
    .output(LineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLocationLists: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLocationListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLocationLists: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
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
    .output(LocationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdLocationListsLocationListId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        locationListId: v.string(),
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
    .output(LocationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        locationListId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListAssignedLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        locationListId: v.string(),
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
    .output(AssignedLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          advertiserId: v.string(),
          locationListId: v.string(),
          assignedLocationId: v.string(),
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEdit: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        locationListId: v.string(),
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
    .output(BulkEditAssignedLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdManualTriggers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListManualTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdManualTriggers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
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
    .output(ManualTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdManualTriggersTriggerId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        triggerId: v.string(),
      }),
    )
    .output(ManualTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdManualTriggersTriggerId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        triggerId: v.string(),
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
    .output(ManualTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdManualTriggersTriggerIdActivate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        triggerId: v.string(),
      }),
    )
    .output(ManualTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdManualTriggersTriggerIdDeactivate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        triggerId: v.string(),
      }),
    )
    .output(ManualTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdNegativeKeywordLists: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListNegativeKeywordListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdNegativeKeywordLists: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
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
    .output(NegativeKeywordListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        negativeKeywordListId: v.string(),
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
    .output(NegativeKeywordListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywords: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        negativeKeywordListId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListNegativeKeywordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValue:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          advertiserId: v.string(),
          negativeKeywordListId: v.string(),
          keywordValue: v.string(),
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEdit:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          advertiserId: v.string(),
          negativeKeywordListId: v.string(),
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
      .output(BulkEditNegativeKeywordsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplace:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          advertiserId: v.string(),
          negativeKeywordListId: v.string(),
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
      .output(ReplaceNegativeKeywordsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListAdvertiserAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        ageRangeDetails: v.optional(
          v.pipe(
            AgeRangeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
            ),
          ),
        ),
        appCategoryDetails: v.optional(
          v.pipe(
            AppCategoryAssignedTargetingOptionDetailsSchema,
            v.description(
              'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
            ),
          ),
        ),
        appDetails: v.optional(
          v.pipe(
            AppAssignedTargetingOptionDetailsSchema,
            v.description(
              'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
            ),
          ),
        ),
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
        audienceGroupDetails: v.optional(
          v.pipe(
            AudienceGroupAssignedTargetingOptionDetailsSchema,
            v.description(
              'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
            ),
          ),
        ),
        audioContentTypeDetails: v.optional(
          v.pipe(
            AudioContentTypeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
            ),
          ),
        ),
        authorizedSellerStatusDetails: v.optional(
          v.pipe(
            AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
            v.description(
              "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
            ),
          ),
        ),
        browserDetails: v.optional(
          v.pipe(
            BrowserAssignedTargetingOptionDetailsSchema,
            v.description(
              'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
            ),
          ),
        ),
        businessChainDetails: v.optional(
          v.pipe(
            BusinessChainAssignedTargetingOptionDetailsSchema,
            v.description(
              'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
            ),
          ),
        ),
        carrierAndIspDetails: v.optional(
          v.pipe(
            CarrierAndIspAssignedTargetingOptionDetailsSchema,
            v.description(
              'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
            ),
          ),
        ),
        categoryDetails: v.optional(
          v.pipe(
            CategoryAssignedTargetingOptionDetailsSchema,
            v.description(
              'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
            ),
          ),
        ),
        channelDetails: v.optional(
          v.pipe(
            ChannelAssignedTargetingOptionDetailsSchema,
            v.description(
              'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
            ),
          ),
        ),
        contentDurationDetails: v.optional(
          v.pipe(
            ContentDurationAssignedTargetingOptionDetailsSchema,
            v.description(
              'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
            ),
          ),
        ),
        contentGenreDetails: v.optional(
          v.pipe(
            ContentGenreAssignedTargetingOptionDetailsSchema,
            v.description(
              'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
            ),
          ),
        ),
        contentInstreamPositionDetails: v.optional(
          v.pipe(
            ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
            v.description(
              'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
            ),
          ),
        ),
        contentOutstreamPositionDetails: v.optional(
          v.pipe(
            ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
            v.description(
              'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
            ),
          ),
        ),
        contentStreamTypeDetails: v.optional(
          v.pipe(
            ContentStreamTypeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
            ),
          ),
        ),
        dayAndTimeDetails: v.optional(
          v.pipe(
            DayAndTimeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
            ),
          ),
        ),
        deviceMakeModelDetails: v.optional(
          v.pipe(
            DeviceMakeModelAssignedTargetingOptionDetailsSchema,
            v.description(
              'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
            ),
          ),
        ),
        deviceTypeDetails: v.optional(
          v.pipe(
            DeviceTypeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
            ),
          ),
        ),
        digitalContentLabelExclusionDetails: v.optional(
          v.pipe(
            DigitalContentLabelAssignedTargetingOptionDetailsSchema,
            v.description(
              "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
            ),
          ),
        ),
        environmentDetails: v.optional(
          v.pipe(
            EnvironmentAssignedTargetingOptionDetailsSchema,
            v.description(
              'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
            ),
          ),
        ),
        exchangeDetails: v.optional(
          v.pipe(
            ExchangeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
            ),
          ),
        ),
        genderDetails: v.optional(
          v.pipe(
            GenderAssignedTargetingOptionDetailsSchema,
            v.description(
              'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
            ),
          ),
        ),
        geoRegionDetails: v.optional(
          v.pipe(
            GeoRegionAssignedTargetingOptionDetailsSchema,
            v.description(
              'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
            ),
          ),
        ),
        householdIncomeDetails: v.optional(
          v.pipe(
            HouseholdIncomeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
            ),
          ),
        ),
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
        inventorySourceDetails: v.optional(
          v.pipe(
            InventorySourceAssignedTargetingOptionDetailsSchema,
            v.description(
              'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
            ),
          ),
        ),
        inventorySourceGroupDetails: v.optional(
          v.pipe(
            InventorySourceGroupAssignedTargetingOptionDetailsSchema,
            v.description(
              'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
            ),
          ),
        ),
        keywordDetails: v.optional(
          v.pipe(
            KeywordAssignedTargetingOptionDetailsSchema,
            v.description(
              'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
            ),
          ),
        ),
        languageDetails: v.optional(
          v.pipe(
            LanguageAssignedTargetingOptionDetailsSchema,
            v.description(
              'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name for this assigned targeting option.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        nativeContentPositionDetails: v.optional(
          v.pipe(
            NativeContentPositionAssignedTargetingOptionDetailsSchema,
            v.description(
              'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
            ),
          ),
        ),
        negativeKeywordListDetails: v.optional(
          v.pipe(
            NegativeKeywordListAssignedTargetingOptionDetailsSchema,
            v.description(
              'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
            ),
          ),
        ),
        omidDetails: v.optional(
          v.pipe(
            OmidAssignedTargetingOptionDetailsSchema,
            v.description(
              'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
            ),
          ),
        ),
        onScreenPositionDetails: v.optional(
          v.pipe(
            OnScreenPositionAssignedTargetingOptionDetailsSchema,
            v.description(
              'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
            ),
          ),
        ),
        operatingSystemDetails: v.optional(
          v.pipe(
            OperatingSystemAssignedTargetingOptionDetailsSchema,
            v.description(
              'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
            ),
          ),
        ),
        parentalStatusDetails: v.optional(
          v.pipe(
            ParentalStatusAssignedTargetingOptionDetailsSchema,
            v.description(
              'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
            ),
          ),
        ),
        poiDetails: v.optional(
          v.pipe(
            PoiAssignedTargetingOptionDetailsSchema,
            v.description(
              'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
            ),
          ),
        ),
        proximityLocationListDetails: v.optional(
          v.pipe(
            ProximityLocationListAssignedTargetingOptionDetailsSchema,
            v.description(
              'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
            ),
          ),
        ),
        regionalLocationListDetails: v.optional(
          v.pipe(
            RegionalLocationListAssignedTargetingOptionDetailsSchema,
            v.description(
              'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
            ),
          ),
        ),
        sensitiveCategoryExclusionDetails: v.optional(
          v.pipe(
            SensitiveCategoryAssignedTargetingOptionDetailsSchema,
            v.description(
              "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
            ),
          ),
        ),
        sessionPositionDetails: v.optional(
          v.pipe(
            SessionPositionAssignedTargetingOptionDetailsSchema,
            v.description(
              'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
            ),
          ),
        ),
        subExchangeDetails: v.optional(
          v.pipe(
            SubExchangeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
            ),
          ),
        ),
        thirdPartyVerifierDetails: v.optional(
          v.pipe(
            ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
            v.description(
              'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
            ),
          ),
        ),
        urlDetails: v.optional(
          v.pipe(
            UrlAssignedTargetingOptionDetailsSchema,
            v.description(
              'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
            ),
          ),
        ),
        userRewardedContentDetails: v.optional(
          v.pipe(
            UserRewardedContentAssignedTargetingOptionDetailsSchema,
            v.description(
              'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
            ),
          ),
        ),
        videoPlayerSizeDetails: v.optional(
          v.pipe(
            VideoPlayerSizeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
            ),
          ),
        ),
        viewabilityDetails: v.optional(
          v.pipe(
            ViewabilityAssignedTargetingOptionDetailsSchema,
            v.description(
              'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
            ),
          ),
        ),
        youtubeChannelDetails: v.optional(
          v.pipe(
            YoutubeChannelAssignedTargetingOptionDetailsSchema,
            v.description(
              'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
            ),
          ),
        ),
        youtubeVideoDetails: v.optional(
          v.pipe(
            YoutubeVideoAssignedTargetingOptionDetailsSchema,
            v.description(
              'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
            ),
          ),
        ),
      }),
    )
    .output(AssignedTargetingOptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupAds: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListYoutubeAdGroupAdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        youtubeAdGroupAdId: v.string(),
      }),
    )
    .output(YoutubeAdGroupAdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroups: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListYoutubeAdGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        youtubeAdGroupId: v.string(),
      }),
    )
    .output(YoutubeAdGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
          filter: v.optional(v.string()),
          orderBy: v.optional(v.string()),
          pageSize: v.optional(v.pipe(v.number(), v.integer())),
          pageToken: v.optional(v.string()),
        }),
      )
      .output(ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        youtubeAdGroupIds: v.optional(v.array(v.string())),
      }),
    )
    .output(BulkListAdGroupAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdAudit: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        readMask: v.optional(v.string()),
      }),
    )
    .output(AuditAdvertiserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdEditAssignedTargetingOptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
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
    .output(BulkEditAdvertiserAssignedTargetingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdListAssignedTargetingOptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        advertiserId: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(BulkListAdvertiserAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CombinedAudiences: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          partnerId: v.string(),
        }),
      ),
    )
    .output(ListCombinedAudiencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CombinedAudiencesCombinedAudienceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        combinedAudienceId: v.string(),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(CombinedAudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithms: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          partnerId: v.string(),
        }),
      ),
    )
    .output(ListCustomBiddingAlgorithmsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomBiddingAlgorithms: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.pipe(
            v.string(),
            v.description(
              'Immutable. The unique ID of the advertiser that owns the custom bidding algorithm.',
            ),
          ),
          customBiddingAlgorithmId: v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the custom bidding algorithm. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
          customBiddingAlgorithmType: v.pipe(
            v.picklist([
              'CUSTOM_BIDDING_ALGORITHM_TYPE_UNSPECIFIED',
              'SCRIPT_BASED',
              'ADS_DATA_HUB_BASED',
              'GOAL_BUILDER_BASED',
            ]),
            v.description('Required. Immutable. The type of custom bidding algorithm.'),
          ),
          displayName: v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the custom bidding algorithm. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
          entityStatus: v.pipe(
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
          modelDetails: v.pipe(
            v.array(CustomBiddingModelDetailsSchema),
            v.description(
              'Output only. The details of custom bidding models for each advertiser who has access. This field may only include the details of the queried advertiser if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
            ),
            v.metadata({ readOnly: true }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Output only. The resource name of the custom bidding algorithm.'),
            v.metadata({ readOnly: true }),
          ),
          partnerId: v.pipe(
            v.string(),
            v.description(
              'Immutable. The unique ID of the partner that owns the custom bidding algorithm.',
            ),
          ),
          sharedAdvertiserIds: v.pipe(
            v.array(v.string()),
            v.description(
              'The IDs of the advertisers who have access to this algorithm. If advertiser_id is set, this field will only consist of that value. This field will not be set if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
            ),
          ),
        }),
      ),
    )
    .output(CustomBiddingAlgorithmSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customBiddingAlgorithmId: v.string(),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(CustomBiddingAlgorithmSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customBiddingAlgorithmId: v.string(),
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
    .output(CustomBiddingAlgorithmSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customBiddingAlgorithmId: v.string(),
        advertiserId: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListCustomBiddingScriptsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customBiddingAlgorithmId: v.string(),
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
        script: v.optional(
          v.pipe(
            CustomBiddingScriptRefSchema,
            v.description('The reference to the uploaded script file.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACCEPTED', 'REJECTED', 'PENDING']),
            v.description('Output only. The state of the custom bidding script.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CustomBiddingScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customBiddingAlgorithmId: v.string(),
        customBiddingScriptId: v.string(),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(CustomBiddingScriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdUploadScript: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customBiddingAlgorithmId: v.string(),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(CustomBiddingScriptRefSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomLists: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListCustomListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomListsCustomListId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customListId: v.string(),
        advertiserId: v.optional(v.string()),
      }),
    )
    .output(CustomListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FirstAndThirdPartyAudiences: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          partnerId: v.string(),
        }),
      ),
    )
    .output(ListFirstAndThirdPartyAudiencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FirstAndThirdPartyAudiences: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.string(),
          activeDisplayAudienceSize: v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated audience size for the Display network in the past month. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
          appId: v.pipe(
            v.string(),
            v.description(
              'The app_id matches with the type of the mobile_device_ids being uploaded. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
            ),
          ),
          audienceSource: v.pipe(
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
          audienceType: v.pipe(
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
          contactInfoList: v.pipe(
            ContactInfoListSchema,
            v.description(
              'Input only. A list of contact information to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_CONTACT_INFO`',
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              'The user-provided description of the audience. Only applicable to first party audiences.',
            ),
          ),
          displayAudienceSize: v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated audience size for the Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
          displayDesktopAudienceSize: v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated desktop audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
          displayMobileAppAudienceSize: v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated mobile app audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
          displayMobileWebAudienceSize: v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated mobile web audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
          displayName: v.pipe(
            v.string(),
            v.description('The display name of the first and third party audience.'),
          ),
          firstAndThirdPartyAudienceId: v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the first and third party audience. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
          firstAndThirdPartyAudienceType: v.pipe(
            v.picklist([
              'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_UNSPECIFIED',
              'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_FIRST_PARTY',
              'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_THIRD_PARTY',
            ]),
            v.description('Whether the audience is a first or third party audience.'),
          ),
          gmailAudienceSize: v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated audience size for Gmail network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
          membershipDurationDays: v.pipe(
            v.string(),
            v.description(
              'The duration in days that an entry remains in the audience after the qualifying event. If the audience has no expiration, set the value of this field to 10000. Otherwise, the set value must be greater than 0 and less than or equal to 540. Only applicable to first party audiences. This field is required if one of the following audience_type is used: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
            ),
          ),
          mobileDeviceIdList: v.pipe(
            MobileDeviceIdListSchema,
            v.description(
              'Input only. A list of mobile device IDs to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('Output only. The resource name of the first and third party audience.'),
            v.metadata({ readOnly: true }),
          ),
          youtubeAudienceSize: v.pipe(
            v.string(),
            v.description(
              'Output only. The estimated audience size for YouTube network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(FirstAndThirdPartyAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        firstAndThirdPartyAudienceId: v.string(),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(FirstAndThirdPartyAudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        firstAndThirdPartyAudienceId: v.string(),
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
        contactInfoList: v.optional(
          v.pipe(
            ContactInfoListSchema,
            v.description(
              'Input only. A list of contact information to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_CONTACT_INFO`',
            ),
          ),
        ),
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
        mobileDeviceIdList: v.optional(
          v.pipe(
            MobileDeviceIdListSchema,
            v.description(
              'Input only. A list of mobile device IDs to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
            ),
          ),
        ),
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
    .output(FirstAndThirdPartyAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdEditCustomerMatchMembers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        firstAndThirdPartyAudienceId: v.string(),
        addedContactInfoList: v.optional(
          v.pipe(
            ContactInfoListSchema,
            v.description(
              'Input only. A list of contact information to define the members to be added.',
            ),
          ),
        ),
        addedMobileDeviceIdList: v.optional(
          v.pipe(
            MobileDeviceIdListSchema,
            v.description(
              'Input only. A list of mobile device IDs to define the members to be added.',
            ),
          ),
        ),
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
    .output(EditCustomerMatchMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FloodlightGroupsFloodlightGroupId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        floodlightGroupId: v.string(),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(FloodlightGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GoogleAudiences: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          partnerId: v.string(),
        }),
      ),
    )
    .output(ListGoogleAudiencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GoogleAudiencesGoogleAudienceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        googleAudienceId: v.string(),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(GoogleAudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GuaranteedOrders: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          partnerId: v.string(),
        }),
      ),
    )
    .output(ListGuaranteedOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GuaranteedOrders: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.string(),
          partnerId: v.string(),
          defaultAdvertiserId: v.pipe(
            v.string(),
            v.description(
              'Output only. The ID of default advertiser of the guaranteed order. The default advertiser is either the read_write_advertiser_id or, if that is not set, the first advertiser listed in read_advertiser_ids. Otherwise, there is no default advertiser.',
            ),
            v.metadata({ readOnly: true }),
          ),
          defaultCampaignId: v.pipe(
            v.string(),
            v.description(
              'The ID of the default campaign that is assigned to the guaranteed order. The default campaign must belong to the default advertiser.',
            ),
          ),
          displayName: v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
          exchange: v.pipe(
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
          guaranteedOrderId: v.pipe(
            v.string(),
            v.description(
              'Output only. The unique identifier of the guaranteed order. The guaranteed order IDs have the format `{exchange}-{legacy_guaranteed_order_id}`.',
            ),
            v.metadata({ readOnly: true }),
          ),
          legacyGuaranteedOrderId: v.pipe(
            v.string(),
            v.description(
              'Output only. The legacy ID of the guaranteed order. Assigned by the original exchange. The legacy ID is unique within one exchange, but is not guaranteed to be unique across all guaranteed orders. This ID is used in SDF and UI.',
            ),
            v.metadata({ readOnly: true }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Output only. The resource name of the guaranteed order.'),
            v.metadata({ readOnly: true }),
          ),
          publisherName: v.pipe(
            v.string(),
            v.description(
              'Required. The publisher name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
          readAccessInherited: v.pipe(
            v.boolean(),
            v.description(
              'Whether all advertisers of read_write_partner_id have read access to the guaranteed order. Only applicable if read_write_partner_id is set. If True, overrides read_advertiser_ids.',
            ),
          ),
          readAdvertiserIds: v.pipe(
            v.array(v.string()),
            v.description(
              'The IDs of advertisers with read access to the guaranteed order. This field must not include the advertiser assigned to read_write_advertiser_id if it is set. All advertisers in this field must belong to read_write_partner_id or the same partner as read_write_advertiser_id.',
            ),
          ),
          readWriteAdvertiserId: v.pipe(
            v.string(),
            v.description(
              'The advertiser with read/write access to the guaranteed order. This is also the default advertiser of the guaranteed order.',
            ),
          ),
          readWritePartnerId: v.pipe(
            v.string(),
            v.description('The partner with read/write access to the guaranteed order.'),
          ),
          status: v.pipe(
            GuaranteedOrderStatusSchema,
            v.description('The status settings of the guaranteed order.'),
          ),
          updateTime: v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(GuaranteedOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GuaranteedOrdersGuaranteedOrderId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        guaranteedOrderId: v.string(),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(GuaranteedOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2GuaranteedOrdersGuaranteedOrderId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        guaranteedOrderId: v.string(),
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
        status: v.optional(
          v.pipe(
            GuaranteedOrderStatusSchema,
            v.description('The status settings of the guaranteed order.'),
          ),
        ),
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
    .output(GuaranteedOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GuaranteedOrdersGuaranteedOrderIdEditGuaranteedOrderReadAccessors: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        guaranteedOrderId: v.string(),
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
    .output(EditGuaranteedOrderReadAccessorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySourceGroups: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          partnerId: v.string(),
        }),
      ),
    )
    .output(ListInventorySourceGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventorySourceGroups: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.string(),
          partnerId: v.string(),
          displayName: v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the inventory source group. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
          inventorySourceGroupId: v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the inventory source group. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Output only. The resource name of the inventory source group.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(InventorySourceGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySourceGroupsInventorySourceGroupId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        inventorySourceGroupId: v.string(),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(InventorySourceGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InventorySourceGroupsInventorySourceGroupId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        inventorySourceGroupId: v.string(),
        advertiserId: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySources: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        inventorySourceGroupId: v.string(),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(ListAssignedInventorySourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySources: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        inventorySourceGroupId: v.string(),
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
    .output(AssignedInventorySourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          inventorySourceGroupId: v.string(),
          assignedInventorySourceId: v.string(),
          advertiserId: v.optional(v.string()),
          partnerId: v.optional(v.string()),
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEdit: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        inventorySourceGroupId: v.string(),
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
    .output(BulkEditAssignedInventorySourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySources: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          partnerId: v.string(),
        }),
      ),
    )
    .output(ListInventorySourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventorySources: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.string(),
          partnerId: v.string(),
          commitment: v.pipe(
            v.picklist([
              'INVENTORY_SOURCE_COMMITMENT_UNSPECIFIED',
              'INVENTORY_SOURCE_COMMITMENT_GUARANTEED',
              'INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED',
            ]),
            v.description(
              'Whether the inventory source has a guaranteed or non-guaranteed delivery.',
            ),
          ),
          creativeConfigs: v.pipe(
            v.array(CreativeConfigSchema),
            v.description(
              'The creative requirements of the inventory source. Not applicable for auction packages.',
            ),
          ),
          dealId: v.pipe(
            v.string(),
            v.description(
              'The ID in the exchange space that uniquely identifies the inventory source. Must be unique across buyers within each exchange but not necessarily unique across exchanges.',
            ),
          ),
          deliveryMethod: v.pipe(
            v.picklist([
              'INVENTORY_SOURCE_DELIVERY_METHOD_UNSPECIFIED',
              'INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC',
              'INVENTORY_SOURCE_DELIVERY_METHOD_TAG',
            ]),
            v.description(
              'The delivery method of the inventory source. * For non-guaranteed inventory sources, the only acceptable value is `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`. * For guaranteed inventory sources, acceptable values are `INVENTORY_SOURCE_DELIVERY_METHOD_TAG` and `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`.',
            ),
          ),
          displayName: v.pipe(
            v.string(),
            v.description(
              'The display name of the inventory source. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
          exchange: v.pipe(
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
          guaranteedOrderId: v.pipe(
            v.string(),
            v.description(
              'Immutable. The ID of the guaranteed order that this inventory source belongs to. Only applicable when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`.',
            ),
          ),
          inventorySourceId: v.pipe(
            v.string(),
            v.description(
              'Output only. The unique ID of the inventory source. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
          inventorySourceProductType: v.pipe(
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
          inventorySourceType: v.pipe(
            v.picklist([
              'INVENTORY_SOURCE_TYPE_UNSPECIFIED',
              'INVENTORY_SOURCE_TYPE_PRIVATE',
              'INVENTORY_SOURCE_TYPE_AUCTION_PACKAGE',
            ]),
            v.description('Denotes the type of the inventory source.'),
          ),
          name: v.pipe(
            v.string(),
            v.description('Output only. The resource name of the inventory source.'),
            v.metadata({ readOnly: true }),
          ),
          publisherName: v.pipe(
            v.string(),
            v.description('The publisher/seller name of the inventory source.'),
          ),
          rateDetails: v.pipe(
            RateDetailsSchema,
            v.description('Required. The rate details of the inventory source.'),
          ),
          readAdvertiserIds: v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. The IDs of advertisers with read-only access to the inventory source.',
            ),
            v.metadata({ readOnly: true }),
          ),
          readPartnerIds: v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
            ),
            v.metadata({ readOnly: true }),
          ),
          readWriteAccessors: v.pipe(
            InventorySourceAccessorsSchema,
            v.description(
              'The partner or advertisers that have read/write access to the inventory source. Output only when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`, in which case the read/write accessors are inherited from the parent guaranteed order. Required when commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED`. If commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED` and a partner is set in this field, all advertisers under this partner will automatically have read-only access to the inventory source. These advertisers will not be included in read_advertiser_ids.',
            ),
          ),
          status: v.pipe(
            InventorySourceStatusSchema,
            v.description('The status settings of the inventory source.'),
          ),
          subSitePropertyId: v.pipe(
            v.string(),
            v.description(
              'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
            ),
          ),
          timeRange: v.pipe(
            TimeRangeSchema,
            v.description('The time range when this inventory source starts and stops serving.'),
          ),
          updateTime: v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(InventorySourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySourcesInventorySourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        inventorySourceId: v.string(),
        partnerId: v.optional(v.string()),
      }),
    )
    .output(InventorySourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2InventorySourcesInventorySourceId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        inventorySourceId: v.string(),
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
        rateDetails: v.optional(
          v.pipe(
            RateDetailsSchema,
            v.description('Required. The rate details of the inventory source.'),
          ),
        ),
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
        readWriteAccessors: v.optional(
          v.pipe(
            InventorySourceAccessorsSchema,
            v.description(
              'The partner or advertisers that have read/write access to the inventory source. Output only when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`, in which case the read/write accessors are inherited from the parent guaranteed order. Required when commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED`. If commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED` and a partner is set in this field, all advertisers under this partner will automatically have read-only access to the inventory source. These advertisers will not be included in read_advertiser_ids.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            InventorySourceStatusSchema,
            v.description('The status settings of the inventory source.'),
          ),
        ),
        subSitePropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
            ),
          ),
        ),
        timeRange: v.optional(
          v.pipe(
            TimeRangeSchema,
            v.description('The time range when this inventory source starts and stops serving.'),
          ),
        ),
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
    .output(InventorySourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventorySourcesInventorySourceIdEditInventorySourceReadWriteAccessors: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        inventorySourceId: v.string(),
        advertisersUpdate: v.optional(
          v.pipe(
            EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema,
            v.description(
              'The advertisers to add or remove from the list of advertisers that have read/write access to the inventory source. This change will remove an existing partner read/write accessor.',
            ),
          ),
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
    .output(InventorySourceAccessorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Partners: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListPartnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.string(),
      }),
    )
    .output(PartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerIdChannels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.string(),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PartnersPartnerIdChannels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.string(),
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
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PartnersPartnerIdChannelsChannelId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.string(),
        channelId: v.string(),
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
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerIdChannelsChannelIdSites: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.string(),
        channelId: v.string(),
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListSitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.string(),
        channelId: v.string(),
        urlOrAppId: v.string(),
        advertiserId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PartnersPartnerIdChannelsChannelIdSitesBulkEdit: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.string(),
        channelId: v.string(),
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
    .output(BulkEditSitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PartnersPartnerIdChannelsChannelIdSitesReplace: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.string(),
        channelId: v.string(),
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
    .output(ReplaceSitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListPartnerAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        ageRangeDetails: v.optional(
          v.pipe(
            AgeRangeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
            ),
          ),
        ),
        appCategoryDetails: v.optional(
          v.pipe(
            AppCategoryAssignedTargetingOptionDetailsSchema,
            v.description(
              'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
            ),
          ),
        ),
        appDetails: v.optional(
          v.pipe(
            AppAssignedTargetingOptionDetailsSchema,
            v.description(
              'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
            ),
          ),
        ),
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
        audienceGroupDetails: v.optional(
          v.pipe(
            AudienceGroupAssignedTargetingOptionDetailsSchema,
            v.description(
              'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
            ),
          ),
        ),
        audioContentTypeDetails: v.optional(
          v.pipe(
            AudioContentTypeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
            ),
          ),
        ),
        authorizedSellerStatusDetails: v.optional(
          v.pipe(
            AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema,
            v.description(
              "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
            ),
          ),
        ),
        browserDetails: v.optional(
          v.pipe(
            BrowserAssignedTargetingOptionDetailsSchema,
            v.description(
              'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
            ),
          ),
        ),
        businessChainDetails: v.optional(
          v.pipe(
            BusinessChainAssignedTargetingOptionDetailsSchema,
            v.description(
              'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
            ),
          ),
        ),
        carrierAndIspDetails: v.optional(
          v.pipe(
            CarrierAndIspAssignedTargetingOptionDetailsSchema,
            v.description(
              'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
            ),
          ),
        ),
        categoryDetails: v.optional(
          v.pipe(
            CategoryAssignedTargetingOptionDetailsSchema,
            v.description(
              'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
            ),
          ),
        ),
        channelDetails: v.optional(
          v.pipe(
            ChannelAssignedTargetingOptionDetailsSchema,
            v.description(
              'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
            ),
          ),
        ),
        contentDurationDetails: v.optional(
          v.pipe(
            ContentDurationAssignedTargetingOptionDetailsSchema,
            v.description(
              'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
            ),
          ),
        ),
        contentGenreDetails: v.optional(
          v.pipe(
            ContentGenreAssignedTargetingOptionDetailsSchema,
            v.description(
              'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
            ),
          ),
        ),
        contentInstreamPositionDetails: v.optional(
          v.pipe(
            ContentInstreamPositionAssignedTargetingOptionDetailsSchema,
            v.description(
              'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
            ),
          ),
        ),
        contentOutstreamPositionDetails: v.optional(
          v.pipe(
            ContentOutstreamPositionAssignedTargetingOptionDetailsSchema,
            v.description(
              'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
            ),
          ),
        ),
        contentStreamTypeDetails: v.optional(
          v.pipe(
            ContentStreamTypeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
            ),
          ),
        ),
        dayAndTimeDetails: v.optional(
          v.pipe(
            DayAndTimeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
            ),
          ),
        ),
        deviceMakeModelDetails: v.optional(
          v.pipe(
            DeviceMakeModelAssignedTargetingOptionDetailsSchema,
            v.description(
              'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
            ),
          ),
        ),
        deviceTypeDetails: v.optional(
          v.pipe(
            DeviceTypeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
            ),
          ),
        ),
        digitalContentLabelExclusionDetails: v.optional(
          v.pipe(
            DigitalContentLabelAssignedTargetingOptionDetailsSchema,
            v.description(
              "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
            ),
          ),
        ),
        environmentDetails: v.optional(
          v.pipe(
            EnvironmentAssignedTargetingOptionDetailsSchema,
            v.description(
              'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
            ),
          ),
        ),
        exchangeDetails: v.optional(
          v.pipe(
            ExchangeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
            ),
          ),
        ),
        genderDetails: v.optional(
          v.pipe(
            GenderAssignedTargetingOptionDetailsSchema,
            v.description(
              'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
            ),
          ),
        ),
        geoRegionDetails: v.optional(
          v.pipe(
            GeoRegionAssignedTargetingOptionDetailsSchema,
            v.description(
              'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
            ),
          ),
        ),
        householdIncomeDetails: v.optional(
          v.pipe(
            HouseholdIncomeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
            ),
          ),
        ),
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
        inventorySourceDetails: v.optional(
          v.pipe(
            InventorySourceAssignedTargetingOptionDetailsSchema,
            v.description(
              'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
            ),
          ),
        ),
        inventorySourceGroupDetails: v.optional(
          v.pipe(
            InventorySourceGroupAssignedTargetingOptionDetailsSchema,
            v.description(
              'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
            ),
          ),
        ),
        keywordDetails: v.optional(
          v.pipe(
            KeywordAssignedTargetingOptionDetailsSchema,
            v.description(
              'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
            ),
          ),
        ),
        languageDetails: v.optional(
          v.pipe(
            LanguageAssignedTargetingOptionDetailsSchema,
            v.description(
              'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name for this assigned targeting option.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        nativeContentPositionDetails: v.optional(
          v.pipe(
            NativeContentPositionAssignedTargetingOptionDetailsSchema,
            v.description(
              'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
            ),
          ),
        ),
        negativeKeywordListDetails: v.optional(
          v.pipe(
            NegativeKeywordListAssignedTargetingOptionDetailsSchema,
            v.description(
              'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
            ),
          ),
        ),
        omidDetails: v.optional(
          v.pipe(
            OmidAssignedTargetingOptionDetailsSchema,
            v.description(
              'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
            ),
          ),
        ),
        onScreenPositionDetails: v.optional(
          v.pipe(
            OnScreenPositionAssignedTargetingOptionDetailsSchema,
            v.description(
              'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
            ),
          ),
        ),
        operatingSystemDetails: v.optional(
          v.pipe(
            OperatingSystemAssignedTargetingOptionDetailsSchema,
            v.description(
              'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
            ),
          ),
        ),
        parentalStatusDetails: v.optional(
          v.pipe(
            ParentalStatusAssignedTargetingOptionDetailsSchema,
            v.description(
              'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
            ),
          ),
        ),
        poiDetails: v.optional(
          v.pipe(
            PoiAssignedTargetingOptionDetailsSchema,
            v.description(
              'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
            ),
          ),
        ),
        proximityLocationListDetails: v.optional(
          v.pipe(
            ProximityLocationListAssignedTargetingOptionDetailsSchema,
            v.description(
              'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
            ),
          ),
        ),
        regionalLocationListDetails: v.optional(
          v.pipe(
            RegionalLocationListAssignedTargetingOptionDetailsSchema,
            v.description(
              'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
            ),
          ),
        ),
        sensitiveCategoryExclusionDetails: v.optional(
          v.pipe(
            SensitiveCategoryAssignedTargetingOptionDetailsSchema,
            v.description(
              "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
            ),
          ),
        ),
        sessionPositionDetails: v.optional(
          v.pipe(
            SessionPositionAssignedTargetingOptionDetailsSchema,
            v.description(
              'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
            ),
          ),
        ),
        subExchangeDetails: v.optional(
          v.pipe(
            SubExchangeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
            ),
          ),
        ),
        thirdPartyVerifierDetails: v.optional(
          v.pipe(
            ThirdPartyVerifierAssignedTargetingOptionDetailsSchema,
            v.description(
              'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
            ),
          ),
        ),
        urlDetails: v.optional(
          v.pipe(
            UrlAssignedTargetingOptionDetailsSchema,
            v.description(
              'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
            ),
          ),
        ),
        userRewardedContentDetails: v.optional(
          v.pipe(
            UserRewardedContentAssignedTargetingOptionDetailsSchema,
            v.description(
              'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
            ),
          ),
        ),
        videoPlayerSizeDetails: v.optional(
          v.pipe(
            VideoPlayerSizeAssignedTargetingOptionDetailsSchema,
            v.description(
              'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
            ),
          ),
        ),
        viewabilityDetails: v.optional(
          v.pipe(
            ViewabilityAssignedTargetingOptionDetailsSchema,
            v.description(
              'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
            ),
          ),
        ),
        youtubeChannelDetails: v.optional(
          v.pipe(
            YoutubeChannelAssignedTargetingOptionDetailsSchema,
            v.description(
              'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
            ),
          ),
        ),
        youtubeVideoDetails: v.optional(
          v.pipe(
            YoutubeVideoAssignedTargetingOptionDetailsSchema,
            v.description(
              'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
            ),
          ),
        ),
      }),
    )
    .output(AssignedTargetingOptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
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
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2PartnersPartnerIdEditAssignedTargetingOptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        partnerId: v.string(),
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
    .output(BulkEditPartnerAssignedTargetingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Sdfdownloadtasks: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          advertiserId: v.pipe(
            v.string(),
            v.description('The ID of the advertiser to download SDF for.'),
          ),
          idFilter: v.pipe(
            IdFilterSchema,
            v.description('Filters on entities by their entity IDs.'),
          ),
          inventorySourceFilter: v.pipe(
            InventorySourceFilterSchema,
            v.description('Filters on Inventory Sources by their IDs.'),
          ),
          parentEntityFilter: v.pipe(
            ParentEntityFilterSchema,
            v.description(
              'Filters on selected file types. The entities in each file are filtered by a chosen set of filter entities. The filter entities must be the same type as, or a parent type of, the selected file types.',
            ),
          ),
          partnerId: v.pipe(
            v.string(),
            v.description('The ID of the partner to download SDF for.'),
          ),
          version: v.pipe(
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
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TargetingTypesTargetingTypeTargetingOptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        advertiserId: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        advertiserId: v.optional(v.string()),
      }),
    )
    .output(TargetingOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TargetingTypesTargetingTypeTargetingOptionsSearch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        advertiserId: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The Advertiser this request is being made in the context of.'),
          ),
        ),
        businessChainSearchTerms: v.optional(
          v.pipe(
            BusinessChainSearchTermsSchema,
            v.description(
              'Search terms for Business Chain targeting options. Can only be used when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
            ),
          ),
        ),
        geoRegionSearchTerms: v.optional(
          v.pipe(
            GeoRegionSearchTermsSchema,
            v.description(
              'Search terms for geo region targeting options. Can only be used when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
            ),
          ),
        ),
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
        poiSearchTerms: v.optional(
          v.pipe(
            PoiSearchTermsSchema,
            v.description(
              'Search terms for POI targeting options. Can only be used when targeting_type is `TARGETING_TYPE_POI`.',
            ),
          ),
        ),
      }),
    )
    .output(SearchTargetingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Users: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Users: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          assignedUserRoles: v.pipe(
            v.array(AssignedUserRoleSchema),
            v.description(
              'The assigned user roles. Required in CreateUser. Output only in UpdateUser. Can only be updated through BulkEditAssignedUserRoles.',
            ),
          ),
          displayName: v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the user. Must be UTF-8 encoded with a maximum size of 240 bytes.',
            ),
          ),
          email: v.pipe(
            v.string(),
            v.description('Required. Immutable. The email address used to identify the user.'),
          ),
          name: v.pipe(
            v.string(),
            v.description('Output only. The resource name of the user.'),
            v.metadata({ readOnly: true }),
          ),
          userId: v.pipe(
            v.string(),
            v.description('Output only. The unique ID of the user. Assigned by the system.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UsersUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userId: v.string(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UsersUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2UsersUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userId: v.string(),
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
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdBulkEditAssignedUserRoles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userId: v.string(),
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
    .output(BulkEditAssignedUserRolesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
