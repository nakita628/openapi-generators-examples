import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(ListAdvertisersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Advertisers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        adServerConfig: AdvertiserAdServerConfigSchema.meta({
          description: 'Required. Immutable. Ad server related settings of the advertiser.',
        }).exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description: 'Output only. The unique ID of the advertiser. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        billingConfig: AdvertiserBillingConfigSchema.meta({
          description: 'Billing related settings of the advertiser.',
        }).exactOptional(),
        creativeConfig: AdvertiserCreativeConfigSchema.meta({
          description: 'Required. Creative related settings of the advertiser.',
        }).exactOptional(),
        dataAccessConfig: AdvertiserDataAccessConfigSchema.meta({
          description: 'Settings that control how advertiser data may be accessed.',
        }).exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the advertiser. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        entityStatus: z
          .enum([
            'ENTITY_STATUS_UNSPECIFIED',
            'ENTITY_STATUS_ACTIVE',
            'ENTITY_STATUS_ARCHIVED',
            'ENTITY_STATUS_DRAFT',
            'ENTITY_STATUS_PAUSED',
            'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
          ])
          .meta({
            description:
              'Required. Controls whether or not insertion orders and line items of the advertiser can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_PAUSED` and `ENTITY_STATUS_SCHEDULED_FOR_DELETION`. * If set to `ENTITY_STATUS_SCHEDULED_FOR_DELETION`, the advertiser will be deleted 30 days from when it was first scheduled for deletion.',
          })
          .exactOptional(),
        generalConfig: AdvertiserGeneralConfigSchema.meta({
          description: 'Required. General settings of the advertiser.',
        }).exactOptional(),
        integrationDetails: IntegrationDetailsSchema.meta({
          description:
            'Integration details of the advertiser. Only integrationCode is currently applicable to advertiser. Other fields of IntegrationDetails are not supported and will be ignored if provided.',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the advertiser.',
            readOnly: true,
          })
          .exactOptional(),
        partnerId: z
          .string()
          .meta({
            description:
              'Required. Immutable. The unique ID of the partner that the advertiser belongs to.',
          })
          .exactOptional(),
        prismaEnabled: z
          .boolean()
          .meta({
            description:
              'Whether integration with Mediaocean (Prisma) is enabled. By enabling this, you agree to the following: On behalf of my company, I authorize Mediaocean (Prisma) to send budget segment plans to Google, and I authorize Google to send corresponding reporting and invoices from DV360 to Mediaocean for the purposes of budget planning, billing, and reconciliation for this advertiser.',
          })
          .exactOptional(),
        servingConfig: AdvertiserTargetingConfigSchema.meta({
          description: 'Targeting settings related to ad serving of the advertiser.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the advertiser was last updated. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(AdvertiserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
      }),
    )
    .output(AdvertiserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        updateMask: z.string().exactOptional(),
        adServerConfig: AdvertiserAdServerConfigSchema.meta({
          description: 'Required. Immutable. Ad server related settings of the advertiser.',
        }).exactOptional(),
        billingConfig: AdvertiserBillingConfigSchema.meta({
          description: 'Billing related settings of the advertiser.',
        }).exactOptional(),
        creativeConfig: AdvertiserCreativeConfigSchema.meta({
          description: 'Required. Creative related settings of the advertiser.',
        }).exactOptional(),
        dataAccessConfig: AdvertiserDataAccessConfigSchema.meta({
          description: 'Settings that control how advertiser data may be accessed.',
        }).exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the advertiser. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        entityStatus: z
          .enum([
            'ENTITY_STATUS_UNSPECIFIED',
            'ENTITY_STATUS_ACTIVE',
            'ENTITY_STATUS_ARCHIVED',
            'ENTITY_STATUS_DRAFT',
            'ENTITY_STATUS_PAUSED',
            'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
          ])
          .meta({
            description:
              'Required. Controls whether or not insertion orders and line items of the advertiser can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_PAUSED` and `ENTITY_STATUS_SCHEDULED_FOR_DELETION`. * If set to `ENTITY_STATUS_SCHEDULED_FOR_DELETION`, the advertiser will be deleted 30 days from when it was first scheduled for deletion.',
          })
          .exactOptional(),
        generalConfig: AdvertiserGeneralConfigSchema.meta({
          description: 'Required. General settings of the advertiser.',
        }).exactOptional(),
        integrationDetails: IntegrationDetailsSchema.meta({
          description:
            'Integration details of the advertiser. Only integrationCode is currently applicable to advertiser. Other fields of IntegrationDetails are not supported and will be ignored if provided.',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the advertiser.',
            readOnly: true,
          })
          .exactOptional(),
        partnerId: z
          .string()
          .meta({
            description:
              'Required. Immutable. The unique ID of the partner that the advertiser belongs to.',
          })
          .exactOptional(),
        prismaEnabled: z
          .boolean()
          .meta({
            description:
              'Whether integration with Mediaocean (Prisma) is enabled. By enabling this, you agree to the following: On behalf of my company, I authorize Mediaocean (Prisma) to send budget segment plans to Google, and I authorize Google to send corresponding reporting and invoices from DV360 to Mediaocean for the purposes of budget planning, billing, and reconciliation for this advertiser.',
          })
          .exactOptional(),
        servingConfig: AdvertiserTargetingConfigSchema.meta({
          description: 'Targeting settings related to ad serving of the advertiser.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the advertiser was last updated. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(AdvertiserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdAssets: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
      }),
    )
    .output(CreateAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCampaigns: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCampaignsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdCampaigns: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        campaignBudgets: z
          .array(CampaignBudgetSchema)
          .meta({
            description:
              'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
          })
          .exactOptional(),
        campaignFlight: CampaignFlightSchema.meta({
          description: 'Required. The planned spend and duration of the campaign.',
        }).exactOptional(),
        campaignGoal: CampaignGoalSchema.meta({
          description: 'Required. The goal of the campaign.',
        }).exactOptional(),
        campaignId: z
          .string()
          .meta({
            description: 'Output only. The unique ID of the campaign. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the campaign. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        entityStatus: z
          .enum([
            'ENTITY_STATUS_UNSPECIFIED',
            'ENTITY_STATUS_ACTIVE',
            'ENTITY_STATUS_ARCHIVED',
            'ENTITY_STATUS_DRAFT',
            'ENTITY_STATUS_PAUSED',
            'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
          ])
          .meta({
            description:
              'Required. Controls whether or not the insertion orders under this campaign can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. * For CreateCampaign method, `ENTITY_STATUS_ARCHIVED` is not allowed.',
          })
          .exactOptional(),
        frequencyCap: FrequencyCapSchema.meta({
          description: 'Required. The frequency cap setting of the campaign.',
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the campaign.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the campaign was last updated. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCampaignsCampaignId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        campaignId: z.string(),
      }),
    )
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdCampaignsCampaignId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        campaignId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdCampaignsCampaignId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        campaignId: z.string(),
        updateMask: z.string().exactOptional(),
        campaignBudgets: z
          .array(CampaignBudgetSchema)
          .meta({
            description:
              'The list of budgets available to this campaign. If this field is not set, the campaign uses an unlimited budget.',
          })
          .exactOptional(),
        campaignFlight: CampaignFlightSchema.meta({
          description: 'Required. The planned spend and duration of the campaign.',
        }).exactOptional(),
        campaignGoal: CampaignGoalSchema.meta({
          description: 'Required. The goal of the campaign.',
        }).exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the campaign. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        entityStatus: z
          .enum([
            'ENTITY_STATUS_UNSPECIFIED',
            'ENTITY_STATUS_ACTIVE',
            'ENTITY_STATUS_ARCHIVED',
            'ENTITY_STATUS_DRAFT',
            'ENTITY_STATUS_PAUSED',
            'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
          ])
          .meta({
            description:
              'Required. Controls whether or not the insertion orders under this campaign can spend their budgets and bid on inventory. * Accepted values are `ENTITY_STATUS_ACTIVE`, `ENTITY_STATUS_ARCHIVED`, and `ENTITY_STATUS_PAUSED`. * For CreateCampaign method, `ENTITY_STATUS_ARCHIVED` is not allowed.',
          })
          .exactOptional(),
        frequencyCap: FrequencyCapSchema.meta({
          description: 'Required. The frequency cap setting of the campaign.',
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the campaign.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the campaign was last updated. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          campaignId: z.string(),
          targetingType: z.enum([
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
          filter: z.string().exactOptional(),
          orderBy: z.string().exactOptional(),
          pageSize: z.int().exactOptional(),
          pageToken: z.string().exactOptional(),
        }),
      )
      .output(ListCampaignAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          campaignId: z.string(),
          targetingType: z.enum([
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
          assignedTargetingOptionId: z.string(),
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdListAssignedTargetingOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        campaignId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(BulkListCampaignAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdChannels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdChannels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        partnerId: z.string().exactOptional(),
        channelId: z
          .string()
          .meta({
            description: 'Output only. The unique ID of the channel. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the channel.', readOnly: true })
          .exactOptional(),
        negativelyTargetedLineItemCount: z
          .string()
          .meta({
            description:
              'Output only. Number of line items that are directly targeting this channel negatively.',
            readOnly: true,
          })
          .exactOptional(),
        positivelyTargetedLineItemCount: z
          .string()
          .meta({
            description:
              'Output only. Number of line items that are directly targeting this channel positively.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdChannelsChannelId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        channelId: z.string(),
        partnerId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the channel.', readOnly: true })
          .exactOptional(),
        negativelyTargetedLineItemCount: z
          .string()
          .meta({
            description:
              'Output only. Number of line items that are directly targeting this channel negatively.',
            readOnly: true,
          })
          .exactOptional(),
        positivelyTargetedLineItemCount: z
          .string()
          .meta({
            description:
              'Output only. Number of line items that are directly targeting this channel positively.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdChannelsChannelIdSites: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        channelId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(ListSitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        channelId: z.string(),
        urlOrAppId: z.string(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEdit: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        channelId: z.string(),
        createdSites: z
          .array(SiteSchema)
          .meta({ description: 'The sites to create in batch, specified as a list of Sites.' })
          .exactOptional(),
        deletedSites: z
          .array(z.string())
          .meta({
            description:
              'The sites to delete in batch, specified as a list of site url_or_app_ids.',
          })
          .exactOptional(),
        partnerId: z
          .string()
          .meta({ description: 'The ID of the partner that owns the parent channel.' })
          .exactOptional(),
      }),
    )
    .output(BulkEditSitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplace: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        channelId: z.string(),
        newSites: z
          .array(SiteSchema)
          .meta({
            description:
              'The sites that will replace the existing sites assigned to the channel, specified as a list of Sites.',
          })
          .exactOptional(),
        partnerId: z
          .string()
          .meta({ description: 'The ID of the partner that owns the parent channel.' })
          .exactOptional(),
      }),
    )
    .output(ReplaceSitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCreatives: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCreativesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdCreatives: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        additionalDimensions: z
          .array(DimensionsSchema)
          .meta({
            description:
              'Additional dimensions. Applicable when creative_type is one of: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_LIGHTBOX` * `CREATIVE_TYPE_PUBLISHER_HOSTED` If this field is specified, width_pixels and height_pixels are both required and must be greater than or equal to 0.',
          })
          .exactOptional(),
        appendedTag: z
          .string()
          .meta({
            description: 'Third-party HTML tracking tag to be appended to the creative tag.',
          })
          .exactOptional(),
        assets: z
          .array(AssetAssociationSchema)
          .meta({ description: 'Required. Assets associated to this creative.' })
          .exactOptional(),
        cmPlacementId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the Campaign Manager 360 placement associated with the creative. This field is only applicable for creatives that are synced from Campaign Manager.',
            readOnly: true,
          })
          .exactOptional(),
        cmTrackingAd: CmTrackingAdSchema.meta({
          description:
            'The Campaign Manager 360 tracking ad associated with the creative. Optional for the following creative_type when created by an advertiser that uses both Campaign Manager 360 and third-party ad serving: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` Output only for other cases.',
        }).exactOptional(),
        companionCreativeIds: z
          .array(z.string())
          .meta({
            description:
              "The IDs of companion creatives for a video creative. You can assign existing display creatives (with image or HTML5 assets) to serve surrounding the publisher's video player. Companions display around the video player while the video is playing and remain after the video has completed. Creatives contain additional dimensions can not be companion creatives. This field is only supported for following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`",
          })
          .exactOptional(),
        counterEvents: z
          .array(CounterEventSchema)
          .meta({
            description:
              'Counter events for a rich media creative. Counters track the number of times that a user interacts with any part of a rich media creative in a specified way (mouse-overs, mouse-outs, clicks, taps, data loading, keyboard entries, etc.). Any event that can be captured in the creative can be recorded as a counter. Leave it empty or unset for creatives containing image assets only.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the creative was created. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        creativeAttributes: z
          .array(
            z.enum([
              'CREATIVE_ATTRIBUTE_UNSPECIFIED',
              'CREATIVE_ATTRIBUTE_VAST',
              'CREATIVE_ATTRIBUTE_VPAID_LINEAR',
              'CREATIVE_ATTRIBUTE_VPAID_NON_LINEAR',
            ]),
          )
          .meta({
            description:
              'Output only. A list of attributes of the creative that is generated by the system.',
            readOnly: true,
          })
          .exactOptional(),
        creativeId: z
          .string()
          .meta({
            description: 'Output only. The unique ID of the creative. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        creativeType: z
          .enum([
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
          ])
          .meta({ description: 'Required. Immutable. The type of the creative.' })
          .exactOptional(),
        dimensions: DimensionsSchema.meta({
          description:
            'Required. Primary dimensions of the creative. Applicable to all creative types. The value of width_pixels and height_pixels defaults to `0` when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
        }).exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the creative. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        dynamic: z
          .boolean()
          .meta({
            description: 'Output only. Indicates whether the creative is dynamic.',
            readOnly: true,
          })
          .exactOptional(),
        entityStatus: z
          .enum([
            'ENTITY_STATUS_UNSPECIFIED',
            'ENTITY_STATUS_ACTIVE',
            'ENTITY_STATUS_ARCHIVED',
            'ENTITY_STATUS_DRAFT',
            'ENTITY_STATUS_PAUSED',
            'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
          ])
          .meta({
            description:
              'Required. Controls whether or not the creative can serve. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED` * `ENTITY_STATUS_PAUSED`',
          })
          .exactOptional(),
        exitEvents: z
          .array(ExitEventSchema)
          .meta({
            description:
              'Required. Exit events for this creative. An exit (also known as a click tag) is any area in your creative that someone can click or tap to open an advertiser\'s landing page. Every creative must include at least one exit. You can add an exit to your creative in any of the following ways: * Use Google Web Designer\'s tap area. * Define a JavaScript variable called "clickTag". * Use the Enabler (Enabler.exit()) to track exits in rich media formats.',
          })
          .exactOptional(),
        expandOnHover: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates the creative will automatically expand on hover. Optional and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
          })
          .exactOptional(),
        expandingDirection: z
          .enum([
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
          ])
          .meta({
            description:
              'Optional. Specifies the expanding direction of the creative. Required and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
          })
          .exactOptional(),
        hostingSource: z
          .enum([
            'HOSTING_SOURCE_UNSPECIFIED',
            'HOSTING_SOURCE_CM',
            'HOSTING_SOURCE_THIRD_PARTY',
            'HOSTING_SOURCE_HOSTED',
            'HOSTING_SOURCE_RICH_MEDIA',
          ])
          .meta({ description: 'Required. Indicates where the creative is hosted.' })
          .exactOptional(),
        html5Video: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates the third-party VAST tag creative requires HTML5 Video support. Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
            readOnly: true,
          })
          .exactOptional(),
        iasCampaignMonitoring: z
          .boolean()
          .meta({
            description:
              'Indicates whether Integral Ad Science (IAS) campaign monitoring is enabled. To enable this for the creative, make sure the Advertiser.creative_config.ias_client_id has been set to your IAS client ID.',
          })
          .exactOptional(),
        integrationCode: z
          .string()
          .meta({
            description:
              'ID information used to link this creative to an external system. Must be UTF-8 encoded with a length of no more than 10,000 characters.',
          })
          .exactOptional(),
        jsTrackerUrl: z
          .string()
          .meta({
            description:
              'JavaScript measurement URL from supported third-party verification providers (ComScore, DoubleVerify, IAS, Moat). HTML script tags are not supported. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`',
          })
          .exactOptional(),
        lineItemIds: z
          .array(z.string())
          .meta({
            description:
              'Output only. The IDs of the line items this creative is associated with. To associate a creative to a line item, use LineItem.creative_ids instead.',
            readOnly: true,
          })
          .exactOptional(),
        mediaDuration: z
          .string()
          .meta({
            description:
              'Output only. Media duration of the creative. Applicable when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_PUBLISHER_HOSTED`',
            readOnly: true,
          })
          .exactOptional(),
        mp3Audio: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates the third-party audio creative supports MP3. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the creative.', readOnly: true })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description:
              'User notes for this creative. Must be UTF-8 encoded with a length of no more than 20,000 characters.',
          })
          .exactOptional(),
        obaIcon: ObaIconSchema.meta({
          description:
            'Specifies the OBA icon for a video creative. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO`',
        }).exactOptional(),
        oggAudio: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
            readOnly: true,
          })
          .exactOptional(),
        progressOffset: AudioVideoOffsetSchema.meta({
          description:
            'Amount of time to play the video before counting a view. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        }).exactOptional(),
        requireHtml5: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates that the creative relies on HTML5 to render properly. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
          })
          .exactOptional(),
        requireMraid: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates that the creative requires MRAID (Mobile Rich Media Ad Interface Definitions system). Set this if the creative relies on mobile gestures for interactivity, such as swiping or tapping. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
          })
          .exactOptional(),
        requirePingForAttribution: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates that the creative will wait for a return ping for attribution. Only valid when using a Campaign Manager 360 tracking ad with a third-party ad server parameter and the ${DC_DBM_TOKEN} macro. Optional and only valid for third-party tag creatives or third-party VAST tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
          })
          .exactOptional(),
        reviewStatus: ReviewStatusInfoSchema.meta({
          description: 'Output only. The current status of the creative review process.',
          readOnly: true,
        }).exactOptional(),
        skipOffset: AudioVideoOffsetSchema.meta({
          description:
            'Amount of time to play the video before the skip button appears. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        }).exactOptional(),
        skippable: z
          .boolean()
          .meta({
            description:
              'Whether the user can choose to skip a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
          })
          .exactOptional(),
        thirdPartyTag: z
          .string()
          .meta({
            description:
              'Optional. The original third-party tag used for the creative. Required and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
          })
          .exactOptional(),
        thirdPartyUrls: z
          .array(ThirdPartyUrlSchema)
          .meta({
            description:
              'Tracking URLs from third parties to track interactions with a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
          })
          .exactOptional(),
        timerEvents: z
          .array(TimerEventSchema)
          .meta({
            description:
              'Timer custom events for a rich media creative. Timers track the time during which a user views and interacts with a specified part of a rich media creative. A creative can have multiple timer events, each timed independently. Leave it empty or unset for creatives containing image assets only.',
          })
          .exactOptional(),
        trackerUrls: z
          .array(z.string())
          .meta({
            description:
              "Tracking URLs for analytics providers or third-party ad technology vendors. The URLs must start with https (except on inventory that doesn't require SSL compliance). If using macros in your URL, use only macros supported by Display & Video 360. Standard URLs only, no IMG or SCRIPT tags. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`",
          })
          .exactOptional(),
        transcodes: z
          .array(TranscodeSchema)
          .meta({
            description:
              "Output only. Audio/Video transcodes. Display & Video 360 transcodes the main asset into a number of alternative versions that use different file formats or have different properties (resolution, audio bit rate, and video bit rate), each designed for specific video players or bandwidths. These transcodes give a publisher's system more options to choose from for each impression on your video and ensures that the appropriate file serves based on the viewer’s connection and screen size. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_AUDIO`",
            readOnly: true,
          })
          .exactOptional(),
        universalAdId: UniversalAdIdSchema.meta({
          description:
            'Optional. An optional creative identifier provided by a registry that is unique across all platforms. Universal Ad ID is part of the VAST 4.0 standard. It can be modified after the creative is created. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the creative was last updated, either by the user or system (e.g. creative review). Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        vastTagUrl: z
          .string()
          .meta({
            description:
              'Optional. The URL of the VAST tag for a third-party VAST tag creative. Required and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
          })
          .exactOptional(),
        vpaid: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates the third-party VAST tag creative requires VPAID (Digital Video Player-Ad Interface). Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdCreativesCreativeId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        creativeId: z.string(),
      }),
    )
    .output(CreativeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdCreativesCreativeId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        creativeId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdCreativesCreativeId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        creativeId: z.string(),
        updateMask: z.string().exactOptional(),
        additionalDimensions: z
          .array(DimensionsSchema)
          .meta({
            description:
              'Additional dimensions. Applicable when creative_type is one of: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_LIGHTBOX` * `CREATIVE_TYPE_PUBLISHER_HOSTED` If this field is specified, width_pixels and height_pixels are both required and must be greater than or equal to 0.',
          })
          .exactOptional(),
        appendedTag: z
          .string()
          .meta({
            description: 'Third-party HTML tracking tag to be appended to the creative tag.',
          })
          .exactOptional(),
        assets: z
          .array(AssetAssociationSchema)
          .meta({ description: 'Required. Assets associated to this creative.' })
          .exactOptional(),
        cmPlacementId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the Campaign Manager 360 placement associated with the creative. This field is only applicable for creatives that are synced from Campaign Manager.',
            readOnly: true,
          })
          .exactOptional(),
        cmTrackingAd: CmTrackingAdSchema.meta({
          description:
            'The Campaign Manager 360 tracking ad associated with the creative. Optional for the following creative_type when created by an advertiser that uses both Campaign Manager 360 and third-party ad serving: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` Output only for other cases.',
        }).exactOptional(),
        companionCreativeIds: z
          .array(z.string())
          .meta({
            description:
              "The IDs of companion creatives for a video creative. You can assign existing display creatives (with image or HTML5 assets) to serve surrounding the publisher's video player. Companions display around the video player while the video is playing and remain after the video has completed. Creatives contain additional dimensions can not be companion creatives. This field is only supported for following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`",
          })
          .exactOptional(),
        counterEvents: z
          .array(CounterEventSchema)
          .meta({
            description:
              'Counter events for a rich media creative. Counters track the number of times that a user interacts with any part of a rich media creative in a specified way (mouse-overs, mouse-outs, clicks, taps, data loading, keyboard entries, etc.). Any event that can be captured in the creative can be recorded as a counter. Leave it empty or unset for creatives containing image assets only.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the creative was created. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        creativeAttributes: z
          .array(
            z.enum([
              'CREATIVE_ATTRIBUTE_UNSPECIFIED',
              'CREATIVE_ATTRIBUTE_VAST',
              'CREATIVE_ATTRIBUTE_VPAID_LINEAR',
              'CREATIVE_ATTRIBUTE_VPAID_NON_LINEAR',
            ]),
          )
          .meta({
            description:
              'Output only. A list of attributes of the creative that is generated by the system.',
            readOnly: true,
          })
          .exactOptional(),
        creativeType: z
          .enum([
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
          ])
          .meta({ description: 'Required. Immutable. The type of the creative.' })
          .exactOptional(),
        dimensions: DimensionsSchema.meta({
          description:
            'Required. Primary dimensions of the creative. Applicable to all creative types. The value of width_pixels and height_pixels defaults to `0` when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
        }).exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the creative. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        dynamic: z
          .boolean()
          .meta({
            description: 'Output only. Indicates whether the creative is dynamic.',
            readOnly: true,
          })
          .exactOptional(),
        entityStatus: z
          .enum([
            'ENTITY_STATUS_UNSPECIFIED',
            'ENTITY_STATUS_ACTIVE',
            'ENTITY_STATUS_ARCHIVED',
            'ENTITY_STATUS_DRAFT',
            'ENTITY_STATUS_PAUSED',
            'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
          ])
          .meta({
            description:
              'Required. Controls whether or not the creative can serve. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED` * `ENTITY_STATUS_PAUSED`',
          })
          .exactOptional(),
        exitEvents: z
          .array(ExitEventSchema)
          .meta({
            description:
              'Required. Exit events for this creative. An exit (also known as a click tag) is any area in your creative that someone can click or tap to open an advertiser\'s landing page. Every creative must include at least one exit. You can add an exit to your creative in any of the following ways: * Use Google Web Designer\'s tap area. * Define a JavaScript variable called "clickTag". * Use the Enabler (Enabler.exit()) to track exits in rich media formats.',
          })
          .exactOptional(),
        expandOnHover: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates the creative will automatically expand on hover. Optional and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
          })
          .exactOptional(),
        expandingDirection: z
          .enum([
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
          ])
          .meta({
            description:
              'Optional. Specifies the expanding direction of the creative. Required and only valid for third-party expandable creatives. Third-party expandable creatives are creatives with following hosting source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_EXPANDABLE`',
          })
          .exactOptional(),
        hostingSource: z
          .enum([
            'HOSTING_SOURCE_UNSPECIFIED',
            'HOSTING_SOURCE_CM',
            'HOSTING_SOURCE_THIRD_PARTY',
            'HOSTING_SOURCE_HOSTED',
            'HOSTING_SOURCE_RICH_MEDIA',
          ])
          .meta({ description: 'Required. Indicates where the creative is hosted.' })
          .exactOptional(),
        html5Video: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates the third-party VAST tag creative requires HTML5 Video support. Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
            readOnly: true,
          })
          .exactOptional(),
        iasCampaignMonitoring: z
          .boolean()
          .meta({
            description:
              'Indicates whether Integral Ad Science (IAS) campaign monitoring is enabled. To enable this for the creative, make sure the Advertiser.creative_config.ias_client_id has been set to your IAS client ID.',
          })
          .exactOptional(),
        integrationCode: z
          .string()
          .meta({
            description:
              'ID information used to link this creative to an external system. Must be UTF-8 encoded with a length of no more than 10,000 characters.',
          })
          .exactOptional(),
        jsTrackerUrl: z
          .string()
          .meta({
            description:
              'JavaScript measurement URL from supported third-party verification providers (ComScore, DoubleVerify, IAS, Moat). HTML script tags are not supported. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`',
          })
          .exactOptional(),
        lineItemIds: z
          .array(z.string())
          .meta({
            description:
              'Output only. The IDs of the line items this creative is associated with. To associate a creative to a line item, use LineItem.creative_ids instead.',
            readOnly: true,
          })
          .exactOptional(),
        mediaDuration: z
          .string()
          .meta({
            description:
              'Output only. Media duration of the creative. Applicable when creative_type is one of: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_PUBLISHER_HOSTED`',
            readOnly: true,
          })
          .exactOptional(),
        mp3Audio: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates the third-party audio creative supports MP3. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the creative.', readOnly: true })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description:
              'User notes for this creative. Must be UTF-8 encoded with a length of no more than 20,000 characters.',
          })
          .exactOptional(),
        obaIcon: ObaIconSchema.meta({
          description:
            'Specifies the OBA icon for a video creative. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO`',
        }).exactOptional(),
        oggAudio: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates the third-party audio creative supports OGG. Output only and only valid for third-party audio creatives. Third-party audio creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO`',
            readOnly: true,
          })
          .exactOptional(),
        progressOffset: AudioVideoOffsetSchema.meta({
          description:
            'Amount of time to play the video before counting a view. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        }).exactOptional(),
        requireHtml5: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates that the creative relies on HTML5 to render properly. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
          })
          .exactOptional(),
        requireMraid: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates that the creative requires MRAID (Mobile Rich Media Ad Interface Definitions system). Set this if the creative relies on mobile gestures for interactivity, such as swiping or tapping. Optional and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
          })
          .exactOptional(),
        requirePingForAttribution: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates that the creative will wait for a return ping for attribution. Only valid when using a Campaign Manager 360 tracking ad with a third-party ad server parameter and the ${DC_DBM_TOKEN} macro. Optional and only valid for third-party tag creatives or third-party VAST tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE` Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
          })
          .exactOptional(),
        reviewStatus: ReviewStatusInfoSchema.meta({
          description: 'Output only. The current status of the creative review process.',
          readOnly: true,
        }).exactOptional(),
        skipOffset: AudioVideoOffsetSchema.meta({
          description:
            'Amount of time to play the video before the skip button appears. This field is required when skippable is true. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        }).exactOptional(),
        skippable: z
          .boolean()
          .meta({
            description:
              'Whether the user can choose to skip a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
          })
          .exactOptional(),
        thirdPartyTag: z
          .string()
          .meta({
            description:
              'Optional. The original third-party tag used for the creative. Required and only valid for third-party tag creatives. Third-party tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_STANDARD` * `CREATIVE_TYPE_EXPANDABLE`',
          })
          .exactOptional(),
        thirdPartyUrls: z
          .array(ThirdPartyUrlSchema)
          .meta({
            description:
              'Tracking URLs from third parties to track interactions with a video creative. This field is only supported for the following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO`',
          })
          .exactOptional(),
        timerEvents: z
          .array(TimerEventSchema)
          .meta({
            description:
              'Timer custom events for a rich media creative. Timers track the time during which a user views and interacts with a specified part of a rich media creative. A creative can have multiple timer events, each timed independently. Leave it empty or unset for creatives containing image assets only.',
          })
          .exactOptional(),
        trackerUrls: z
          .array(z.string())
          .meta({
            description:
              "Tracking URLs for analytics providers or third-party ad technology vendors. The URLs must start with https (except on inventory that doesn't require SSL compliance). If using macros in your URL, use only macros supported by Display & Video 360. Standard URLs only, no IMG or SCRIPT tags. This field is only writeable in following creative_type: * `CREATIVE_TYPE_NATIVE` * `CREATIVE_TYPE_NATIVE_SITE_SQUARE` * `CREATIVE_TYPE_NATIVE_VIDEO`",
          })
          .exactOptional(),
        transcodes: z
          .array(TranscodeSchema)
          .meta({
            description:
              "Output only. Audio/Video transcodes. Display & Video 360 transcodes the main asset into a number of alternative versions that use different file formats or have different properties (resolution, audio bit rate, and video bit rate), each designed for specific video players or bandwidths. These transcodes give a publisher's system more options to choose from for each impression on your video and ensures that the appropriate file serves based on the viewer’s connection and screen size. This field is only supported in following creative_type: * `CREATIVE_TYPE_VIDEO` * `CREATIVE_TYPE_NATIVE_VIDEO` * `CREATIVE_TYPE_AUDIO`",
            readOnly: true,
          })
          .exactOptional(),
        universalAdId: UniversalAdIdSchema.meta({
          description:
            'Optional. An optional creative identifier provided by a registry that is unique across all platforms. Universal Ad ID is part of the VAST 4.0 standard. It can be modified after the creative is created. This field is only supported for the following creative_type: * `CREATIVE_TYPE_VIDEO`',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the creative was last updated, either by the user or system (e.g. creative review). Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        vastTagUrl: z
          .string()
          .meta({
            description:
              'Optional. The URL of the VAST tag for a third-party VAST tag creative. Required and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_AUDIO` * `CREATIVE_TYPE_VIDEO`',
          })
          .exactOptional(),
        vpaid: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates the third-party VAST tag creative requires VPAID (Digital Video Player-Ad Interface). Output only and only valid for third-party VAST tag creatives. Third-party VAST tag creatives are creatives with following hosting_source: * `HOSTING_SOURCE_THIRD_PARTY` combined with following creative_type: * `CREATIVE_TYPE_VIDEO`',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(CreativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdInsertionOrders: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListInsertionOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdInsertionOrders: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        bidStrategy: BiddingStrategySchema.meta({
          description: 'The bidding strategy of the insertion order. By default, fixed_bid is set.',
        }).exactOptional(),
        billableOutcome: z
          .enum([
            'BILLABLE_OUTCOME_UNSPECIFIED',
            'BILLABLE_OUTCOME_PAY_PER_IMPRESSION',
            'BILLABLE_OUTCOME_PAY_PER_CLICK',
            'BILLABLE_OUTCOME_PAY_PER_VIEWABLE_IMPRESSION',
          ])
          .meta({ description: 'Immutable. The billable outcome of the insertion order.' })
          .exactOptional(),
        budget: InsertionOrderBudgetSchema.meta({
          description: 'Required. The budget allocation settings of the insertion order.',
        }).exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Required. Immutable. The unique ID of the campaign that the insertion order belongs to.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the insertion order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        entityStatus: z
          .enum([
            'ENTITY_STATUS_UNSPECIFIED',
            'ENTITY_STATUS_ACTIVE',
            'ENTITY_STATUS_ARCHIVED',
            'ENTITY_STATUS_DRAFT',
            'ENTITY_STATUS_PAUSED',
            'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
          ])
          .meta({
            description:
              'Required. Controls whether or not the insertion order can spend its budget and bid on inventory. * For CreateInsertionOrder method, only `ENTITY_STATUS_DRAFT` is allowed. To activate an insertion order, use UpdateInsertionOrder method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * An insertion order cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * An insertion order cannot be set to `ENTITY_STATUS_ACTIVE` if its parent campaign is not active.',
          })
          .exactOptional(),
        frequencyCap: FrequencyCapSchema.meta({
          description: 'Required. The frequency capping setting of the insertion order.',
        }).exactOptional(),
        insertionOrderId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the insertion order. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        insertionOrderType: z
          .enum(['INSERTION_ORDER_TYPE_UNSPECIFIED', 'RTB', 'OVER_THE_TOP'])
          .meta({
            description:
              'The type of insertion order. If this field is unspecified in creation, the value defaults to `RTB`.',
          })
          .exactOptional(),
        integrationDetails: IntegrationDetailsSchema.meta({
          description: 'Additional integration details of the insertion order.',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the insertion order.',
            readOnly: true,
          })
          .exactOptional(),
        pacing: PacingSchema.meta({
          description: 'Required. The budget spending speed setting of the insertion order.',
        }).exactOptional(),
        partnerCosts: z
          .array(PartnerCostSchema)
          .meta({
            description:
              'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
          })
          .exactOptional(),
        performanceGoal: PerformanceGoalSchema.meta({
          description: 'Required. Performance goal of the insertion order.',
        }).exactOptional(),
        reservationType: z
          .enum([
            'RESERVATION_TYPE_UNSPECIFIED',
            'RESERVATION_TYPE_NOT_GUARANTEED',
            'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
            'RESERVATION_TYPE_TAG_GUARANTEED',
            'RESERVATION_TYPE_PETRA_VIRAL',
            'RESERVATION_TYPE_INSTANT_RESERVE',
          ])
          .meta({
            description: 'Output only. The reservation type of the insertion order.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the insertion order was last updated. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(InsertionOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        insertionOrderId: z.string(),
      }),
    )
    .output(InsertionOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        insertionOrderId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        insertionOrderId: z.string(),
        updateMask: z.string().exactOptional(),
        bidStrategy: BiddingStrategySchema.meta({
          description: 'The bidding strategy of the insertion order. By default, fixed_bid is set.',
        }).exactOptional(),
        billableOutcome: z
          .enum([
            'BILLABLE_OUTCOME_UNSPECIFIED',
            'BILLABLE_OUTCOME_PAY_PER_IMPRESSION',
            'BILLABLE_OUTCOME_PAY_PER_CLICK',
            'BILLABLE_OUTCOME_PAY_PER_VIEWABLE_IMPRESSION',
          ])
          .meta({ description: 'Immutable. The billable outcome of the insertion order.' })
          .exactOptional(),
        budget: InsertionOrderBudgetSchema.meta({
          description: 'Required. The budget allocation settings of the insertion order.',
        }).exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Required. Immutable. The unique ID of the campaign that the insertion order belongs to.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the insertion order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        entityStatus: z
          .enum([
            'ENTITY_STATUS_UNSPECIFIED',
            'ENTITY_STATUS_ACTIVE',
            'ENTITY_STATUS_ARCHIVED',
            'ENTITY_STATUS_DRAFT',
            'ENTITY_STATUS_PAUSED',
            'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
          ])
          .meta({
            description:
              'Required. Controls whether or not the insertion order can spend its budget and bid on inventory. * For CreateInsertionOrder method, only `ENTITY_STATUS_DRAFT` is allowed. To activate an insertion order, use UpdateInsertionOrder method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * An insertion order cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * An insertion order cannot be set to `ENTITY_STATUS_ACTIVE` if its parent campaign is not active.',
          })
          .exactOptional(),
        frequencyCap: FrequencyCapSchema.meta({
          description: 'Required. The frequency capping setting of the insertion order.',
        }).exactOptional(),
        insertionOrderType: z
          .enum(['INSERTION_ORDER_TYPE_UNSPECIFIED', 'RTB', 'OVER_THE_TOP'])
          .meta({
            description:
              'The type of insertion order. If this field is unspecified in creation, the value defaults to `RTB`.',
          })
          .exactOptional(),
        integrationDetails: IntegrationDetailsSchema.meta({
          description: 'Additional integration details of the insertion order.',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the insertion order.',
            readOnly: true,
          })
          .exactOptional(),
        pacing: PacingSchema.meta({
          description: 'Required. The budget spending speed setting of the insertion order.',
        }).exactOptional(),
        partnerCosts: z
          .array(PartnerCostSchema)
          .meta({
            description:
              'The partner costs associated with the insertion order. If absent or empty in CreateInsertionOrder method, the newly created insertion order will inherit partner costs from the partner settings.',
          })
          .exactOptional(),
        performanceGoal: PerformanceGoalSchema.meta({
          description: 'Required. Performance goal of the insertion order.',
        }).exactOptional(),
        reservationType: z
          .enum([
            'RESERVATION_TYPE_UNSPECIFIED',
            'RESERVATION_TYPE_NOT_GUARANTEED',
            'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
            'RESERVATION_TYPE_TAG_GUARANTEED',
            'RESERVATION_TYPE_PETRA_VIRAL',
            'RESERVATION_TYPE_INSTANT_RESERVE',
          ])
          .meta({
            description: 'Output only. The reservation type of the insertion order.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the insertion order was last updated. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(InsertionOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          insertionOrderId: z.string(),
          targetingType: z.enum([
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
          filter: z.string().exactOptional(),
          orderBy: z.string().exactOptional(),
          pageSize: z.int().exactOptional(),
          pageToken: z.string().exactOptional(),
        }),
      )
      .output(ListInsertionOrderAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          insertionOrderId: z.string(),
          targetingType: z.enum([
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
          ageRangeDetails: AgeRangeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
          }).exactOptional(),
          appCategoryDetails: AppCategoryAssignedTargetingOptionDetailsSchema.meta({
            description:
              'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
          }).exactOptional(),
          appDetails: AppAssignedTargetingOptionDetailsSchema.meta({
            description:
              'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
          }).exactOptional(),
          assignedTargetingOptionId: z
            .string()
            .meta({
              description:
                'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
              readOnly: true,
            })
            .exactOptional(),
          assignedTargetingOptionIdAlias: z
            .string()
            .meta({
              description:
                'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
              readOnly: true,
            })
            .exactOptional(),
          audienceGroupDetails: AudienceGroupAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
          }).exactOptional(),
          audioContentTypeDetails: AudioContentTypeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
          }).exactOptional(),
          authorizedSellerStatusDetails:
            AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema.meta({
              description:
                "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
            }).exactOptional(),
          browserDetails: BrowserAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
          }).exactOptional(),
          businessChainDetails: BusinessChainAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
          }).exactOptional(),
          carrierAndIspDetails: CarrierAndIspAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
          }).exactOptional(),
          categoryDetails: CategoryAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
          }).exactOptional(),
          channelDetails: ChannelAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
          }).exactOptional(),
          contentDurationDetails: ContentDurationAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
          }).exactOptional(),
          contentGenreDetails: ContentGenreAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
          }).exactOptional(),
          contentInstreamPositionDetails:
            ContentInstreamPositionAssignedTargetingOptionDetailsSchema.meta({
              description:
                'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
            }).exactOptional(),
          contentOutstreamPositionDetails:
            ContentOutstreamPositionAssignedTargetingOptionDetailsSchema.meta({
              description:
                'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
            }).exactOptional(),
          contentStreamTypeDetails: ContentStreamTypeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
          }).exactOptional(),
          dayAndTimeDetails: DayAndTimeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
          }).exactOptional(),
          deviceMakeModelDetails: DeviceMakeModelAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
          }).exactOptional(),
          deviceTypeDetails: DeviceTypeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
          }).exactOptional(),
          digitalContentLabelExclusionDetails:
            DigitalContentLabelAssignedTargetingOptionDetailsSchema.meta({
              description:
                "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
            }).exactOptional(),
          environmentDetails: EnvironmentAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
          }).exactOptional(),
          exchangeDetails: ExchangeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
          }).exactOptional(),
          genderDetails: GenderAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
          }).exactOptional(),
          geoRegionDetails: GeoRegionAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
          }).exactOptional(),
          householdIncomeDetails: HouseholdIncomeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
          }).exactOptional(),
          inheritance: z
            .enum([
              'INHERITANCE_UNSPECIFIED',
              'NOT_INHERITED',
              'INHERITED_FROM_PARTNER',
              'INHERITED_FROM_ADVERTISER',
            ])
            .meta({
              description: 'Output only. The inheritance status of the assigned targeting option.',
              readOnly: true,
            })
            .exactOptional(),
          inventorySourceDetails: InventorySourceAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
          }).exactOptional(),
          inventorySourceGroupDetails:
            InventorySourceGroupAssignedTargetingOptionDetailsSchema.meta({
              description:
                'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
            }).exactOptional(),
          keywordDetails: KeywordAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
          }).exactOptional(),
          languageDetails: LanguageAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
          }).exactOptional(),
          name: z
            .string()
            .meta({
              description: 'Output only. The resource name for this assigned targeting option.',
              readOnly: true,
            })
            .exactOptional(),
          nativeContentPositionDetails:
            NativeContentPositionAssignedTargetingOptionDetailsSchema.meta({
              description:
                'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
            }).exactOptional(),
          negativeKeywordListDetails: NegativeKeywordListAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
          }).exactOptional(),
          omidDetails: OmidAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
          }).exactOptional(),
          onScreenPositionDetails: OnScreenPositionAssignedTargetingOptionDetailsSchema.meta({
            description:
              'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
          }).exactOptional(),
          operatingSystemDetails: OperatingSystemAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
          }).exactOptional(),
          parentalStatusDetails: ParentalStatusAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
          }).exactOptional(),
          poiDetails: PoiAssignedTargetingOptionDetailsSchema.meta({
            description:
              'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
          }).exactOptional(),
          proximityLocationListDetails:
            ProximityLocationListAssignedTargetingOptionDetailsSchema.meta({
              description:
                'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
            }).exactOptional(),
          regionalLocationListDetails:
            RegionalLocationListAssignedTargetingOptionDetailsSchema.meta({
              description:
                'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
            }).exactOptional(),
          sensitiveCategoryExclusionDetails:
            SensitiveCategoryAssignedTargetingOptionDetailsSchema.meta({
              description:
                "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
            }).exactOptional(),
          sessionPositionDetails: SessionPositionAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
          }).exactOptional(),
          subExchangeDetails: SubExchangeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
          }).exactOptional(),
          thirdPartyVerifierDetails: ThirdPartyVerifierAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
          }).exactOptional(),
          urlDetails: UrlAssignedTargetingOptionDetailsSchema.meta({
            description:
              'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
          }).exactOptional(),
          userRewardedContentDetails: UserRewardedContentAssignedTargetingOptionDetailsSchema.meta({
            description:
              'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
          }).exactOptional(),
          videoPlayerSizeDetails: VideoPlayerSizeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
          }).exactOptional(),
          viewabilityDetails: ViewabilityAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
          }).exactOptional(),
          youtubeChannelDetails: YoutubeChannelAssignedTargetingOptionDetailsSchema.meta({
            description:
              'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
          }).exactOptional(),
          youtubeVideoDetails: YoutubeVideoAssignedTargetingOptionDetailsSchema.meta({
            description:
              'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
          }).exactOptional(),
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          insertionOrderId: z.string(),
          targetingType: z.enum([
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
          assignedTargetingOptionId: z.string(),
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          insertionOrderId: z.string(),
          targetingType: z.enum([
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
          assignedTargetingOptionId: z.string(),
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdListAssignedTargetingOptions:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          insertionOrderId: z.string(),
          filter: z.string().exactOptional(),
          orderBy: z.string().exactOptional(),
          pageSize: z.int().exactOptional(),
          pageToken: z.string().exactOptional(),
        }),
      )
      .output(BulkListInsertionOrderAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdInvoices: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        issueMonth: z.string().exactOptional(),
        loiSapinInvoiceType: z
          .enum([
            'LOI_SAPIN_INVOICE_TYPE_UNSPECIFIED',
            'LOI_SAPIN_INVOICE_TYPE_MEDIA',
            'LOI_SAPIN_INVOICE_TYPE_PLATFORM',
          ])
          .exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListInvoicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrency: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        invoiceMonth: z.string().exactOptional(),
      }),
    )
    .output(LookupInvoiceCurrencyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLineItems: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLineItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLineItems: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        bidStrategy: BiddingStrategySchema.meta({
          description: 'Required. The bidding strategy of the line item.',
        }).exactOptional(),
        budget: LineItemBudgetSchema.meta({
          description: 'Required. The budget allocation setting of the line item.',
        }).exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the campaign that the line item belongs to.',
            readOnly: true,
          })
          .exactOptional(),
        conversionCounting: ConversionCountingConfigSchema.meta({
          description: 'The conversion tracking setting of the line item.',
        }).exactOptional(),
        creativeIds: z
          .array(z.string())
          .meta({ description: 'The IDs of the creatives associated with the line item.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        entityStatus: z
          .enum([
            'ENTITY_STATUS_UNSPECIFIED',
            'ENTITY_STATUS_ACTIVE',
            'ENTITY_STATUS_ARCHIVED',
            'ENTITY_STATUS_DRAFT',
            'ENTITY_STATUS_PAUSED',
            'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
          ])
          .meta({
            description:
              "Required. Controls whether or not the line item can spend its budget and bid on inventory. * For CreateLineItem method, only `ENTITY_STATUS_DRAFT` is allowed. To activate a line item, use UpdateLineItem method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * A line item cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * If the line item's parent insertion order is not active, the line item can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
          })
          .exactOptional(),
        excludeNewExchanges: z
          .boolean()
          .meta({
            description:
              'Whether to exclude new exchanges from automatically being targeted by the line item. This field is false by default.',
          })
          .exactOptional(),
        flight: LineItemFlightSchema.meta({
          description: "Required. The start and end time of the line item's flight.",
        }).exactOptional(),
        frequencyCap: FrequencyCapSchema.meta({
          description:
            'Required. The impression frequency cap settings of the line item. The max_impressions field in this settings object must be used if assigning a limited cap.',
        }).exactOptional(),
        insertionOrderId: z
          .string()
          .meta({
            description:
              'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
          })
          .exactOptional(),
        integrationDetails: IntegrationDetailsSchema.meta({
          description: 'Integration details of the line item.',
        }).exactOptional(),
        lineItemId: z
          .string()
          .meta({
            description: 'Output only. The unique ID of the line item. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        lineItemType: z
          .enum([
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
          ])
          .meta({ description: 'Required. Immutable. The type of the line item.' })
          .exactOptional(),
        mobileApp: MobileAppSchema.meta({
          description:
            'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the line item.', readOnly: true })
          .exactOptional(),
        pacing: PacingSchema.meta({
          description: 'Required. The budget spending speed setting of the line item.',
        }).exactOptional(),
        partnerCosts: z
          .array(PartnerCostSchema)
          .meta({
            description:
              'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
          })
          .exactOptional(),
        partnerRevenueModel: PartnerRevenueModelSchema.meta({
          description: 'Required. The partner revenue model setting of the line item.',
        }).exactOptional(),
        reservationType: z
          .enum([
            'RESERVATION_TYPE_UNSPECIFIED',
            'RESERVATION_TYPE_NOT_GUARANTEED',
            'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
            'RESERVATION_TYPE_TAG_GUARANTEED',
            'RESERVATION_TYPE_PETRA_VIRAL',
            'RESERVATION_TYPE_INSTANT_RESERVE',
          ])
          .meta({
            description: 'Output only. The reservation type of the line item.',
            readOnly: true,
          })
          .exactOptional(),
        targetingExpansion: TargetingExpansionConfigSchema.meta({
          description:
            'The [targeting expansion](//support.google.com/displayvideo/answer/10191558) settings of the line item. This config is only applicable when eligible audience list targeting is assigned to the line item. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the line item was last updated. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        warningMessages: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              'Output only. The warning messages generated by the line item. These warnings do not block saving the line item, but some may block the line item from running.',
            readOnly: true,
          })
          .exactOptional(),
        youtubeAndPartnersSettings: YoutubeAndPartnersSettingsSchema.meta({
          description: 'Output only. Settings specific to YouTube and Partners line items.',
          readOnly: true,
        }).exactOptional(),
      }),
    )
    .output(LineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLineItemsLineItemId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        lineItemId: z.string(),
      }),
    )
    .output(LineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdLineItemsLineItemId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        lineItemId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdLineItemsLineItemId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        lineItemId: z.string(),
        updateMask: z.string().exactOptional(),
        bidStrategy: BiddingStrategySchema.meta({
          description: 'Required. The bidding strategy of the line item.',
        }).exactOptional(),
        budget: LineItemBudgetSchema.meta({
          description: 'Required. The budget allocation setting of the line item.',
        }).exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the campaign that the line item belongs to.',
            readOnly: true,
          })
          .exactOptional(),
        conversionCounting: ConversionCountingConfigSchema.meta({
          description: 'The conversion tracking setting of the line item.',
        }).exactOptional(),
        creativeIds: z
          .array(z.string())
          .meta({ description: 'The IDs of the creatives associated with the line item.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        entityStatus: z
          .enum([
            'ENTITY_STATUS_UNSPECIFIED',
            'ENTITY_STATUS_ACTIVE',
            'ENTITY_STATUS_ARCHIVED',
            'ENTITY_STATUS_DRAFT',
            'ENTITY_STATUS_PAUSED',
            'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
          ])
          .meta({
            description:
              "Required. Controls whether or not the line item can spend its budget and bid on inventory. * For CreateLineItem method, only `ENTITY_STATUS_DRAFT` is allowed. To activate a line item, use UpdateLineItem method and update the status to `ENTITY_STATUS_ACTIVE` after creation. * A line item cannot be changed back to `ENTITY_STATUS_DRAFT` status from any other status. * If the line item's parent insertion order is not active, the line item can't spend its budget even if its own status is `ENTITY_STATUS_ACTIVE`.",
          })
          .exactOptional(),
        excludeNewExchanges: z
          .boolean()
          .meta({
            description:
              'Whether to exclude new exchanges from automatically being targeted by the line item. This field is false by default.',
          })
          .exactOptional(),
        flight: LineItemFlightSchema.meta({
          description: "Required. The start and end time of the line item's flight.",
        }).exactOptional(),
        frequencyCap: FrequencyCapSchema.meta({
          description:
            'Required. The impression frequency cap settings of the line item. The max_impressions field in this settings object must be used if assigning a limited cap.',
        }).exactOptional(),
        insertionOrderId: z
          .string()
          .meta({
            description:
              'Required. Immutable. The unique ID of the insertion order that the line item belongs to.',
          })
          .exactOptional(),
        integrationDetails: IntegrationDetailsSchema.meta({
          description: 'Integration details of the line item.',
        }).exactOptional(),
        lineItemType: z
          .enum([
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
          ])
          .meta({ description: 'Required. Immutable. The type of the line item.' })
          .exactOptional(),
        mobileApp: MobileAppSchema.meta({
          description:
            'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the line item.', readOnly: true })
          .exactOptional(),
        pacing: PacingSchema.meta({
          description: 'Required. The budget spending speed setting of the line item.',
        }).exactOptional(),
        partnerCosts: z
          .array(PartnerCostSchema)
          .meta({
            description:
              'The partner costs associated with the line item. If absent or empty in CreateLineItem method, the newly created line item will inherit partner costs from its parent insertion order.',
          })
          .exactOptional(),
        partnerRevenueModel: PartnerRevenueModelSchema.meta({
          description: 'Required. The partner revenue model setting of the line item.',
        }).exactOptional(),
        reservationType: z
          .enum([
            'RESERVATION_TYPE_UNSPECIFIED',
            'RESERVATION_TYPE_NOT_GUARANTEED',
            'RESERVATION_TYPE_PROGRAMMATIC_GUARANTEED',
            'RESERVATION_TYPE_TAG_GUARANTEED',
            'RESERVATION_TYPE_PETRA_VIRAL',
            'RESERVATION_TYPE_INSTANT_RESERVE',
          ])
          .meta({
            description: 'Output only. The reservation type of the line item.',
            readOnly: true,
          })
          .exactOptional(),
        targetingExpansion: TargetingExpansionConfigSchema.meta({
          description:
            'The [targeting expansion](//support.google.com/displayvideo/answer/10191558) settings of the line item. This config is only applicable when eligible audience list targeting is assigned to the line item. Beginning **March 25, 2023**, these settings may represent the [optimized targeting feature](//support.google.com/displayvideo/answer/12060859) in place of targeting expansion. This feature will be rolled out to all partners by early May 2023.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the line item was last updated. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        warningMessages: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              'Output only. The warning messages generated by the line item. These warnings do not block saving the line item, but some may block the line item from running.',
            readOnly: true,
          })
          .exactOptional(),
        youtubeAndPartnersSettings: YoutubeAndPartnersSettingsSchema.meta({
          description: 'Output only. Settings specific to YouTube and Partners line items.',
          readOnly: true,
        }).exactOptional(),
      }),
    )
    .output(LineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          lineItemId: z.string(),
          targetingType: z.enum([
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
          filter: z.string().exactOptional(),
          orderBy: z.string().exactOptional(),
          pageSize: z.int().exactOptional(),
          pageToken: z.string().exactOptional(),
        }),
      )
      .output(ListLineItemAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          lineItemId: z.string(),
          targetingType: z.enum([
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
          ageRangeDetails: AgeRangeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
          }).exactOptional(),
          appCategoryDetails: AppCategoryAssignedTargetingOptionDetailsSchema.meta({
            description:
              'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
          }).exactOptional(),
          appDetails: AppAssignedTargetingOptionDetailsSchema.meta({
            description:
              'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
          }).exactOptional(),
          assignedTargetingOptionId: z
            .string()
            .meta({
              description:
                'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
              readOnly: true,
            })
            .exactOptional(),
          assignedTargetingOptionIdAlias: z
            .string()
            .meta({
              description:
                'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
              readOnly: true,
            })
            .exactOptional(),
          audienceGroupDetails: AudienceGroupAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
          }).exactOptional(),
          audioContentTypeDetails: AudioContentTypeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
          }).exactOptional(),
          authorizedSellerStatusDetails:
            AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema.meta({
              description:
                "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
            }).exactOptional(),
          browserDetails: BrowserAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
          }).exactOptional(),
          businessChainDetails: BusinessChainAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
          }).exactOptional(),
          carrierAndIspDetails: CarrierAndIspAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
          }).exactOptional(),
          categoryDetails: CategoryAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
          }).exactOptional(),
          channelDetails: ChannelAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
          }).exactOptional(),
          contentDurationDetails: ContentDurationAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
          }).exactOptional(),
          contentGenreDetails: ContentGenreAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
          }).exactOptional(),
          contentInstreamPositionDetails:
            ContentInstreamPositionAssignedTargetingOptionDetailsSchema.meta({
              description:
                'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
            }).exactOptional(),
          contentOutstreamPositionDetails:
            ContentOutstreamPositionAssignedTargetingOptionDetailsSchema.meta({
              description:
                'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
            }).exactOptional(),
          contentStreamTypeDetails: ContentStreamTypeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
          }).exactOptional(),
          dayAndTimeDetails: DayAndTimeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
          }).exactOptional(),
          deviceMakeModelDetails: DeviceMakeModelAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
          }).exactOptional(),
          deviceTypeDetails: DeviceTypeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
          }).exactOptional(),
          digitalContentLabelExclusionDetails:
            DigitalContentLabelAssignedTargetingOptionDetailsSchema.meta({
              description:
                "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
            }).exactOptional(),
          environmentDetails: EnvironmentAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
          }).exactOptional(),
          exchangeDetails: ExchangeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
          }).exactOptional(),
          genderDetails: GenderAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
          }).exactOptional(),
          geoRegionDetails: GeoRegionAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
          }).exactOptional(),
          householdIncomeDetails: HouseholdIncomeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
          }).exactOptional(),
          inheritance: z
            .enum([
              'INHERITANCE_UNSPECIFIED',
              'NOT_INHERITED',
              'INHERITED_FROM_PARTNER',
              'INHERITED_FROM_ADVERTISER',
            ])
            .meta({
              description: 'Output only. The inheritance status of the assigned targeting option.',
              readOnly: true,
            })
            .exactOptional(),
          inventorySourceDetails: InventorySourceAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
          }).exactOptional(),
          inventorySourceGroupDetails:
            InventorySourceGroupAssignedTargetingOptionDetailsSchema.meta({
              description:
                'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
            }).exactOptional(),
          keywordDetails: KeywordAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
          }).exactOptional(),
          languageDetails: LanguageAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
          }).exactOptional(),
          name: z
            .string()
            .meta({
              description: 'Output only. The resource name for this assigned targeting option.',
              readOnly: true,
            })
            .exactOptional(),
          nativeContentPositionDetails:
            NativeContentPositionAssignedTargetingOptionDetailsSchema.meta({
              description:
                'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
            }).exactOptional(),
          negativeKeywordListDetails: NegativeKeywordListAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
          }).exactOptional(),
          omidDetails: OmidAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
          }).exactOptional(),
          onScreenPositionDetails: OnScreenPositionAssignedTargetingOptionDetailsSchema.meta({
            description:
              'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
          }).exactOptional(),
          operatingSystemDetails: OperatingSystemAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
          }).exactOptional(),
          parentalStatusDetails: ParentalStatusAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
          }).exactOptional(),
          poiDetails: PoiAssignedTargetingOptionDetailsSchema.meta({
            description:
              'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
          }).exactOptional(),
          proximityLocationListDetails:
            ProximityLocationListAssignedTargetingOptionDetailsSchema.meta({
              description:
                'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
            }).exactOptional(),
          regionalLocationListDetails:
            RegionalLocationListAssignedTargetingOptionDetailsSchema.meta({
              description:
                'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
            }).exactOptional(),
          sensitiveCategoryExclusionDetails:
            SensitiveCategoryAssignedTargetingOptionDetailsSchema.meta({
              description:
                "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
            }).exactOptional(),
          sessionPositionDetails: SessionPositionAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
          }).exactOptional(),
          subExchangeDetails: SubExchangeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
          }).exactOptional(),
          thirdPartyVerifierDetails: ThirdPartyVerifierAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
          }).exactOptional(),
          urlDetails: UrlAssignedTargetingOptionDetailsSchema.meta({
            description:
              'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
          }).exactOptional(),
          userRewardedContentDetails: UserRewardedContentAssignedTargetingOptionDetailsSchema.meta({
            description:
              'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
          }).exactOptional(),
          videoPlayerSizeDetails: VideoPlayerSizeAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
          }).exactOptional(),
          viewabilityDetails: ViewabilityAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
          }).exactOptional(),
          youtubeChannelDetails: YoutubeChannelAssignedTargetingOptionDetailsSchema.meta({
            description:
              'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
          }).exactOptional(),
          youtubeVideoDetails: YoutubeVideoAssignedTargetingOptionDetailsSchema.meta({
            description:
              'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
          }).exactOptional(),
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          lineItemId: z.string(),
          targetingType: z.enum([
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
          assignedTargetingOptionId: z.string(),
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          lineItemId: z.string(),
          targetingType: z.enum([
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
          assignedTargetingOptionId: z.string(),
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdLineItemsLineItemIdDuplicate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        lineItemId: z.string(),
        targetDisplayName: z
          .string()
          .meta({
            description:
              'The display name of the new line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
      }),
    )
    .output(DuplicateLineItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        createRequests: z
          .array(CreateAssignedTargetingOptionsRequestSchema)
          .meta({
            description:
              'The assigned targeting options to create in batch, specified as a list of CreateAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
          })
          .exactOptional(),
        deleteRequests: z
          .array(DeleteAssignedTargetingOptionsRequestSchema)
          .meta({
            description:
              'The assigned targeting options to delete in batch, specified as a list of DeleteAssignedTargetingOptionsRequest. Supported targeting types include: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_APP` * `TARGETING_TYPE_APP_CATEGORY` * `TARGETING_TYPE_AUDIENCE_GROUP` * `TARGETING_TYPE_AUDIO_CONTENT_TYPE` * `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS` * `TARGETING_TYPE_BROWSER` * `TARGETING_TYPE_BUSINESS_CHAIN` * `TARGETING_TYPE_CARRIER_AND_ISP` * `TARGETING_TYPE_CATEGORY` * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_CONTENT_DURATION` * `TARGETING_TYPE_CONTENT_GENRE` * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_STREAM_TYPE` * `TARGETING_TYPE_DAY_AND_TIME` * `TARGETING_TYPE_DEVICE_MAKE_MODEL` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_GEO_REGION` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_INVENTORY_SOURCE` * `TARGETING_TYPE_INVENTORY_SOURCE_GROUP` * `TARGETING_TYPE_KEYWORD` * `TARGETING_TYPE_LANGUAGE` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_ON_SCREEN_POSITION` * `TARGETING_TYPE_OPERATING_SYSTEM` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_POI` * `TARGETING_TYPE_PROXIMITY_LOCATION_LIST` * `TARGETING_TYPE_REGIONAL_LOCATION_LIST` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_SUB_EXCHANGE` * `TARGETING_TYPE_THIRD_PARTY_VERIFIER` * `TARGETING_TYPE_URL` * `TARGETING_TYPE_USER_REWARDED_CONTENT` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY`',
          })
          .exactOptional(),
        lineItemIds: z
          .array(z.string())
          .meta({
            description: 'Required. The ID of the line items whose targeting is being updated.',
          })
          .exactOptional(),
      }),
    )
    .output(BulkEditAssignedTargetingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        filter: z.string().exactOptional(),
        lineItemIds: z.array(z.string()).exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(BulkListAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLineItemsBulkUpdate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        lineItemIds: z
          .array(z.string())
          .meta({ description: 'Required. IDs of line items to update.' })
          .exactOptional(),
        targetLineItem: LineItemSchema.meta({
          description:
            'Required. A line item object containing the fields to be updated and the new values to assign to all line items specified in line_item_ids."',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'Required. A field mask identifying which fields to update. Only the following fields are currently supported: * entityStatus',
          })
          .exactOptional(),
      }),
    )
    .output(BulkUpdateLineItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLineItemsGenerateDefault: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the line item. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        insertionOrderId: z
          .string()
          .meta({
            description:
              'Required. The unique ID of the insertion order that the line item belongs to.',
          })
          .exactOptional(),
        lineItemType: z
          .enum([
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
          ])
          .meta({ description: 'Required. The type of the line item.' })
          .exactOptional(),
        mobileApp: MobileAppSchema.meta({
          description:
            'The mobile app promoted by the line item. This is applicable only when line_item_type is either `LINE_ITEM_TYPE_DISPLAY_MOBILE_APP_INSTALL` or `LINE_ITEM_TYPE_VIDEO_MOBILE_APP_INSTALL`.',
        }).exactOptional(),
      }),
    )
    .output(LineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLocationLists: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLocationLists: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the location list. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        locationListId: z
          .string()
          .meta({
            description: 'Output only. The unique ID of the location list. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        locationType: z
          .enum([
            'TARGETING_LOCATION_TYPE_UNSPECIFIED',
            'TARGETING_LOCATION_TYPE_PROXIMITY',
            'TARGETING_LOCATION_TYPE_REGIONAL',
          ])
          .meta({
            description:
              'Required. Immutable. The type of location. All locations in the list will share this type.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the location list.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(LocationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdLocationListsLocationListId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        locationListId: z.string(),
        updateMask: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the location list. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        locationType: z
          .enum([
            'TARGETING_LOCATION_TYPE_UNSPECIFIED',
            'TARGETING_LOCATION_TYPE_PROXIMITY',
            'TARGETING_LOCATION_TYPE_REGIONAL',
          ])
          .meta({
            description:
              'Required. Immutable. The type of location. All locations in the list will share this type.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the location list.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(LocationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        locationListId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAssignedLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        locationListId: z.string(),
        assignedLocationId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the assigned location. The ID is only unique within a location list. It may be reused in other contexts.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the assigned location.',
            readOnly: true,
          })
          .exactOptional(),
        targetingOptionId: z
          .string()
          .meta({
            description:
              'Required. The ID of the targeting option assigned to the location list. Must be of type TARGETING_TYPE_GEO_REGION.',
          })
          .exactOptional(),
      }),
    )
    .output(AssignedLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          locationListId: z.string(),
          assignedLocationId: z.string(),
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEdit: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        locationListId: z.string(),
        createdAssignedLocations: z
          .array(AssignedLocationSchema)
          .meta({
            description:
              'The assigned locations to create in bulk, specified as a list of AssignedLocations.',
          })
          .exactOptional(),
        deletedAssignedLocations: z
          .array(z.string())
          .meta({
            description:
              'The IDs of the assigned locations to delete in bulk, specified as a list of assigned_location_ids.',
          })
          .exactOptional(),
      }),
    )
    .output(BulkEditAssignedLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdManualTriggers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListManualTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdManualTriggers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        activationDurationMinutes: z
          .string()
          .meta({
            description:
              'Required. The maximum duration of each activation in minutes. Must be between 1 and 360 inclusive. After this duration, the trigger will be automatically deactivated.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the manual trigger. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        latestActivationTime: z
          .string()
          .meta({
            description: "Output only. The timestamp of the trigger's latest activation.",
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the manual trigger.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE'])
          .meta({
            description:
              'Output only. The state of the manual trigger. Will be set to the `INACTIVE` state upon creation.',
            readOnly: true,
          })
          .exactOptional(),
        triggerId: z
          .string()
          .meta({
            description: 'Output only. The unique ID of the manual trigger.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ManualTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdManualTriggersTriggerId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        triggerId: z.string(),
      }),
    )
    .output(ManualTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdManualTriggersTriggerId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        triggerId: z.string(),
        updateMask: z.string().exactOptional(),
        activationDurationMinutes: z
          .string()
          .meta({
            description:
              'Required. The maximum duration of each activation in minutes. Must be between 1 and 360 inclusive. After this duration, the trigger will be automatically deactivated.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the manual trigger. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        latestActivationTime: z
          .string()
          .meta({
            description: "Output only. The timestamp of the trigger's latest activation.",
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the manual trigger.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE'])
          .meta({
            description:
              'Output only. The state of the manual trigger. Will be set to the `INACTIVE` state upon creation.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ManualTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdManualTriggersTriggerIdActivate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        triggerId: z.string(),
      }),
    )
    .output(ManualTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdManualTriggersTriggerIdDeactivate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        triggerId: z.string(),
      }),
    )
    .output(ManualTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdNegativeKeywordLists: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListNegativeKeywordListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdNegativeKeywordLists: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the negative keyword list. Must be UTF-8 encoded with a maximum size of 255 bytes.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the negative keyword list.',
            readOnly: true,
          })
          .exactOptional(),
        negativeKeywordListId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the negative keyword list. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        targetedLineItemCount: z
          .string()
          .meta({
            description:
              'Output only. Number of line items that are directly targeting this negative keyword list.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(NegativeKeywordListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        negativeKeywordListId: z.string(),
        updateMask: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the negative keyword list. Must be UTF-8 encoded with a maximum size of 255 bytes.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the negative keyword list.',
            readOnly: true,
          })
          .exactOptional(),
        targetedLineItemCount: z
          .string()
          .meta({
            description:
              'Output only. Number of line items that are directly targeting this negative keyword list.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(NegativeKeywordListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywords: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        negativeKeywordListId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListNegativeKeywordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValue:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          negativeKeywordListId: z.string(),
          keywordValue: z.string(),
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEdit:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          negativeKeywordListId: z.string(),
          createdNegativeKeywords: z
            .array(NegativeKeywordSchema)
            .meta({
              description:
                'The negative keywords to create in batch, specified as a list of NegativeKeywords.',
            })
            .exactOptional(),
          deletedNegativeKeywords: z
            .array(z.string())
            .meta({
              description:
                'The negative keywords to delete in batch, specified as a list of keyword_values.',
            })
            .exactOptional(),
        }),
      )
      .output(BulkEditNegativeKeywordsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplace:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          negativeKeywordListId: z.string(),
          newNegativeKeywords: z
            .array(NegativeKeywordSchema)
            .meta({
              description:
                'The negative keywords that will replace the existing keywords in the negative keyword list, specified as a list of NegativeKeywords.',
            })
            .exactOptional(),
        }),
      )
      .output(ReplaceNegativeKeywordsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        targetingType: z.enum([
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAdvertiserAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        targetingType: z.enum([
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
        ageRangeDetails: AgeRangeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
        }).exactOptional(),
        appCategoryDetails: AppCategoryAssignedTargetingOptionDetailsSchema.meta({
          description:
            'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
        }).exactOptional(),
        appDetails: AppAssignedTargetingOptionDetailsSchema.meta({
          description:
            'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
        }).exactOptional(),
        assignedTargetingOptionId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
            readOnly: true,
          })
          .exactOptional(),
        assignedTargetingOptionIdAlias: z
          .string()
          .meta({
            description:
              'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
            readOnly: true,
          })
          .exactOptional(),
        audienceGroupDetails: AudienceGroupAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
        }).exactOptional(),
        audioContentTypeDetails: AudioContentTypeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
        }).exactOptional(),
        authorizedSellerStatusDetails:
          AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema.meta({
            description:
              "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
          }).exactOptional(),
        browserDetails: BrowserAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
        }).exactOptional(),
        businessChainDetails: BusinessChainAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
        }).exactOptional(),
        carrierAndIspDetails: CarrierAndIspAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
        }).exactOptional(),
        categoryDetails: CategoryAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
        }).exactOptional(),
        channelDetails: ChannelAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
        }).exactOptional(),
        contentDurationDetails: ContentDurationAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
        }).exactOptional(),
        contentGenreDetails: ContentGenreAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
        }).exactOptional(),
        contentInstreamPositionDetails:
          ContentInstreamPositionAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
          }).exactOptional(),
        contentOutstreamPositionDetails:
          ContentOutstreamPositionAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
          }).exactOptional(),
        contentStreamTypeDetails: ContentStreamTypeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
        }).exactOptional(),
        dayAndTimeDetails: DayAndTimeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
        }).exactOptional(),
        deviceMakeModelDetails: DeviceMakeModelAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
        }).exactOptional(),
        deviceTypeDetails: DeviceTypeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
        }).exactOptional(),
        digitalContentLabelExclusionDetails:
          DigitalContentLabelAssignedTargetingOptionDetailsSchema.meta({
            description:
              "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
          }).exactOptional(),
        environmentDetails: EnvironmentAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
        }).exactOptional(),
        exchangeDetails: ExchangeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
        }).exactOptional(),
        genderDetails: GenderAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
        }).exactOptional(),
        geoRegionDetails: GeoRegionAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
        }).exactOptional(),
        householdIncomeDetails: HouseholdIncomeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
        }).exactOptional(),
        inheritance: z
          .enum([
            'INHERITANCE_UNSPECIFIED',
            'NOT_INHERITED',
            'INHERITED_FROM_PARTNER',
            'INHERITED_FROM_ADVERTISER',
          ])
          .meta({
            description: 'Output only. The inheritance status of the assigned targeting option.',
            readOnly: true,
          })
          .exactOptional(),
        inventorySourceDetails: InventorySourceAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
        }).exactOptional(),
        inventorySourceGroupDetails: InventorySourceGroupAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
        }).exactOptional(),
        keywordDetails: KeywordAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
        }).exactOptional(),
        languageDetails: LanguageAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name for this assigned targeting option.',
            readOnly: true,
          })
          .exactOptional(),
        nativeContentPositionDetails:
          NativeContentPositionAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
          }).exactOptional(),
        negativeKeywordListDetails: NegativeKeywordListAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
        }).exactOptional(),
        omidDetails: OmidAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
        }).exactOptional(),
        onScreenPositionDetails: OnScreenPositionAssignedTargetingOptionDetailsSchema.meta({
          description:
            'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
        }).exactOptional(),
        operatingSystemDetails: OperatingSystemAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
        }).exactOptional(),
        parentalStatusDetails: ParentalStatusAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
        }).exactOptional(),
        poiDetails: PoiAssignedTargetingOptionDetailsSchema.meta({
          description:
            'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
        }).exactOptional(),
        proximityLocationListDetails:
          ProximityLocationListAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
          }).exactOptional(),
        regionalLocationListDetails: RegionalLocationListAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
        }).exactOptional(),
        sensitiveCategoryExclusionDetails:
          SensitiveCategoryAssignedTargetingOptionDetailsSchema.meta({
            description:
              "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
          }).exactOptional(),
        sessionPositionDetails: SessionPositionAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
        }).exactOptional(),
        subExchangeDetails: SubExchangeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
        }).exactOptional(),
        thirdPartyVerifierDetails: ThirdPartyVerifierAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
        }).exactOptional(),
        urlDetails: UrlAssignedTargetingOptionDetailsSchema.meta({
          description:
            'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
        }).exactOptional(),
        userRewardedContentDetails: UserRewardedContentAssignedTargetingOptionDetailsSchema.meta({
          description:
            'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
        }).exactOptional(),
        videoPlayerSizeDetails: VideoPlayerSizeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
        }).exactOptional(),
        viewabilityDetails: ViewabilityAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
        }).exactOptional(),
        youtubeChannelDetails: YoutubeChannelAssignedTargetingOptionDetailsSchema.meta({
          description:
            'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
        }).exactOptional(),
        youtubeVideoDetails: YoutubeVideoAssignedTargetingOptionDetailsSchema.meta({
          description:
            'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
        }).exactOptional(),
      }),
    )
    .output(AssignedTargetingOptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          targetingType: z.enum([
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
          assignedTargetingOptionId: z.string(),
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          targetingType: z.enum([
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
          assignedTargetingOptionId: z.string(),
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupAds: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListYoutubeAdGroupAdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        youtubeAdGroupAdId: z.string(),
      }),
    )
    .output(YoutubeAdGroupAdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroups: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListYoutubeAdGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        youtubeAdGroupId: z.string(),
      }),
    )
    .output(YoutubeAdGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptions:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          youtubeAdGroupId: z.string(),
          targetingType: z.enum([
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
          filter: z.string().exactOptional(),
          orderBy: z.string().exactOptional(),
          pageSize: z.int().exactOptional(),
          pageToken: z.string().exactOptional(),
        }),
      )
      .output(ListYoutubeAdGroupAssignedTargetingOptionsResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          advertiserId: z.string(),
          youtubeAdGroupId: z.string(),
          targetingType: z.enum([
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
          assignedTargetingOptionId: z.string(),
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        youtubeAdGroupIds: z.array(z.string()).exactOptional(),
      }),
    )
    .output(BulkListAdGroupAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdAudit: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        readMask: z.string().exactOptional(),
      }),
    )
    .output(AuditAdvertiserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AdvertisersAdvertiserIdEditAssignedTargetingOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        createRequests: z
          .array(CreateAssignedTargetingOptionsRequestSchema)
          .meta({
            description:
              'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
          })
          .exactOptional(),
        deleteRequests: z
          .array(DeleteAssignedTargetingOptionsRequestSchema)
          .meta({
            description:
              'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`',
          })
          .exactOptional(),
      }),
    )
    .output(BulkEditAdvertiserAssignedTargetingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdvertisersAdvertiserIdListAssignedTargetingOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(BulkListAdvertiserAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CombinedAudiences: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(ListCombinedAudiencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CombinedAudiencesCombinedAudienceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        combinedAudienceId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(CombinedAudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithms: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(ListCustomBiddingAlgorithmsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomBiddingAlgorithms: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Immutable. The unique ID of the advertiser that owns the custom bidding algorithm.',
          })
          .exactOptional(),
        customBiddingAlgorithmId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the custom bidding algorithm. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        customBiddingAlgorithmType: z
          .enum([
            'CUSTOM_BIDDING_ALGORITHM_TYPE_UNSPECIFIED',
            'SCRIPT_BASED',
            'ADS_DATA_HUB_BASED',
            'GOAL_BUILDER_BASED',
          ])
          .meta({ description: 'Required. Immutable. The type of custom bidding algorithm.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the custom bidding algorithm. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        entityStatus: z
          .enum([
            'ENTITY_STATUS_UNSPECIFIED',
            'ENTITY_STATUS_ACTIVE',
            'ENTITY_STATUS_ARCHIVED',
            'ENTITY_STATUS_DRAFT',
            'ENTITY_STATUS_PAUSED',
            'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
          ])
          .meta({
            description:
              'Controls whether or not the custom bidding algorithm can be used as a bidding strategy. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED`',
          })
          .exactOptional(),
        modelDetails: z
          .array(CustomBiddingModelDetailsSchema)
          .meta({
            description:
              'Output only. The details of custom bidding models for each advertiser who has access. This field may only include the details of the queried advertiser if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the custom bidding algorithm.',
            readOnly: true,
          })
          .exactOptional(),
        partnerId: z
          .string()
          .meta({
            description:
              'Immutable. The unique ID of the partner that owns the custom bidding algorithm.',
          })
          .exactOptional(),
        sharedAdvertiserIds: z
          .array(z.string())
          .meta({
            description:
              'The IDs of the advertisers who have access to this algorithm. If advertiser_id is set, this field will only consist of that value. This field will not be set if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
          })
          .exactOptional(),
      }),
    )
    .output(CustomBiddingAlgorithmSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customBiddingAlgorithmId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(CustomBiddingAlgorithmSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customBiddingAlgorithmId: z.string(),
        updateMask: z.string().exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Immutable. The unique ID of the advertiser that owns the custom bidding algorithm.',
          })
          .exactOptional(),
        customBiddingAlgorithmType: z
          .enum([
            'CUSTOM_BIDDING_ALGORITHM_TYPE_UNSPECIFIED',
            'SCRIPT_BASED',
            'ADS_DATA_HUB_BASED',
            'GOAL_BUILDER_BASED',
          ])
          .meta({ description: 'Required. Immutable. The type of custom bidding algorithm.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the custom bidding algorithm. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        entityStatus: z
          .enum([
            'ENTITY_STATUS_UNSPECIFIED',
            'ENTITY_STATUS_ACTIVE',
            'ENTITY_STATUS_ARCHIVED',
            'ENTITY_STATUS_DRAFT',
            'ENTITY_STATUS_PAUSED',
            'ENTITY_STATUS_SCHEDULED_FOR_DELETION',
          ])
          .meta({
            description:
              'Controls whether or not the custom bidding algorithm can be used as a bidding strategy. Accepted values are: * `ENTITY_STATUS_ACTIVE` * `ENTITY_STATUS_ARCHIVED`',
          })
          .exactOptional(),
        modelDetails: z
          .array(CustomBiddingModelDetailsSchema)
          .meta({
            description:
              'Output only. The details of custom bidding models for each advertiser who has access. This field may only include the details of the queried advertiser if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the custom bidding algorithm.',
            readOnly: true,
          })
          .exactOptional(),
        partnerId: z
          .string()
          .meta({
            description:
              'Immutable. The unique ID of the partner that owns the custom bidding algorithm.',
          })
          .exactOptional(),
        sharedAdvertiserIds: z
          .array(z.string())
          .meta({
            description:
              'The IDs of the advertisers who have access to this algorithm. If advertiser_id is set, this field will only consist of that value. This field will not be set if the algorithm [`owner`](/display-video/api/reference/rest/v1/customBiddingAlgorithms#CustomBiddingAlgorithm.FIELDS.oneof_owner) is a partner and is being retrieved using an advertiser [`accessor`](/display-video/api/reference/rest/v1/customBiddingAlgorithms/list#body.QUERY_PARAMETERS.oneof_accessor).',
          })
          .exactOptional(),
      }),
    )
    .output(CustomBiddingAlgorithmSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customBiddingAlgorithmId: z.string(),
        advertiserId: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(ListCustomBiddingScriptsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScripts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customBiddingAlgorithmId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the script is currently being used for scoring by the parent algorithm.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the script was created.',
            readOnly: true,
          })
          .exactOptional(),
        customBiddingScriptId: z
          .string()
          .meta({
            description: 'Output only. The unique ID of the custom bidding script.',
            readOnly: true,
          })
          .exactOptional(),
        errors: z
          .array(ScriptErrorSchema)
          .meta({
            description:
              'Output only. Error details of a rejected custom bidding script. This field will only be populated when Script.state is REJECTED.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the custom bidding script.',
            readOnly: true,
          })
          .exactOptional(),
        script: CustomBiddingScriptRefSchema.meta({
          description: 'The reference to the uploaded script file.',
        }).exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACCEPTED', 'REJECTED', 'PENDING'])
          .meta({
            description: 'Output only. The state of the custom bidding script.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(CustomBiddingScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customBiddingAlgorithmId: z.string(),
        customBiddingScriptId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(CustomBiddingScriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdUploadScript: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customBiddingAlgorithmId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(CustomBiddingScriptRefSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomLists: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCustomListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomListsCustomListId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customListId: z.string(),
        advertiserId: z.string().exactOptional(),
      }),
    )
    .output(CustomListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FirstAndThirdPartyAudiences: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(ListFirstAndThirdPartyAudiencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FirstAndThirdPartyAudiences: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        activeDisplayAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated audience size for the Display network in the past month. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
        appId: z
          .string()
          .meta({
            description:
              'The app_id matches with the type of the mobile_device_ids being uploaded. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
          })
          .exactOptional(),
        audienceSource: z
          .enum([
            'AUDIENCE_SOURCE_UNSPECIFIED',
            'DISPLAY_VIDEO_360',
            'CAMPAIGN_MANAGER',
            'AD_MANAGER',
            'SEARCH_ADS_360',
            'YOUTUBE',
            'ADS_DATA_HUB',
          ])
          .meta({ description: 'Output only. The source of the audience.', readOnly: true })
          .exactOptional(),
        audienceType: z
          .enum([
            'AUDIENCE_TYPE_UNSPECIFIED',
            'CUSTOMER_MATCH_CONTACT_INFO',
            'CUSTOMER_MATCH_DEVICE_ID',
            'CUSTOMER_MATCH_USER_ID',
            'ACTIVITY_BASED',
            'FREQUENCY_CAP',
            'TAG_BASED',
            'YOUTUBE_USERS',
            'LICENSED',
          ])
          .meta({ description: 'The type of the audience.' })
          .exactOptional(),
        contactInfoList: ContactInfoListSchema.meta({
          description:
            'Input only. A list of contact information to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_CONTACT_INFO`',
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'The user-provided description of the audience. Only applicable to first party audiences.',
          })
          .exactOptional(),
        displayAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated audience size for the Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
        displayDesktopAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated desktop audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
        displayMobileAppAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated mobile app audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
        displayMobileWebAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated mobile web audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the first and third party audience.' })
          .exactOptional(),
        firstAndThirdPartyAudienceId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the first and third party audience. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        firstAndThirdPartyAudienceType: z
          .enum([
            'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_UNSPECIFIED',
            'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_FIRST_PARTY',
            'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_THIRD_PARTY',
          ])
          .meta({ description: 'Whether the audience is a first or third party audience.' })
          .exactOptional(),
        gmailAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated audience size for Gmail network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
        membershipDurationDays: z
          .string()
          .meta({
            description:
              'The duration in days that an entry remains in the audience after the qualifying event. If the audience has no expiration, set the value of this field to 10000. Otherwise, the set value must be greater than 0 and less than or equal to 540. Only applicable to first party audiences. This field is required if one of the following audience_type is used: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
          })
          .exactOptional(),
        mobileDeviceIdList: MobileDeviceIdListSchema.meta({
          description:
            'Input only. A list of mobile device IDs to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the first and third party audience.',
            readOnly: true,
          })
          .exactOptional(),
        youtubeAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated audience size for YouTube network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(FirstAndThirdPartyAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        firstAndThirdPartyAudienceId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(FirstAndThirdPartyAudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        firstAndThirdPartyAudienceId: z.string(),
        advertiserId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        activeDisplayAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated audience size for the Display network in the past month. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
        appId: z
          .string()
          .meta({
            description:
              'The app_id matches with the type of the mobile_device_ids being uploaded. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
          })
          .exactOptional(),
        audienceSource: z
          .enum([
            'AUDIENCE_SOURCE_UNSPECIFIED',
            'DISPLAY_VIDEO_360',
            'CAMPAIGN_MANAGER',
            'AD_MANAGER',
            'SEARCH_ADS_360',
            'YOUTUBE',
            'ADS_DATA_HUB',
          ])
          .meta({ description: 'Output only. The source of the audience.', readOnly: true })
          .exactOptional(),
        audienceType: z
          .enum([
            'AUDIENCE_TYPE_UNSPECIFIED',
            'CUSTOMER_MATCH_CONTACT_INFO',
            'CUSTOMER_MATCH_DEVICE_ID',
            'CUSTOMER_MATCH_USER_ID',
            'ACTIVITY_BASED',
            'FREQUENCY_CAP',
            'TAG_BASED',
            'YOUTUBE_USERS',
            'LICENSED',
          ])
          .meta({ description: 'The type of the audience.' })
          .exactOptional(),
        contactInfoList: ContactInfoListSchema.meta({
          description:
            'Input only. A list of contact information to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_CONTACT_INFO`',
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'The user-provided description of the audience. Only applicable to first party audiences.',
          })
          .exactOptional(),
        displayAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated audience size for the Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
        displayDesktopAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated desktop audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
        displayMobileAppAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated mobile app audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
        displayMobileWebAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated mobile web audience size in Display network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the first and third party audience.' })
          .exactOptional(),
        firstAndThirdPartyAudienceType: z
          .enum([
            'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_UNSPECIFIED',
            'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_FIRST_PARTY',
            'FIRST_AND_THIRD_PARTY_AUDIENCE_TYPE_THIRD_PARTY',
          ])
          .meta({ description: 'Whether the audience is a first or third party audience.' })
          .exactOptional(),
        gmailAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated audience size for Gmail network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
        membershipDurationDays: z
          .string()
          .meta({
            description:
              'The duration in days that an entry remains in the audience after the qualifying event. If the audience has no expiration, set the value of this field to 10000. Otherwise, the set value must be greater than 0 and less than or equal to 540. Only applicable to first party audiences. This field is required if one of the following audience_type is used: * `CUSTOMER_MATCH_CONTACT_INFO` * `CUSTOMER_MATCH_DEVICE_ID`',
          })
          .exactOptional(),
        mobileDeviceIdList: MobileDeviceIdListSchema.meta({
          description:
            'Input only. A list of mobile device IDs to define the initial audience members. Only applicable to audience_type `CUSTOMER_MATCH_DEVICE_ID`',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the first and third party audience.',
            readOnly: true,
          })
          .exactOptional(),
        youtubeAudienceSize: z
          .string()
          .meta({
            description:
              'Output only. The estimated audience size for YouTube network. If the size is less than 1000, the number will be hidden and 0 will be returned due to privacy reasons. Otherwise, the number will be rounded off to two significant digits. Only applicable to first party audiences. Only returned in GET request.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(FirstAndThirdPartyAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdEditCustomerMatchMembers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        firstAndThirdPartyAudienceId: z.string(),
        addedContactInfoList: ContactInfoListSchema.meta({
          description:
            'Input only. A list of contact information to define the members to be added.',
        }).exactOptional(),
        addedMobileDeviceIdList: MobileDeviceIdListSchema.meta({
          description: 'Input only. A list of mobile device IDs to define the members to be added.',
        }).exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Required. The ID of the owner advertiser of the updated Customer Match FirstAndThirdPartyAudience.',
          })
          .exactOptional(),
      }),
    )
    .output(EditCustomerMatchMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FloodlightGroupsFloodlightGroupId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        floodlightGroupId: z.string(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(FloodlightGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GoogleAudiences: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(ListGoogleAudiencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GoogleAudiencesGoogleAudienceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        googleAudienceId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(GoogleAudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GuaranteedOrders: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(ListGuaranteedOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GuaranteedOrders: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
        defaultAdvertiserId: z
          .string()
          .meta({
            description:
              'Output only. The ID of default advertiser of the guaranteed order. The default advertiser is either the read_write_advertiser_id or, if that is not set, the first advertiser listed in read_advertiser_ids. Otherwise, there is no default advertiser.',
            readOnly: true,
          })
          .exactOptional(),
        defaultCampaignId: z
          .string()
          .meta({
            description:
              'The ID of the default campaign that is assigned to the guaranteed order. The default campaign must belong to the default advertiser.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        exchange: z
          .enum([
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
          ])
          .meta({
            description: 'Required. Immutable. The exchange where the guaranteed order originated.',
          })
          .exactOptional(),
        guaranteedOrderId: z
          .string()
          .meta({
            description:
              'Output only. The unique identifier of the guaranteed order. The guaranteed order IDs have the format `{exchange}-{legacy_guaranteed_order_id}`.',
            readOnly: true,
          })
          .exactOptional(),
        legacyGuaranteedOrderId: z
          .string()
          .meta({
            description:
              'Output only. The legacy ID of the guaranteed order. Assigned by the original exchange. The legacy ID is unique within one exchange, but is not guaranteed to be unique across all guaranteed orders. This ID is used in SDF and UI.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the guaranteed order.',
            readOnly: true,
          })
          .exactOptional(),
        publisherName: z
          .string()
          .meta({
            description:
              'Required. The publisher name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        readAccessInherited: z
          .boolean()
          .meta({
            description:
              'Whether all advertisers of read_write_partner_id have read access to the guaranteed order. Only applicable if read_write_partner_id is set. If True, overrides read_advertiser_ids.',
          })
          .exactOptional(),
        readAdvertiserIds: z
          .array(z.string())
          .meta({
            description:
              'The IDs of advertisers with read access to the guaranteed order. This field must not include the advertiser assigned to read_write_advertiser_id if it is set. All advertisers in this field must belong to read_write_partner_id or the same partner as read_write_advertiser_id.',
          })
          .exactOptional(),
        readWriteAdvertiserId: z
          .string()
          .meta({
            description:
              'The advertiser with read/write access to the guaranteed order. This is also the default advertiser of the guaranteed order.',
          })
          .exactOptional(),
        readWritePartnerId: z
          .string()
          .meta({ description: 'The partner with read/write access to the guaranteed order.' })
          .exactOptional(),
        status: GuaranteedOrderStatusSchema.meta({
          description: 'The status settings of the guaranteed order.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GuaranteedOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GuaranteedOrdersGuaranteedOrderId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        guaranteedOrderId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(GuaranteedOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2GuaranteedOrdersGuaranteedOrderId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        guaranteedOrderId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        defaultAdvertiserId: z
          .string()
          .meta({
            description:
              'Output only. The ID of default advertiser of the guaranteed order. The default advertiser is either the read_write_advertiser_id or, if that is not set, the first advertiser listed in read_advertiser_ids. Otherwise, there is no default advertiser.',
            readOnly: true,
          })
          .exactOptional(),
        defaultCampaignId: z
          .string()
          .meta({
            description:
              'The ID of the default campaign that is assigned to the guaranteed order. The default campaign must belong to the default advertiser.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        exchange: z
          .enum([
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
          ])
          .meta({
            description: 'Required. Immutable. The exchange where the guaranteed order originated.',
          })
          .exactOptional(),
        legacyGuaranteedOrderId: z
          .string()
          .meta({
            description:
              'Output only. The legacy ID of the guaranteed order. Assigned by the original exchange. The legacy ID is unique within one exchange, but is not guaranteed to be unique across all guaranteed orders. This ID is used in SDF and UI.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the guaranteed order.',
            readOnly: true,
          })
          .exactOptional(),
        publisherName: z
          .string()
          .meta({
            description:
              'Required. The publisher name of the guaranteed order. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        readAccessInherited: z
          .boolean()
          .meta({
            description:
              'Whether all advertisers of read_write_partner_id have read access to the guaranteed order. Only applicable if read_write_partner_id is set. If True, overrides read_advertiser_ids.',
          })
          .exactOptional(),
        readAdvertiserIds: z
          .array(z.string())
          .meta({
            description:
              'The IDs of advertisers with read access to the guaranteed order. This field must not include the advertiser assigned to read_write_advertiser_id if it is set. All advertisers in this field must belong to read_write_partner_id or the same partner as read_write_advertiser_id.',
          })
          .exactOptional(),
        readWriteAdvertiserId: z
          .string()
          .meta({
            description:
              'The advertiser with read/write access to the guaranteed order. This is also the default advertiser of the guaranteed order.',
          })
          .exactOptional(),
        readWritePartnerId: z
          .string()
          .meta({ description: 'The partner with read/write access to the guaranteed order.' })
          .exactOptional(),
        status: GuaranteedOrderStatusSchema.meta({
          description: 'The status settings of the guaranteed order.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the guaranteed order was last updated. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GuaranteedOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GuaranteedOrdersGuaranteedOrderIdEditGuaranteedOrderReadAccessors: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        guaranteedOrderId: z.string(),
        addedAdvertisers: z
          .array(z.string())
          .meta({
            description: 'The advertisers to add as read accessors to the guaranteed order.',
          })
          .exactOptional(),
        partnerId: z
          .string()
          .meta({ description: 'Required. The partner context in which the change is being made.' })
          .exactOptional(),
        readAccessInherited: z
          .boolean()
          .meta({
            description:
              'Whether to give all advertisers of the read/write accessor partner read access to the guaranteed order. Only applicable if read_write_partner_id is set in the guaranteed order.',
          })
          .exactOptional(),
        removedAdvertisers: z
          .array(z.string())
          .meta({
            description: 'The advertisers to remove as read accessors to the guaranteed order.',
          })
          .exactOptional(),
      }),
    )
    .output(EditGuaranteedOrderReadAccessorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySourceGroups: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(ListInventorySourceGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventorySourceGroups: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the inventory source group. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        inventorySourceGroupId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the inventory source group. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the inventory source group.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(InventorySourceGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySourceGroupsInventorySourceGroupId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        inventorySourceGroupId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(InventorySourceGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InventorySourceGroupsInventorySourceGroupId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        inventorySourceGroupId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        inventorySourceGroupId: z.string(),
        advertiserId: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(ListAssignedInventorySourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        inventorySourceGroupId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
        assignedInventorySourceId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the assigned inventory source. The ID is only unique within a given inventory source group. It may be reused in other contexts.',
            readOnly: true,
          })
          .exactOptional(),
        inventorySourceId: z
          .string()
          .meta({ description: 'Required. The ID of the inventory source entity being targeted.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the assigned inventory source.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(AssignedInventorySourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          inventorySourceGroupId: z.string(),
          assignedInventorySourceId: z.string(),
          advertiserId: z.string().exactOptional(),
          partnerId: z.string().exactOptional(),
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEdit: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        inventorySourceGroupId: z.string(),
        advertiserId: z
          .string()
          .meta({
            description:
              'The ID of the advertiser that owns the parent inventory source group. The parent partner does not have access to these assigned inventory sources.',
          })
          .exactOptional(),
        createdAssignedInventorySources: z
          .array(AssignedInventorySourceSchema)
          .meta({
            description:
              'The assigned inventory sources to create in bulk, specified as a list of AssignedInventorySources.',
          })
          .exactOptional(),
        deletedAssignedInventorySources: z
          .array(z.string())
          .meta({
            description:
              'The IDs of the assigned inventory sources to delete in bulk, specified as a list of assigned_inventory_source_ids.',
          })
          .exactOptional(),
        partnerId: z
          .string()
          .meta({
            description:
              'The ID of the partner that owns the inventory source group. Only this partner has write access to these assigned inventory sources.',
          })
          .exactOptional(),
      }),
    )
    .output(BulkEditAssignedInventorySourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(ListInventorySourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventorySources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
        commitment: z
          .enum([
            'INVENTORY_SOURCE_COMMITMENT_UNSPECIFIED',
            'INVENTORY_SOURCE_COMMITMENT_GUARANTEED',
            'INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED',
          ])
          .meta({
            description:
              'Whether the inventory source has a guaranteed or non-guaranteed delivery.',
          })
          .exactOptional(),
        creativeConfigs: z
          .array(CreativeConfigSchema)
          .meta({
            description:
              'The creative requirements of the inventory source. Not applicable for auction packages.',
          })
          .exactOptional(),
        dealId: z
          .string()
          .meta({
            description:
              'The ID in the exchange space that uniquely identifies the inventory source. Must be unique across buyers within each exchange but not necessarily unique across exchanges.',
          })
          .exactOptional(),
        deliveryMethod: z
          .enum([
            'INVENTORY_SOURCE_DELIVERY_METHOD_UNSPECIFIED',
            'INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC',
            'INVENTORY_SOURCE_DELIVERY_METHOD_TAG',
          ])
          .meta({
            description:
              'The delivery method of the inventory source. * For non-guaranteed inventory sources, the only acceptable value is `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`. * For guaranteed inventory sources, acceptable values are `INVENTORY_SOURCE_DELIVERY_METHOD_TAG` and `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'The display name of the inventory source. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        exchange: z
          .enum([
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
          ])
          .meta({ description: 'The exchange to which the inventory source belongs.' })
          .exactOptional(),
        guaranteedOrderId: z
          .string()
          .meta({
            description:
              'Immutable. The ID of the guaranteed order that this inventory source belongs to. Only applicable when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`.',
          })
          .exactOptional(),
        inventorySourceId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the inventory source. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        inventorySourceProductType: z
          .enum([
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
          ])
          .meta({
            description:
              'Output only. The product type of the inventory source, denoting the way through which it sells inventory.',
            readOnly: true,
          })
          .exactOptional(),
        inventorySourceType: z
          .enum([
            'INVENTORY_SOURCE_TYPE_UNSPECIFIED',
            'INVENTORY_SOURCE_TYPE_PRIVATE',
            'INVENTORY_SOURCE_TYPE_AUCTION_PACKAGE',
          ])
          .meta({ description: 'Denotes the type of the inventory source.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the inventory source.',
            readOnly: true,
          })
          .exactOptional(),
        publisherName: z
          .string()
          .meta({ description: 'The publisher/seller name of the inventory source.' })
          .exactOptional(),
        rateDetails: RateDetailsSchema.meta({
          description: 'Required. The rate details of the inventory source.',
        }).exactOptional(),
        readAdvertiserIds: z
          .array(z.string())
          .meta({
            description:
              'Output only. The IDs of advertisers with read-only access to the inventory source.',
            readOnly: true,
          })
          .exactOptional(),
        readPartnerIds: z
          .array(z.string())
          .meta({
            description:
              'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
            readOnly: true,
          })
          .exactOptional(),
        readWriteAccessors: InventorySourceAccessorsSchema.meta({
          description:
            'The partner or advertisers that have read/write access to the inventory source. Output only when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`, in which case the read/write accessors are inherited from the parent guaranteed order. Required when commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED`. If commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED` and a partner is set in this field, all advertisers under this partner will automatically have read-only access to the inventory source. These advertisers will not be included in read_advertiser_ids.',
        }).exactOptional(),
        status: InventorySourceStatusSchema.meta({
          description: 'The status settings of the inventory source.',
        }).exactOptional(),
        subSitePropertyId: z
          .string()
          .meta({
            description:
              'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
          })
          .exactOptional(),
        timeRange: TimeRangeSchema.meta({
          description: 'The time range when this inventory source starts and stops serving.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(InventorySourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventorySourcesInventorySourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        inventorySourceId: z.string(),
        partnerId: z.string().exactOptional(),
      }),
    )
    .output(InventorySourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2InventorySourcesInventorySourceId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        inventorySourceId: z.string(),
        advertiserId: z.string().exactOptional(),
        partnerId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        commitment: z
          .enum([
            'INVENTORY_SOURCE_COMMITMENT_UNSPECIFIED',
            'INVENTORY_SOURCE_COMMITMENT_GUARANTEED',
            'INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED',
          ])
          .meta({
            description:
              'Whether the inventory source has a guaranteed or non-guaranteed delivery.',
          })
          .exactOptional(),
        creativeConfigs: z
          .array(CreativeConfigSchema)
          .meta({
            description:
              'The creative requirements of the inventory source. Not applicable for auction packages.',
          })
          .exactOptional(),
        dealId: z
          .string()
          .meta({
            description:
              'The ID in the exchange space that uniquely identifies the inventory source. Must be unique across buyers within each exchange but not necessarily unique across exchanges.',
          })
          .exactOptional(),
        deliveryMethod: z
          .enum([
            'INVENTORY_SOURCE_DELIVERY_METHOD_UNSPECIFIED',
            'INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC',
            'INVENTORY_SOURCE_DELIVERY_METHOD_TAG',
          ])
          .meta({
            description:
              'The delivery method of the inventory source. * For non-guaranteed inventory sources, the only acceptable value is `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`. * For guaranteed inventory sources, acceptable values are `INVENTORY_SOURCE_DELIVERY_METHOD_TAG` and `INVENTORY_SOURCE_DELIVERY_METHOD_PROGRAMMATIC`.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'The display name of the inventory source. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        exchange: z
          .enum([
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
          ])
          .meta({ description: 'The exchange to which the inventory source belongs.' })
          .exactOptional(),
        guaranteedOrderId: z
          .string()
          .meta({
            description:
              'Immutable. The ID of the guaranteed order that this inventory source belongs to. Only applicable when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`.',
          })
          .exactOptional(),
        inventorySourceProductType: z
          .enum([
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
          ])
          .meta({
            description:
              'Output only. The product type of the inventory source, denoting the way through which it sells inventory.',
            readOnly: true,
          })
          .exactOptional(),
        inventorySourceType: z
          .enum([
            'INVENTORY_SOURCE_TYPE_UNSPECIFIED',
            'INVENTORY_SOURCE_TYPE_PRIVATE',
            'INVENTORY_SOURCE_TYPE_AUCTION_PACKAGE',
          ])
          .meta({ description: 'Denotes the type of the inventory source.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name of the inventory source.',
            readOnly: true,
          })
          .exactOptional(),
        publisherName: z
          .string()
          .meta({ description: 'The publisher/seller name of the inventory source.' })
          .exactOptional(),
        rateDetails: RateDetailsSchema.meta({
          description: 'Required. The rate details of the inventory source.',
        }).exactOptional(),
        readAdvertiserIds: z
          .array(z.string())
          .meta({
            description:
              'Output only. The IDs of advertisers with read-only access to the inventory source.',
            readOnly: true,
          })
          .exactOptional(),
        readPartnerIds: z
          .array(z.string())
          .meta({
            description:
              'Output only. The IDs of partners with read-only access to the inventory source. All advertisers of partners in this field inherit read-only access to the inventory source.',
            readOnly: true,
          })
          .exactOptional(),
        readWriteAccessors: InventorySourceAccessorsSchema.meta({
          description:
            'The partner or advertisers that have read/write access to the inventory source. Output only when commitment is `INVENTORY_SOURCE_COMMITMENT_GUARANTEED`, in which case the read/write accessors are inherited from the parent guaranteed order. Required when commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED`. If commitment is `INVENTORY_SOURCE_COMMITMENT_NON_GUARANTEED` and a partner is set in this field, all advertisers under this partner will automatically have read-only access to the inventory source. These advertisers will not be included in read_advertiser_ids.',
        }).exactOptional(),
        status: InventorySourceStatusSchema.meta({
          description: 'The status settings of the inventory source.',
        }).exactOptional(),
        subSitePropertyId: z
          .string()
          .meta({
            description:
              'Immutable. The unique ID of the sub-site property assigned to this inventory source.',
          })
          .exactOptional(),
        timeRange: TimeRangeSchema.meta({
          description: 'The time range when this inventory source starts and stops serving.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp when the inventory source was last updated. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(InventorySourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventorySourcesInventorySourceIdEditInventorySourceReadWriteAccessors: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        inventorySourceId: z.string(),
        advertisersUpdate: EditInventorySourceReadWriteAccessorsRequestAdvertisersUpdateSchema.meta(
          {
            description:
              'The advertisers to add or remove from the list of advertisers that have read/write access to the inventory source. This change will remove an existing partner read/write accessor.',
          },
        ).exactOptional(),
        assignPartner: z
          .boolean()
          .meta({
            description:
              'Set the partner context as read/write accessor of the inventory source. This will remove all other current read/write advertiser accessors.',
          })
          .exactOptional(),
        partnerId: z
          .string()
          .meta({
            description:
              'Required. The partner context by which the accessors change is being made.',
          })
          .exactOptional(),
      }),
    )
    .output(InventorySourceAccessorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Partners: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPartnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        partnerId: z.string(),
      }),
    )
    .output(PartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerIdChannels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        partnerId: z.string(),
        advertiserId: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PartnersPartnerIdChannels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        partnerId: z.string(),
        advertiserId: z.string().exactOptional(),
        channelId: z
          .string()
          .meta({
            description: 'Output only. The unique ID of the channel. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the channel.', readOnly: true })
          .exactOptional(),
        negativelyTargetedLineItemCount: z
          .string()
          .meta({
            description:
              'Output only. Number of line items that are directly targeting this channel negatively.',
            readOnly: true,
          })
          .exactOptional(),
        positivelyTargetedLineItemCount: z
          .string()
          .meta({
            description:
              'Output only. Number of line items that are directly targeting this channel positively.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PartnersPartnerIdChannelsChannelId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        partnerId: z.string(),
        channelId: z.string(),
        advertiserId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the channel. Must be UTF-8 encoded with a maximum length of 240 bytes.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the channel.', readOnly: true })
          .exactOptional(),
        negativelyTargetedLineItemCount: z
          .string()
          .meta({
            description:
              'Output only. Number of line items that are directly targeting this channel negatively.',
            readOnly: true,
          })
          .exactOptional(),
        positivelyTargetedLineItemCount: z
          .string()
          .meta({
            description:
              'Output only. Number of line items that are directly targeting this channel positively.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerIdChannelsChannelIdSites: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        partnerId: z.string(),
        channelId: z.string(),
        advertiserId: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListSitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        partnerId: z.string(),
        channelId: z.string(),
        urlOrAppId: z.string(),
        advertiserId: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PartnersPartnerIdChannelsChannelIdSitesBulkEdit: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        partnerId: z.string(),
        channelId: z.string(),
        advertiserId: z
          .string()
          .meta({ description: 'The ID of the advertiser that owns the parent channel.' })
          .exactOptional(),
        createdSites: z
          .array(SiteSchema)
          .meta({ description: 'The sites to create in batch, specified as a list of Sites.' })
          .exactOptional(),
        deletedSites: z
          .array(z.string())
          .meta({
            description:
              'The sites to delete in batch, specified as a list of site url_or_app_ids.',
          })
          .exactOptional(),
      }),
    )
    .output(BulkEditSitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PartnersPartnerIdChannelsChannelIdSitesReplace: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        partnerId: z.string(),
        channelId: z.string(),
        advertiserId: z
          .string()
          .meta({ description: 'The ID of the advertiser that owns the parent channel.' })
          .exactOptional(),
        newSites: z
          .array(SiteSchema)
          .meta({
            description:
              'The sites that will replace the existing sites assigned to the channel, specified as a list of Sites.',
          })
          .exactOptional(),
      }),
    )
    .output(ReplaceSitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        partnerId: z.string(),
        targetingType: z.enum([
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPartnerAssignedTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        partnerId: z.string(),
        targetingType: z.enum([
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
        ageRangeDetails: AgeRangeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Age range details. This field will be populated when the targeting_type is `TARGETING_TYPE_AGE_RANGE`.',
        }).exactOptional(),
        appCategoryDetails: AppCategoryAssignedTargetingOptionDetailsSchema.meta({
          description:
            'App category details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP_CATEGORY`.',
        }).exactOptional(),
        appDetails: AppAssignedTargetingOptionDetailsSchema.meta({
          description:
            'App details. This field will be populated when the targeting_type is `TARGETING_TYPE_APP`.',
        }).exactOptional(),
        assignedTargetingOptionId: z
          .string()
          .meta({
            description:
              'Output only. The unique ID of the assigned targeting option. The ID is only unique within a given resource and targeting type. It may be reused in other contexts.',
            readOnly: true,
          })
          .exactOptional(),
        assignedTargetingOptionIdAlias: z
          .string()
          .meta({
            description:
              'Output only. An alias for the assigned_targeting_option_id. This value can be used in place of `assignedTargetingOptionId` when retrieving or deleting existing targeting. This field will only be supported for all assigned targeting options of the following targeting types: * `TARGETING_TYPE_AGE_RANGE` * `TARGETING_TYPE_DEVICE_TYPE` * `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION` * `TARGETING_TYPE_ENVIRONMENT` * `TARGETING_TYPE_EXCHANGE` * `TARGETING_TYPE_GENDER` * `TARGETING_TYPE_HOUSEHOLD_INCOME` * `TARGETING_TYPE_NATIVE_CONTENT_POSITION` * `TARGETING_TYPE_OMID` * `TARGETING_TYPE_PARENTAL_STATUS` * `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION` * `TARGETING_TYPE_VIDEO_PLAYER_SIZE` * `TARGETING_TYPE_VIEWABILITY` This field is also supported for line item assigned targeting options of the following targeting types: * `TARGETING_TYPE_CONTENT_INSTREAM_POSITION` * `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`',
            readOnly: true,
          })
          .exactOptional(),
        audienceGroupDetails: AudienceGroupAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Audience targeting details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIENCE_GROUP`. You can only target one audience group option per resource.',
        }).exactOptional(),
        audioContentTypeDetails: AudioContentTypeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Audio content type details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUDIO_CONTENT_TYPE`.',
        }).exactOptional(),
        authorizedSellerStatusDetails:
          AuthorizedSellerStatusAssignedTargetingOptionDetailsSchema.meta({
            description:
              "Authorized seller status details. This field will be populated when the targeting_type is `TARGETING_TYPE_AUTHORIZED_SELLER_STATUS`. You can only target one authorized seller status option per resource. If a resource doesn't have an authorized seller status option, all authorized sellers indicated as DIRECT or RESELLER in the ads.txt file are targeted by default.",
          }).exactOptional(),
        browserDetails: BrowserAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Browser details. This field will be populated when the targeting_type is `TARGETING_TYPE_BROWSER`.',
        }).exactOptional(),
        businessChainDetails: BusinessChainAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Business chain details. This field will be populated when the targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
        }).exactOptional(),
        carrierAndIspDetails: CarrierAndIspAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Carrier and ISP details. This field will be populated when the targeting_type is `TARGETING_TYPE_CARRIER_AND_ISP`.',
        }).exactOptional(),
        categoryDetails: CategoryAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Category details. This field will be populated when the targeting_type is `TARGETING_TYPE_CATEGORY`. Targeting a category will also target its subcategories. If a category is excluded from targeting and a subcategory is included, the exclusion will take precedence.',
        }).exactOptional(),
        channelDetails: ChannelAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_CHANNEL`.',
        }).exactOptional(),
        contentDurationDetails: ContentDurationAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Content duration details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_DURATION`.',
        }).exactOptional(),
        contentGenreDetails: ContentGenreAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Content genre details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_GENRE`.',
        }).exactOptional(),
        contentInstreamPositionDetails:
          ContentInstreamPositionAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Content instream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_INSTREAM_POSITION`.',
          }).exactOptional(),
        contentOutstreamPositionDetails:
          ContentOutstreamPositionAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Content outstream position details. This field will be populated when the targeting_type is `TARGETING_TYPE_CONTENT_OUTSTREAM_POSITION`.',
          }).exactOptional(),
        contentStreamTypeDetails: ContentStreamTypeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Content duration details. This field will be populated when the TargetingType is `TARGETING_TYPE_CONTENT_STREAM_TYPE`.',
        }).exactOptional(),
        dayAndTimeDetails: DayAndTimeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Day and time details. This field will be populated when the targeting_type is `TARGETING_TYPE_DAY_AND_TIME`.',
        }).exactOptional(),
        deviceMakeModelDetails: DeviceMakeModelAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Device make and model details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_MAKE_MODEL`.',
        }).exactOptional(),
        deviceTypeDetails: DeviceTypeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Device Type details. This field will be populated when the targeting_type is `TARGETING_TYPE_DEVICE_TYPE`.',
        }).exactOptional(),
        digitalContentLabelExclusionDetails:
          DigitalContentLabelAssignedTargetingOptionDetailsSchema.meta({
            description:
              "Digital content label details. This field will be populated when the targeting_type is `TARGETING_TYPE_DIGITAL_CONTENT_LABEL_EXCLUSION`. Digital content labels are targeting exclusions. Advertiser level digital content label exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude content labels in addition to advertiser exclusions, but can't override them. A line item won't serve if all the digital content labels are excluded.",
          }).exactOptional(),
        environmentDetails: EnvironmentAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Environment details. This field will be populated when the targeting_type is `TARGETING_TYPE_ENVIRONMENT`.',
        }).exactOptional(),
        exchangeDetails: ExchangeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_EXCHANGE`.',
        }).exactOptional(),
        genderDetails: GenderAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Gender details. This field will be populated when the targeting_type is `TARGETING_TYPE_GENDER`.',
        }).exactOptional(),
        geoRegionDetails: GeoRegionAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Geographic region details. This field will be populated when the targeting_type is `TARGETING_TYPE_GEO_REGION`.',
        }).exactOptional(),
        householdIncomeDetails: HouseholdIncomeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Household income details. This field will be populated when the targeting_type is `TARGETING_TYPE_HOUSEHOLD_INCOME`.',
        }).exactOptional(),
        inheritance: z
          .enum([
            'INHERITANCE_UNSPECIFIED',
            'NOT_INHERITED',
            'INHERITED_FROM_PARTNER',
            'INHERITED_FROM_ADVERTISER',
          ])
          .meta({
            description: 'Output only. The inheritance status of the assigned targeting option.',
            readOnly: true,
          })
          .exactOptional(),
        inventorySourceDetails: InventorySourceAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Inventory source details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE`.',
        }).exactOptional(),
        inventorySourceGroupDetails: InventorySourceGroupAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Inventory source group details. This field will be populated when the targeting_type is `TARGETING_TYPE_INVENTORY_SOURCE_GROUP`.',
        }).exactOptional(),
        keywordDetails: KeywordAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_KEYWORD`. A maximum of 5000 direct negative keywords can be assigned to a resource. No limit on number of positive keywords that can be assigned.',
        }).exactOptional(),
        languageDetails: LanguageAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Language details. This field will be populated when the targeting_type is `TARGETING_TYPE_LANGUAGE`.',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. The resource name for this assigned targeting option.',
            readOnly: true,
          })
          .exactOptional(),
        nativeContentPositionDetails:
          NativeContentPositionAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Native content position details. This field will be populated when the targeting_type is `TARGETING_TYPE_NATIVE_CONTENT_POSITION`.',
          }).exactOptional(),
        negativeKeywordListDetails: NegativeKeywordListAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Keyword details. This field will be populated when the targeting_type is `TARGETING_TYPE_NEGATIVE_KEYWORD_LIST`. A maximum of 4 negative keyword lists can be assigned to a resource.',
        }).exactOptional(),
        omidDetails: OmidAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Open Measurement enabled inventory details. This field will be populated when the targeting_type is `TARGETING_TYPE_OMID`.',
        }).exactOptional(),
        onScreenPositionDetails: OnScreenPositionAssignedTargetingOptionDetailsSchema.meta({
          description:
            'On screen position details. This field will be populated when the targeting_type is `TARGETING_TYPE_ON_SCREEN_POSITION`.',
        }).exactOptional(),
        operatingSystemDetails: OperatingSystemAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Operating system details. This field will be populated when the targeting_type is `TARGETING_TYPE_OPERATING_SYSTEM`.',
        }).exactOptional(),
        parentalStatusDetails: ParentalStatusAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Parental status details. This field will be populated when the targeting_type is `TARGETING_TYPE_PARENTAL_STATUS`.',
        }).exactOptional(),
        poiDetails: PoiAssignedTargetingOptionDetailsSchema.meta({
          description:
            'POI details. This field will be populated when the targeting_type is `TARGETING_TYPE_POI`.',
        }).exactOptional(),
        proximityLocationListDetails:
          ProximityLocationListAssignedTargetingOptionDetailsSchema.meta({
            description:
              'Proximity location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_PROXIMITY_LOCATION_LIST`.',
          }).exactOptional(),
        regionalLocationListDetails: RegionalLocationListAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Regional location list details. This field will be populated when the targeting_type is `TARGETING_TYPE_REGIONAL_LOCATION_LIST`.',
        }).exactOptional(),
        sensitiveCategoryExclusionDetails:
          SensitiveCategoryAssignedTargetingOptionDetailsSchema.meta({
            description:
              "Sensitive category details. This field will be populated when the targeting_type is `TARGETING_TYPE_SENSITIVE_CATEGORY_EXCLUSION`. Sensitive categories are targeting exclusions. Advertiser level sensitive category exclusions, if set, are always applied in serving (even though they aren't visible in resource settings). Resource settings can exclude sensitive categories in addition to advertiser exclusions, but can't override them.",
          }).exactOptional(),
        sessionPositionDetails: SessionPositionAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Session position details. This field will be populated when the targeting_type is `TARGETING_TYPE_SESSION_POSITION`.',
        }).exactOptional(),
        subExchangeDetails: SubExchangeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Sub-exchange details. This field will be populated when the targeting_type is `TARGETING_TYPE_SUB_EXCHANGE`.',
        }).exactOptional(),
        thirdPartyVerifierDetails: ThirdPartyVerifierAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Third party verification details. This field will be populated when the targeting_type is `TARGETING_TYPE_THIRD_PARTY_VERIFIER`.',
        }).exactOptional(),
        urlDetails: UrlAssignedTargetingOptionDetailsSchema.meta({
          description:
            'URL details. This field will be populated when the targeting_type is `TARGETING_TYPE_URL`.',
        }).exactOptional(),
        userRewardedContentDetails: UserRewardedContentAssignedTargetingOptionDetailsSchema.meta({
          description:
            'User rewarded content details. This field will be populated when the targeting_type is `TARGETING_TYPE_USER_REWARDED_CONTENT`.',
        }).exactOptional(),
        videoPlayerSizeDetails: VideoPlayerSizeAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Video player size details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIDEO_PLAYER_SIZE`.',
        }).exactOptional(),
        viewabilityDetails: ViewabilityAssignedTargetingOptionDetailsSchema.meta({
          description:
            'Viewability details. This field will be populated when the targeting_type is `TARGETING_TYPE_VIEWABILITY`. You can only target one viewability option per resource.',
        }).exactOptional(),
        youtubeChannelDetails: YoutubeChannelAssignedTargetingOptionDetailsSchema.meta({
          description:
            'YouTube channel details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_CHANNEL`.',
        }).exactOptional(),
        youtubeVideoDetails: YoutubeVideoAssignedTargetingOptionDetailsSchema.meta({
          description:
            'YouTube video details. This field will be populated when the targeting_type is `TARGETING_TYPE_YOUTUBE_VIDEO`.',
        }).exactOptional(),
      }),
    )
    .output(AssignedTargetingOptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          partnerId: z.string(),
          targetingType: z.enum([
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
          assignedTargetingOptionId: z.string(),
        }),
      )
      .output(AssignedTargetingOptionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionId:
    t.procedure
      .input(
        z.object({
          '$.xgafv': z.enum(['1', '2']).exactOptional(),
          access_token: z.string().exactOptional(),
          alt: z.enum(['json', 'media', 'proto']).exactOptional(),
          callback: z.string().exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          upload_protocol: z.string().exactOptional(),
          uploadType: z.string().exactOptional(),
          partnerId: z.string(),
          targetingType: z.enum([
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
          assignedTargetingOptionId: z.string(),
        }),
      )
      .output(EmptySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV2PartnersPartnerIdEditAssignedTargetingOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        partnerId: z.string(),
        createRequests: z
          .array(CreateAssignedTargetingOptionsRequestSchema)
          .meta({
            description:
              'The assigned targeting options to create in batch, specified as a list of `CreateAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
          })
          .exactOptional(),
        deleteRequests: z
          .array(DeleteAssignedTargetingOptionsRequestSchema)
          .meta({
            description:
              'The assigned targeting options to delete in batch, specified as a list of `DeleteAssignedTargetingOptionsRequest`. Supported targeting types: * `TARGETING_TYPE_CHANNEL`',
          })
          .exactOptional(),
      }),
    )
    .output(BulkEditPartnerAssignedTargetingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Sdfdownloadtasks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z
          .string()
          .meta({ description: 'The ID of the advertiser to download SDF for.' })
          .exactOptional(),
        idFilter: IdFilterSchema.meta({
          description: 'Filters on entities by their entity IDs.',
        }).exactOptional(),
        inventorySourceFilter: InventorySourceFilterSchema.meta({
          description: 'Filters on Inventory Sources by their IDs.',
        }).exactOptional(),
        parentEntityFilter: ParentEntityFilterSchema.meta({
          description:
            'Filters on selected file types. The entities in each file are filtered by a chosen set of filter entities. The filter entities must be the same type as, or a parent type of, the selected file types.',
        }).exactOptional(),
        partnerId: z
          .string()
          .meta({ description: 'The ID of the partner to download SDF for.' })
          .exactOptional(),
        version: z
          .enum([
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
          ])
          .meta({
            description:
              'Required. The SDF version of the downloaded file. If set to `SDF_VERSION_UNSPECIFIED`, this will default to the version specified by the advertiser or partner identified by `root_id`. An advertiser inherits its SDF version from its partner unless configured otherwise.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TargetingTypesTargetingTypeTargetingOptions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        targetingType: z.enum([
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
        advertiserId: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTargetingOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        targetingType: z.enum([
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
        targetingOptionId: z.string(),
        advertiserId: z.string().exactOptional(),
      }),
    )
    .output(TargetingOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TargetingTypesTargetingTypeTargetingOptionsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        targetingType: z.enum([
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
        advertiserId: z
          .string()
          .meta({
            description: 'Required. The Advertiser this request is being made in the context of.',
          })
          .exactOptional(),
        businessChainSearchTerms: BusinessChainSearchTermsSchema.meta({
          description:
            'Search terms for Business Chain targeting options. Can only be used when targeting_type is `TARGETING_TYPE_BUSINESS_CHAIN`.',
        }).exactOptional(),
        geoRegionSearchTerms: GeoRegionSearchTermsSchema.meta({
          description:
            'Search terms for geo region targeting options. Can only be used when targeting_type is `TARGETING_TYPE_GEO_REGION`.',
        }).exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'Requested page size. Must be between `1` and `200`. If unspecified will default to `100`. Returns error code `INVALID_ARGUMENT` if an invalid value is specified.',
          })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description:
              'A token identifying a page of results the server should return. Typically, this is the value of next_page_token returned from the previous call to `SearchTargetingOptions` method. If not specified, the first page of results will be returned.',
          })
          .exactOptional(),
        poiSearchTerms: PoiSearchTermsSchema.meta({
          description:
            'Search terms for POI targeting options. Can only be used when targeting_type is `TARGETING_TYPE_POI`.',
        }).exactOptional(),
      }),
    )
    .output(SearchTargetingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Users: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Users: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        assignedUserRoles: z
          .array(AssignedUserRoleSchema)
          .meta({
            description:
              'The assigned user roles. Required in CreateUser. Output only in UpdateUser. Can only be updated through BulkEditAssignedUserRoles.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the user. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'Required. Immutable. The email address used to identify the user.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the user.', readOnly: true })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description: 'Output only. The unique ID of the user. Assigned by the system.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UsersUserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2UsersUserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2UsersUserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
        updateMask: z.string().exactOptional(),
        assignedUserRoles: z
          .array(AssignedUserRoleSchema)
          .meta({
            description:
              'The assigned user roles. Required in CreateUser. Output only in UpdateUser. Can only be updated through BulkEditAssignedUserRoles.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the user. Must be UTF-8 encoded with a maximum size of 240 bytes.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'Required. Immutable. The email address used to identify the user.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the user.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UsersUserIdBulkEditAssignedUserRoles: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
        createdAssignedUserRoles: z
          .array(AssignedUserRoleSchema)
          .meta({
            description:
              'The assigned user roles to create in batch, specified as a list of AssignedUserRoles.',
          })
          .exactOptional(),
        deletedAssignedUserRoles: z
          .array(z.string())
          .meta({
            description:
              'The assigned user roles to delete in batch, specified as a list of assigned_user_role_ids. The format of assigned_user_role_id is `entityType-entityid`, for example `partner-123`.',
          })
          .exactOptional(),
      }),
    )
    .output(BulkEditAssignedUserRolesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
