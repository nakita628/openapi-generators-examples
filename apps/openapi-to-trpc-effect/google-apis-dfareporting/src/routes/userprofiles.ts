import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountActiveAdSummarySchema,
  AccountPermissionGroupSchema,
  AccountPermissionGroupsListResponseSchema,
  AccountPermissionSchema,
  AccountPermissionsListResponseSchema,
  AccountSchema,
  AccountUserProfileSchema,
  AccountUserProfilesListResponseSchema,
  AccountsListResponseSchema,
  ActivitiesSchema,
  AdBlockingConfigurationSchema,
  AdSchema,
  AdsListResponseSchema,
  AdvertiserGroupSchema,
  AdvertiserGroupsListResponseSchema,
  AdvertiserLandingPagesListResponseSchema,
  AdvertiserSchema,
  AdvertisersListResponseSchema,
  AudienceSegmentGroupSchema,
  BrowsersListResponseSchema,
  CampaignCreativeAssociationSchema,
  CampaignCreativeAssociationsListResponseSchema,
  CampaignSchema,
  CampaignsListResponseSchema,
  ChangeLogSchema,
  ChangeLogsListResponseSchema,
  ChannelGroupingSchema,
  CitiesListResponseSchema,
  ClickTagSchema,
  ClickThroughUrlSchema,
  ClickThroughUrlSuffixPropertiesSchema,
  CompatibleFieldsSchema,
  ConnectionTypeSchema,
  ConnectionTypesListResponseSchema,
  ContentCategoriesListResponseSchema,
  ContentCategorySchema,
  ConversionSchema,
  ConversionsBatchInsertResponseSchema,
  ConversionsBatchUpdateResponseSchema,
  CountriesListResponseSchema,
  CountrySchema,
  CreativeAssetMetadataSchema,
  CreativeAssetSchema,
  CreativeAssetSelectionSchema,
  CreativeClickThroughUrlSchema,
  CreativeCustomEventSchema,
  CreativeFieldAssignmentSchema,
  CreativeFieldSchema,
  CreativeFieldValueSchema,
  CreativeFieldValuesListResponseSchema,
  CreativeFieldsListResponseSchema,
  CreativeGroupAssignmentSchema,
  CreativeGroupSchema,
  CreativeGroupsListResponseSchema,
  CreativeOptimizationConfigurationSchema,
  CreativeRotationSchema,
  CreativeSchema,
  CreativesListResponseSchema,
  CustomEventSchema,
  CustomEventsBatchInsertResponseSchema,
  CustomRichMediaEventsSchema,
  CustomViewabilityMetricSchema,
  DateRangeSchema,
  DayPartTargetingSchema,
  DeepLinkSchema,
  DefaultClickThroughEventTagPropertiesSchema,
  DeliveryScheduleSchema,
  DimensionFilterSchema,
  DimensionValueListSchema,
  DimensionValueSchema,
  DirectorySiteSchema,
  DirectorySiteSettingsSchema,
  DirectorySitesListResponseSchema,
  DynamicTargetingKeySchema,
  DynamicTargetingKeysListResponseSchema,
  EncryptionInfoSchema,
  EventTagOverrideSchema,
  EventTagSchema,
  EventTagsListResponseSchema,
  FileListSchema,
  FileSchema,
  FloodlightActivitiesGenerateTagResponseSchema,
  FloodlightActivitiesListResponseSchema,
  FloodlightActivityDynamicTagSchema,
  FloodlightActivityGroupSchema,
  FloodlightActivityGroupsListResponseSchema,
  FloodlightActivityPublisherDynamicTagSchema,
  FloodlightActivitySchema,
  FloodlightConfigurationSchema,
  FloodlightConfigurationsListResponseSchema,
  FsCommandSchema,
  GeoTargetingSchema,
  InventoryItemSchema,
  InventoryItemsListResponseSchema,
  KeyValueTargetingExpressionSchema,
  LandingPageSchema,
  LanguageTargetingSchema,
  LanguagesListResponseSchema,
  LastModifiedInfoSchema,
  ListPopulationRuleSchema,
  ListTargetingExpressionSchema,
  LookbackConfigurationSchema,
  MetrosListResponseSchema,
  MobileAppSchema,
  MobileAppsListResponseSchema,
  MobileCarrierSchema,
  MobileCarriersListResponseSchema,
  ObaIconSchema,
  ObjectFilterSchema,
  OmnitureSettingsSchema,
  OperatingSystemSchema,
  OperatingSystemVersionSchema,
  OperatingSystemVersionsListResponseSchema,
  OperatingSystemsListResponseSchema,
  OrderDocumentSchema,
  OrderDocumentsListResponseSchema,
  OrderSchema,
  OrdersListResponseSchema,
  PathFilterSchema,
  PlacementAssignmentSchema,
  PlacementGroupSchema,
  PlacementGroupsListResponseSchema,
  PlacementSchema,
  PlacementStrategiesListResponseSchema,
  PlacementStrategySchema,
  PlacementsGenerateTagsResponseSchema,
  PlacementsListResponseSchema,
  PlatformTypeSchema,
  PlatformTypesListResponseSchema,
  PostalCodeSchema,
  PostalCodesListResponseSchema,
  PricingScheduleSchema,
  ProjectSchema,
  ProjectsListResponseSchema,
  RecipientSchema,
  RegionsListResponseSchema,
  RemarketingListSchema,
  RemarketingListShareSchema,
  RemarketingListsListResponseSchema,
  ReportListSchema,
  ReportSchema,
  ReportsConfigurationSchema,
  SiteContactSchema,
  SiteSchema,
  SiteSettingsSchema,
  SiteVideoSettingsSchema,
  SitesListResponseSchema,
  SizeSchema,
  SizesListResponseSchema,
  SortedDimensionSchema,
  SubaccountSchema,
  SubaccountsListResponseSchema,
  TagSettingSchema,
  TagSettingsSchema,
  TargetWindowSchema,
  TargetableRemarketingListSchema,
  TargetableRemarketingListsListResponseSchema,
  TargetingTemplateSchema,
  TargetingTemplatesListResponseSchema,
  TechnologyTargetingSchema,
  ThirdPartyAuthenticationTokenSchema,
  ThirdPartyTrackingUrlSchema,
  UniversalAdIdSchema,
  UserDefinedVariableConfigurationSchema,
  UserProfileListSchema,
  UserProfileSchema,
  UserRolePermissionGroupSchema,
  UserRolePermissionGroupsListResponseSchema,
  UserRolePermissionSchema,
  UserRolePermissionsListResponseSchema,
  UserRoleSchema,
  UserRolesListResponseSchema,
  VideoFormatSchema,
  VideoFormatsListResponseSchema,
  VideoOffsetSchema,
  VideoSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const userprofilesRouter = t.router({
  getUserprofiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserProfileListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          summaryAccountId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountActiveAdSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountPermissionGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountPermissionGroupsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountPermissionGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountPermissionGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountPermissionsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountPermissionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountPermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountUserProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          subaccountId: Schema.optionalKey(Schema.String),
          userRoleId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUserProfilesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdAccountUserProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of the user profile. This is a read-only field that can be left blank.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
            }),
          ),
          advertiserFilter: Schema.optionalKey(
            ObjectFilterSchema.annotate({
              description:
                'Filter that describes which advertisers are visible to the user profile.',
            }),
          ),
          campaignFilter: Schema.optionalKey(
            ObjectFilterSchema.annotate({
              description: 'Filter that describes which campaigns are visible to the user profile.',
            }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comments for this user profile.' }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the user profile. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
            }),
          ),
          siteFilter: Schema.optionalKey(
            ObjectFilterSchema.annotate({
              description: 'Filter that describes which sites are visible to the user profile.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
            }),
          ),
          traffickerType: Schema.optionalKey(
            Schema.Literals([
              'INTERNAL_NON_TRAFFICKER',
              'INTERNAL_TRAFFICKER',
              'EXTERNAL_TRAFFICKER',
            ]).annotate({
              description: 'Trafficker type of this user profile. This is a read-only field.',
            }),
          ),
          userAccessType: Schema.optionalKey(
            Schema.Literals([
              'NORMAL_USER',
              'SUPER_USER',
              'INTERNAL_ADMINISTRATOR',
              'READ_ONLY_SUPER_USER',
            ]).annotate({
              description:
                'User type of the user profile. This is a read-only field that can be left blank.',
            }),
          ),
          userRoleFilter: Schema.optionalKey(
            ObjectFilterSchema.annotate({
              description:
                'Filter that describes which user roles are visible to the user profile.',
            }),
          ),
          userRoleId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User role ID of the user profile. This is a required field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUserProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdAccountUserProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of the user profile. This is a read-only field that can be left blank.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
            }),
          ),
          advertiserFilter: Schema.optionalKey(
            ObjectFilterSchema.annotate({
              description:
                'Filter that describes which advertisers are visible to the user profile.',
            }),
          ),
          campaignFilter: Schema.optionalKey(
            ObjectFilterSchema.annotate({
              description: 'Filter that describes which campaigns are visible to the user profile.',
            }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comments for this user profile.' }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the user profile. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
            }),
          ),
          siteFilter: Schema.optionalKey(
            ObjectFilterSchema.annotate({
              description: 'Filter that describes which sites are visible to the user profile.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
            }),
          ),
          traffickerType: Schema.optionalKey(
            Schema.Literals([
              'INTERNAL_NON_TRAFFICKER',
              'INTERNAL_TRAFFICKER',
              'EXTERNAL_TRAFFICKER',
            ]).annotate({
              description: 'Trafficker type of this user profile. This is a read-only field.',
            }),
          ),
          userAccessType: Schema.optionalKey(
            Schema.Literals([
              'NORMAL_USER',
              'SUPER_USER',
              'INTERNAL_ADMINISTRATOR',
              'READ_ONLY_SUPER_USER',
            ]).annotate({
              description:
                'User type of the user profile. This is a read-only field that can be left blank.',
            }),
          ),
          userRoleFilter: Schema.optionalKey(
            ObjectFilterSchema.annotate({
              description:
                'Filter that describes which user roles are visible to the user profile.',
            }),
          ),
          userRoleId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User role ID of the user profile. This is a required field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUserProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdAccountUserProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of the user profile. This is a read-only field that can be left blank.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
            }),
          ),
          advertiserFilter: Schema.optionalKey(
            ObjectFilterSchema.annotate({
              description:
                'Filter that describes which advertisers are visible to the user profile.',
            }),
          ),
          campaignFilter: Schema.optionalKey(
            ObjectFilterSchema.annotate({
              description: 'Filter that describes which campaigns are visible to the user profile.',
            }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comments for this user profile.' }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
            }),
          ),
          siteFilter: Schema.optionalKey(
            ObjectFilterSchema.annotate({
              description: 'Filter that describes which sites are visible to the user profile.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
            }),
          ),
          traffickerType: Schema.optionalKey(
            Schema.Literals([
              'INTERNAL_NON_TRAFFICKER',
              'INTERNAL_TRAFFICKER',
              'EXTERNAL_TRAFFICKER',
            ]).annotate({
              description: 'Trafficker type of this user profile. This is a read-only field.',
            }),
          ),
          userAccessType: Schema.optionalKey(
            Schema.Literals([
              'NORMAL_USER',
              'SUPER_USER',
              'INTERNAL_ADMINISTRATOR',
              'READ_ONLY_SUPER_USER',
            ]).annotate({
              description:
                'User type of the user profile. This is a read-only field that can be left blank.',
            }),
          ),
          userRoleFilter: Schema.optionalKey(
            ObjectFilterSchema.annotate({
              description:
                'Filter that describes which user roles are visible to the user profile.',
            }),
          ),
          userRoleId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User role ID of the user profile. This is a required field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUserProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountUserProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountUserProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountPermissionIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Account permissions assigned to this account.',
            }),
          ),
          accountProfile: Schema.optionalKey(
            Schema.Literals(['ACCOUNT_PROFILE_BASIC', 'ACCOUNT_PROFILE_STANDARD']).annotate({
              description:
                'Profile for this account. This is a read-only field that can be left blank.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this account is active.' }),
          ),
          activeAdsLimitTier: Schema.optionalKey(
            Schema.Literals([
              'ACTIVE_ADS_TIER_40K',
              'ACTIVE_ADS_TIER_75K',
              'ACTIVE_ADS_TIER_100K',
              'ACTIVE_ADS_TIER_200K',
              'ACTIVE_ADS_TIER_300K',
              'ACTIVE_ADS_TIER_500K',
              'ACTIVE_ADS_TIER_750K',
              'ACTIVE_ADS_TIER_1M',
            ]).annotate({ description: 'Maximum number of active ads allowed for this account.' }),
          ),
          activeViewOptOut: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to serve creatives with Active View tags. If disabled, viewability data will not be available for any impressions.',
            }),
          ),
          availablePermissionIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'User role permissions available to the user roles of this account.',
            }),
          ),
          countryId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the country associated with this account.',
            }),
          ),
          currencyId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of currency associated with this account. This is a required field. Acceptable values are: - "1" for USD - "2" for GBP - "3" for ESP - "4" for SEK - "5" for CAD - "6" for JPY - "7" for DEM - "8" for AUD - "9" for FRF - "10" for ITL - "11" for DKK - "12" for NOK - "13" for FIM - "14" for ZAR - "15" for IEP - "16" for NLG - "17" for EUR - "18" for KRW - "19" for TWD - "20" for SGD - "21" for CNY - "22" for HKD - "23" for NZD - "24" for MYR - "25" for BRL - "26" for PTE - "28" for CLP - "29" for TRY - "30" for ARS - "31" for PEN - "32" for ILS - "33" for CHF - "34" for VEF - "35" for COP - "36" for GTQ - "37" for PLN - "39" for INR - "40" for THB - "41" for IDR - "42" for CZK - "43" for RON - "44" for HUF - "45" for RUB - "46" for AED - "47" for BGN - "48" for HRK - "49" for MXN - "50" for NGN - "51" for EGP ',
            }),
          ),
          defaultCreativeSizeId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Default placement dimensions for this account.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of this account.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this account. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#account".',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Locale of this account. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
            }),
          ),
          maximumImageSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Maximum image size allowed for this account, in kilobytes. Value must be greater than or equal to 1.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this account. This is a required field, and must be less than 128 characters long and be globally unique.',
            }),
          ),
          nielsenOcrEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether campaigns created in this account will be enabled for Nielsen OCR reach ratings by default.',
            }),
          ),
          reportsConfiguration: Schema.optionalKey(
            ReportsConfigurationSchema.annotate({
              description: 'Reporting configuration of this account.',
            }),
          ),
          shareReportsWithTwitter: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Share Path to Conversion reports with Twitter.',
            }),
          ),
          teaserSizeLimit: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'File size limit in kilobytes of Rich Media teaser creatives. Acceptable values are 1 to 10240, inclusive.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountPermissionIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Account permissions assigned to this account.',
            }),
          ),
          accountProfile: Schema.optionalKey(
            Schema.Literals(['ACCOUNT_PROFILE_BASIC', 'ACCOUNT_PROFILE_STANDARD']).annotate({
              description:
                'Profile for this account. This is a read-only field that can be left blank.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this account is active.' }),
          ),
          activeAdsLimitTier: Schema.optionalKey(
            Schema.Literals([
              'ACTIVE_ADS_TIER_40K',
              'ACTIVE_ADS_TIER_75K',
              'ACTIVE_ADS_TIER_100K',
              'ACTIVE_ADS_TIER_200K',
              'ACTIVE_ADS_TIER_300K',
              'ACTIVE_ADS_TIER_500K',
              'ACTIVE_ADS_TIER_750K',
              'ACTIVE_ADS_TIER_1M',
            ]).annotate({ description: 'Maximum number of active ads allowed for this account.' }),
          ),
          activeViewOptOut: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to serve creatives with Active View tags. If disabled, viewability data will not be available for any impressions.',
            }),
          ),
          availablePermissionIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'User role permissions available to the user roles of this account.',
            }),
          ),
          countryId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the country associated with this account.',
            }),
          ),
          currencyId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of currency associated with this account. This is a required field. Acceptable values are: - "1" for USD - "2" for GBP - "3" for ESP - "4" for SEK - "5" for CAD - "6" for JPY - "7" for DEM - "8" for AUD - "9" for FRF - "10" for ITL - "11" for DKK - "12" for NOK - "13" for FIM - "14" for ZAR - "15" for IEP - "16" for NLG - "17" for EUR - "18" for KRW - "19" for TWD - "20" for SGD - "21" for CNY - "22" for HKD - "23" for NZD - "24" for MYR - "25" for BRL - "26" for PTE - "28" for CLP - "29" for TRY - "30" for ARS - "31" for PEN - "32" for ILS - "33" for CHF - "34" for VEF - "35" for COP - "36" for GTQ - "37" for PLN - "39" for INR - "40" for THB - "41" for IDR - "42" for CZK - "43" for RON - "44" for HUF - "45" for RUB - "46" for AED - "47" for BGN - "48" for HRK - "49" for MXN - "50" for NGN - "51" for EGP ',
            }),
          ),
          defaultCreativeSizeId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Default placement dimensions for this account.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of this account.' }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#account".',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Locale of this account. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
            }),
          ),
          maximumImageSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Maximum image size allowed for this account, in kilobytes. Value must be greater than or equal to 1.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this account. This is a required field, and must be less than 128 characters long and be globally unique.',
            }),
          ),
          nielsenOcrEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether campaigns created in this account will be enabled for Nielsen OCR reach ratings by default.',
            }),
          ),
          reportsConfiguration: Schema.optionalKey(
            ReportsConfigurationSchema.annotate({
              description: 'Reporting configuration of this account.',
            }),
          ),
          shareReportsWithTwitter: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Share Path to Conversion reports with Twitter.',
            }),
          ),
          teaserSizeLimit: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'File size limit in kilobytes of Rich Media teaser creatives. Acceptable values are 1 to 10240, inclusive.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          advertiserId: Schema.optionalKey(Schema.String),
          archived: Schema.optionalKey(Schema.Boolean),
          audienceSegmentIds: Schema.optionalKey(Schema.Array(Schema.String)),
          campaignIds: Schema.optionalKey(Schema.Array(Schema.String)),
          compatibility: Schema.optionalKey(
            Schema.Literals([
              'DISPLAY',
              'DISPLAY_INTERSTITIAL',
              'APP',
              'APP_INTERSTITIAL',
              'IN_STREAM_VIDEO',
              'IN_STREAM_AUDIO',
            ]),
          ),
          creativeIds: Schema.optionalKey(Schema.Array(Schema.String)),
          creativeOptimizationConfigurationIds: Schema.optionalKey(Schema.Array(Schema.String)),
          dynamicClickTracker: Schema.optionalKey(Schema.Boolean),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          landingPageIds: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          overriddenEventTagId: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          placementIds: Schema.optionalKey(Schema.Array(Schema.String)),
          remarketingListIds: Schema.optionalKey(Schema.Array(Schema.String)),
          searchString: Schema.optionalKey(Schema.String),
          sizeIds: Schema.optionalKey(Schema.Array(Schema.String)),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          sslCompliant: Schema.optionalKey(Schema.Boolean),
          sslRequired: Schema.optionalKey(Schema.Boolean),
          type: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'AD_SERVING_STANDARD_AD',
                'AD_SERVING_DEFAULT_AD',
                'AD_SERVING_CLICK_TRACKER',
                'AD_SERVING_TRACKING',
                'AD_SERVING_BRAND_SAFE_AD',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdAds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this ad. This is a read-only field that can be left blank.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this ad is active. When true, archived must be false.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser ID of this ad. This is a required field on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this ad is archived. When true, active must be false.',
            }),
          ),
          audienceSegmentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          campaignId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Campaign ID of this ad. This is a required field on insertion.',
            }),
          ),
          campaignIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
            }),
          ),
          clickThroughUrl: Schema.optionalKey(
            ClickThroughUrlSchema.annotate({
              description:
                'Click-through URL for this ad. This is a required field on insertion. Applicable when type is AD_SERVING_CLICK_TRACKER.',
            }),
          ),
          clickThroughUrlSuffixProperties: Schema.optionalKey(
            ClickThroughUrlSuffixPropertiesSchema.annotate({
              description:
                'Click-through URL suffix properties for this ad. Applies to the URL in the ad or (if overriding ad properties) the URL in the creative.',
            }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comments for this ad.' }),
          ),
          compatibility: Schema.optionalKey(
            Schema.Literals([
              'DISPLAY',
              'DISPLAY_INTERSTITIAL',
              'APP',
              'APP_INTERSTITIAL',
              'IN_STREAM_VIDEO',
              'IN_STREAM_AUDIO',
            ]).annotate({
              description:
                'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
            }),
          ),
          createInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description: 'Information about the creation of this ad. This is a read-only field.',
            }),
          ),
          creativeGroupAssignments: Schema.optionalKey(
            Schema.Array(CreativeGroupAssignmentSchema).annotate({
              description:
                'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
            }),
          ),
          creativeRotation: Schema.optionalKey(
            CreativeRotationSchema.annotate({
              description:
                'Creative rotation for this ad. Applicable when type is AD_SERVING_DEFAULT_AD, AD_SERVING_STANDARD_AD, or AD_SERVING_TRACKING. When type is AD_SERVING_DEFAULT_AD, this field should have exactly one creativeAssignment .',
            }),
          ),
          dayPartTargeting: Schema.optionalKey(
            DayPartTargetingSchema.annotate({
              description:
                'Time and day targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          defaultClickThroughEventTagProperties: Schema.optionalKey(
            DefaultClickThroughEventTagPropertiesSchema.annotate({
              description: 'Default click-through event tag properties for this ad.',
            }),
          ),
          deliverySchedule: Schema.optionalKey(
            DeliveryScheduleSchema.annotate({
              description:
                'Delivery schedule information for this ad. Applicable when type is AD_SERVING_STANDARD_AD or AD_SERVING_TRACKING. This field along with subfields priority and impressionRatio are required on insertion when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          dynamicClickTracker: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
            }),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          eventTagOverrides: Schema.optionalKey(
            Schema.Array(EventTagOverrideSchema).annotate({
              description: 'Event tag overrides for this ad.',
            }),
          ),
          geoTargeting: Schema.optionalKey(
            GeoTargetingSchema.annotate({
              description:
                'Geographical targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this ad. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this ad. This is a read-only, auto-generated field.',
            }),
          ),
          keyValueTargetingExpression: Schema.optionalKey(
            KeyValueTargetingExpressionSchema.annotate({
              description:
                'Key-value targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
            }),
          ),
          languageTargeting: Schema.optionalKey(
            LanguageTargetingSchema.annotate({
              description:
                'Language targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the most recent modification of this ad. This is a read-only field.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this ad. This is a required field and must be less than 256 characters long.',
            }),
          ),
          placementAssignments: Schema.optionalKey(
            Schema.Array(PlacementAssignmentSchema).annotate({
              description: 'Placement assignments for this ad.',
            }),
          ),
          remarketingListExpression: Schema.optionalKey(
            ListTargetingExpressionSchema.annotate({
              description:
                'Remarketing list targeting expression for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          size: Schema.optionalKey(
            SizeSchema.annotate({
              description: 'Size of this ad. Applicable when type is AD_SERVING_DEFAULT_AD.',
            }),
          ),
          sslCompliant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
            }),
          ),
          sslRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this ad. This is a read-only field that can be left blank.',
            }),
          ),
          targetingTemplateId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          technologyTargeting: Schema.optionalKey(
            TechnologyTargetingSchema.annotate({
              description:
                'Technology platform targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'AD_SERVING_STANDARD_AD',
              'AD_SERVING_DEFAULT_AD',
              'AD_SERVING_CLICK_TRACKER',
              'AD_SERVING_TRACKING',
              'AD_SERVING_BRAND_SAFE_AD',
            ]).annotate({
              description:
                'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdAds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this ad. This is a read-only field that can be left blank.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this ad is active. When true, archived must be false.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser ID of this ad. This is a required field on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this ad is archived. When true, active must be false.',
            }),
          ),
          audienceSegmentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          campaignId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Campaign ID of this ad. This is a required field on insertion.',
            }),
          ),
          campaignIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
            }),
          ),
          clickThroughUrl: Schema.optionalKey(
            ClickThroughUrlSchema.annotate({
              description:
                'Click-through URL for this ad. This is a required field on insertion. Applicable when type is AD_SERVING_CLICK_TRACKER.',
            }),
          ),
          clickThroughUrlSuffixProperties: Schema.optionalKey(
            ClickThroughUrlSuffixPropertiesSchema.annotate({
              description:
                'Click-through URL suffix properties for this ad. Applies to the URL in the ad or (if overriding ad properties) the URL in the creative.',
            }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comments for this ad.' }),
          ),
          compatibility: Schema.optionalKey(
            Schema.Literals([
              'DISPLAY',
              'DISPLAY_INTERSTITIAL',
              'APP',
              'APP_INTERSTITIAL',
              'IN_STREAM_VIDEO',
              'IN_STREAM_AUDIO',
            ]).annotate({
              description:
                'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
            }),
          ),
          createInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description: 'Information about the creation of this ad. This is a read-only field.',
            }),
          ),
          creativeGroupAssignments: Schema.optionalKey(
            Schema.Array(CreativeGroupAssignmentSchema).annotate({
              description:
                'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
            }),
          ),
          creativeRotation: Schema.optionalKey(
            CreativeRotationSchema.annotate({
              description:
                'Creative rotation for this ad. Applicable when type is AD_SERVING_DEFAULT_AD, AD_SERVING_STANDARD_AD, or AD_SERVING_TRACKING. When type is AD_SERVING_DEFAULT_AD, this field should have exactly one creativeAssignment .',
            }),
          ),
          dayPartTargeting: Schema.optionalKey(
            DayPartTargetingSchema.annotate({
              description:
                'Time and day targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          defaultClickThroughEventTagProperties: Schema.optionalKey(
            DefaultClickThroughEventTagPropertiesSchema.annotate({
              description: 'Default click-through event tag properties for this ad.',
            }),
          ),
          deliverySchedule: Schema.optionalKey(
            DeliveryScheduleSchema.annotate({
              description:
                'Delivery schedule information for this ad. Applicable when type is AD_SERVING_STANDARD_AD or AD_SERVING_TRACKING. This field along with subfields priority and impressionRatio are required on insertion when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          dynamicClickTracker: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
            }),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          eventTagOverrides: Schema.optionalKey(
            Schema.Array(EventTagOverrideSchema).annotate({
              description: 'Event tag overrides for this ad.',
            }),
          ),
          geoTargeting: Schema.optionalKey(
            GeoTargetingSchema.annotate({
              description:
                'Geographical targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this ad. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this ad. This is a read-only, auto-generated field.',
            }),
          ),
          keyValueTargetingExpression: Schema.optionalKey(
            KeyValueTargetingExpressionSchema.annotate({
              description:
                'Key-value targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
            }),
          ),
          languageTargeting: Schema.optionalKey(
            LanguageTargetingSchema.annotate({
              description:
                'Language targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the most recent modification of this ad. This is a read-only field.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this ad. This is a required field and must be less than 256 characters long.',
            }),
          ),
          placementAssignments: Schema.optionalKey(
            Schema.Array(PlacementAssignmentSchema).annotate({
              description: 'Placement assignments for this ad.',
            }),
          ),
          remarketingListExpression: Schema.optionalKey(
            ListTargetingExpressionSchema.annotate({
              description:
                'Remarketing list targeting expression for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          size: Schema.optionalKey(
            SizeSchema.annotate({
              description: 'Size of this ad. Applicable when type is AD_SERVING_DEFAULT_AD.',
            }),
          ),
          sslCompliant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
            }),
          ),
          sslRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this ad. This is a read-only field that can be left blank.',
            }),
          ),
          targetingTemplateId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          technologyTargeting: Schema.optionalKey(
            TechnologyTargetingSchema.annotate({
              description:
                'Technology platform targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'AD_SERVING_STANDARD_AD',
              'AD_SERVING_DEFAULT_AD',
              'AD_SERVING_CLICK_TRACKER',
              'AD_SERVING_TRACKING',
              'AD_SERVING_BRAND_SAFE_AD',
            ]).annotate({
              description:
                'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdAds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this ad. This is a read-only field that can be left blank.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this ad is active. When true, archived must be false.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser ID of this ad. This is a required field on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this ad is archived. When true, active must be false.',
            }),
          ),
          audienceSegmentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          campaignId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Campaign ID of this ad. This is a required field on insertion.',
            }),
          ),
          campaignIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
            }),
          ),
          clickThroughUrl: Schema.optionalKey(
            ClickThroughUrlSchema.annotate({
              description:
                'Click-through URL for this ad. This is a required field on insertion. Applicable when type is AD_SERVING_CLICK_TRACKER.',
            }),
          ),
          clickThroughUrlSuffixProperties: Schema.optionalKey(
            ClickThroughUrlSuffixPropertiesSchema.annotate({
              description:
                'Click-through URL suffix properties for this ad. Applies to the URL in the ad or (if overriding ad properties) the URL in the creative.',
            }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comments for this ad.' }),
          ),
          compatibility: Schema.optionalKey(
            Schema.Literals([
              'DISPLAY',
              'DISPLAY_INTERSTITIAL',
              'APP',
              'APP_INTERSTITIAL',
              'IN_STREAM_VIDEO',
              'IN_STREAM_AUDIO',
            ]).annotate({
              description:
                'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
            }),
          ),
          createInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description: 'Information about the creation of this ad. This is a read-only field.',
            }),
          ),
          creativeGroupAssignments: Schema.optionalKey(
            Schema.Array(CreativeGroupAssignmentSchema).annotate({
              description:
                'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
            }),
          ),
          creativeRotation: Schema.optionalKey(
            CreativeRotationSchema.annotate({
              description:
                'Creative rotation for this ad. Applicable when type is AD_SERVING_DEFAULT_AD, AD_SERVING_STANDARD_AD, or AD_SERVING_TRACKING. When type is AD_SERVING_DEFAULT_AD, this field should have exactly one creativeAssignment .',
            }),
          ),
          dayPartTargeting: Schema.optionalKey(
            DayPartTargetingSchema.annotate({
              description:
                'Time and day targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          defaultClickThroughEventTagProperties: Schema.optionalKey(
            DefaultClickThroughEventTagPropertiesSchema.annotate({
              description: 'Default click-through event tag properties for this ad.',
            }),
          ),
          deliverySchedule: Schema.optionalKey(
            DeliveryScheduleSchema.annotate({
              description:
                'Delivery schedule information for this ad. Applicable when type is AD_SERVING_STANDARD_AD or AD_SERVING_TRACKING. This field along with subfields priority and impressionRatio are required on insertion when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          dynamicClickTracker: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
            }),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          eventTagOverrides: Schema.optionalKey(
            Schema.Array(EventTagOverrideSchema).annotate({
              description: 'Event tag overrides for this ad.',
            }),
          ),
          geoTargeting: Schema.optionalKey(
            GeoTargetingSchema.annotate({
              description:
                'Geographical targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this ad. This is a read-only, auto-generated field.',
            }),
          ),
          keyValueTargetingExpression: Schema.optionalKey(
            KeyValueTargetingExpressionSchema.annotate({
              description:
                'Key-value targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
            }),
          ),
          languageTargeting: Schema.optionalKey(
            LanguageTargetingSchema.annotate({
              description:
                'Language targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the most recent modification of this ad. This is a read-only field.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this ad. This is a required field and must be less than 256 characters long.',
            }),
          ),
          placementAssignments: Schema.optionalKey(
            Schema.Array(PlacementAssignmentSchema).annotate({
              description: 'Placement assignments for this ad.',
            }),
          ),
          remarketingListExpression: Schema.optionalKey(
            ListTargetingExpressionSchema.annotate({
              description:
                'Remarketing list targeting expression for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          size: Schema.optionalKey(
            SizeSchema.annotate({
              description: 'Size of this ad. Applicable when type is AD_SERVING_DEFAULT_AD.',
            }),
          ),
          sslCompliant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
            }),
          ),
          sslRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this ad. This is a read-only field that can be left blank.',
            }),
          ),
          targetingTemplateId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          technologyTargeting: Schema.optionalKey(
            TechnologyTargetingSchema.annotate({
              description:
                'Technology platform targeting information for this ad. This field must be left blank if the ad is using a targeting template. Applicable when type is AD_SERVING_STANDARD_AD.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'AD_SERVING_STANDARD_AD',
              'AD_SERVING_DEFAULT_AD',
              'AD_SERVING_CLICK_TRACKER',
              'AD_SERVING_TRACKING',
              'AD_SERVING_BRAND_SAFE_AD',
            ]).annotate({
              description:
                'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdvertiserGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvertiserGroupsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdAdvertiserGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this advertiser group. This is a read-only field that can be left blank.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this advertiser group. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvertiserGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdAdvertiserGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this advertiser group. This is a read-only field that can be left blank.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this advertiser group. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvertiserGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdAdvertiserGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this advertiser group. This is a read-only field that can be left blank.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvertiserGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdvertiserGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvertiserGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdAdvertiserGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdvertiserLandingPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserIds: Schema.optionalKey(Schema.Array(Schema.String)),
          archived: Schema.optionalKey(Schema.Boolean),
          campaignIds: Schema.optionalKey(Schema.Array(Schema.String)),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          subaccountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvertiserLandingPagesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdAdvertiserLandingPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser ID of this landing page. This is a required field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this landing page has been archived.',
            }),
          ),
          deepLinks: Schema.optionalKey(
            Schema.Array(DeepLinkSchema).annotate({
              description: 'Links that will direct the user to a mobile app, if installed.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this landing page. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this landing page. This is a required field. It must be less than 256 characters long.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL of this landing page. This is a required field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LandingPageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdAdvertiserLandingPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser ID of this landing page. This is a required field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this landing page has been archived.',
            }),
          ),
          deepLinks: Schema.optionalKey(
            Schema.Array(DeepLinkSchema).annotate({
              description: 'Links that will direct the user to a mobile app, if installed.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this landing page. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this landing page. This is a required field. It must be less than 256 characters long.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL of this landing page. This is a required field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LandingPageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdAdvertiserLandingPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser ID of this landing page. This is a required field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this landing page has been archived.',
            }),
          ),
          deepLinks: Schema.optionalKey(
            Schema.Array(DeepLinkSchema).annotate({
              description: 'Links that will direct the user to a mobile app, if installed.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this landing page. This is a required field. It must be less than 256 characters long.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL of this landing page. This is a required field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LandingPageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdvertiserLandingPagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LandingPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdvertisers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
          floodlightConfigurationIds: Schema.optionalKey(Schema.Array(Schema.String)),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          includeAdvertisersWithoutGroupsOnly: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          onlyParent: Schema.optionalKey(Schema.Boolean),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          status: Schema.optionalKey(Schema.Literals(['APPROVED', 'ON_HOLD'])),
          subaccountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvertisersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdAdvertisers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this advertiser.This is a read-only field that can be left blank.',
            }),
          ),
          advertiserGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
            }),
          ),
          clickThroughUrlSuffix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
            }),
          ),
          defaultClickThroughEventTagId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
            }),
          ),
          defaultEmail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Default email address used in sender field for tag emails.',
            }),
          ),
          floodlightConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
            }),
          ),
          floodlightConfigurationIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
            }),
          ),
          originalFloodlightConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['APPROVED', 'ON_HOLD']).annotate({
              description: 'Status of this advertiser.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
            }),
          ),
          suspended: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Suspension status of this advertiser.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvertiserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdAdvertisers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this advertiser.This is a read-only field that can be left blank.',
            }),
          ),
          advertiserGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
            }),
          ),
          clickThroughUrlSuffix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
            }),
          ),
          defaultClickThroughEventTagId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
            }),
          ),
          defaultEmail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Default email address used in sender field for tag emails.',
            }),
          ),
          floodlightConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
            }),
          ),
          floodlightConfigurationIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
            }),
          ),
          originalFloodlightConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['APPROVED', 'ON_HOLD']).annotate({
              description: 'Status of this advertiser.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
            }),
          ),
          suspended: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Suspension status of this advertiser.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvertiserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdAdvertisers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this advertiser.This is a read-only field that can be left blank.',
            }),
          ),
          advertiserGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
            }),
          ),
          clickThroughUrlSuffix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
            }),
          ),
          defaultClickThroughEventTagId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
            }),
          ),
          defaultEmail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Default email address used in sender field for tag emails.',
            }),
          ),
          floodlightConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
            }),
          ),
          floodlightConfigurationIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
            }),
          ),
          originalFloodlightConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['APPROVED', 'ON_HOLD']).annotate({
              description: 'Status of this advertiser.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
            }),
          ),
          suspended: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Suspension status of this advertiser.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvertiserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdAdvertisersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdvertiserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdBrowsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrowsersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
          advertiserIds: Schema.optionalKey(Schema.Array(Schema.String)),
          archived: Schema.optionalKey(Schema.Boolean),
          atLeastOneOptimizationActivity: Schema.optionalKey(Schema.Boolean),
          excludedIds: Schema.optionalKey(Schema.Array(Schema.String)),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          overriddenEventTagId: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          subaccountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this campaign. This is a read-only field that can be left blank.',
            }),
          ),
          adBlockingConfiguration: Schema.optionalKey(
            AdBlockingConfigurationSchema.annotate({
              description: 'Ad blocking settings for this campaign.',
            }),
          ),
          additionalCreativeOptimizationConfigurations: Schema.optionalKey(
            Schema.Array(CreativeOptimizationConfigurationSchema).annotate({
              description: 'Additional creative optimization configurations for the campaign.',
            }),
          ),
          advertiserGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser group ID of the associated advertiser.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser ID of this campaign. This is a required field.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the advertiser ID of this campaign. This is a read-only, auto-generated field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this campaign has been archived.' }),
          ),
          audienceSegmentGroups: Schema.optionalKey(
            Schema.Array(AudienceSegmentGroupSchema).annotate({
              description:
                'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
            }),
          ),
          billingInvoiceCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
            }),
          ),
          clickThroughUrlSuffixProperties: Schema.optionalKey(
            ClickThroughUrlSuffixPropertiesSchema.annotate({
              description: 'Click-through URL suffix override properties for this campaign.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Arbitrary comments about this campaign. Must be less than 256 characters long.',
            }),
          ),
          createInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the creation of this campaign. This is a read-only field.',
            }),
          ),
          creativeGroupIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of creative group IDs that are assigned to the campaign.',
            }),
          ),
          creativeOptimizationConfiguration: Schema.optionalKey(
            CreativeOptimizationConfigurationSchema.annotate({
              description: 'Creative optimization configuration for the campaign.',
            }),
          ),
          defaultClickThroughEventTagProperties: Schema.optionalKey(
            DefaultClickThroughEventTagPropertiesSchema.annotate({
              description: 'Click-through event tag ID override properties for this campaign.',
            }),
          ),
          defaultLandingPageId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The default landing page ID for this campaign.',
            }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          eventTagOverrides: Schema.optionalKey(
            Schema.Array(EventTagOverrideSchema).annotate({
              description:
                'Overrides that can be used to activate or deactivate advertiser event tags.',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({ description: 'External ID for this campaign.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this campaign. This is a read-only auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this campaign. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the most recent modification of this campaign. This is a read-only field.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
            }),
          ),
          nielsenOcrEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether Nielsen reports are enabled for this campaign.',
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
            }),
          ),
          traffickerEmails: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Campaign trafficker contact emails.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this campaign. This is a read-only field that can be left blank.',
            }),
          ),
          adBlockingConfiguration: Schema.optionalKey(
            AdBlockingConfigurationSchema.annotate({
              description: 'Ad blocking settings for this campaign.',
            }),
          ),
          additionalCreativeOptimizationConfigurations: Schema.optionalKey(
            Schema.Array(CreativeOptimizationConfigurationSchema).annotate({
              description: 'Additional creative optimization configurations for the campaign.',
            }),
          ),
          advertiserGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser group ID of the associated advertiser.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser ID of this campaign. This is a required field.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the advertiser ID of this campaign. This is a read-only, auto-generated field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this campaign has been archived.' }),
          ),
          audienceSegmentGroups: Schema.optionalKey(
            Schema.Array(AudienceSegmentGroupSchema).annotate({
              description:
                'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
            }),
          ),
          billingInvoiceCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
            }),
          ),
          clickThroughUrlSuffixProperties: Schema.optionalKey(
            ClickThroughUrlSuffixPropertiesSchema.annotate({
              description: 'Click-through URL suffix override properties for this campaign.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Arbitrary comments about this campaign. Must be less than 256 characters long.',
            }),
          ),
          createInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the creation of this campaign. This is a read-only field.',
            }),
          ),
          creativeGroupIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of creative group IDs that are assigned to the campaign.',
            }),
          ),
          creativeOptimizationConfiguration: Schema.optionalKey(
            CreativeOptimizationConfigurationSchema.annotate({
              description: 'Creative optimization configuration for the campaign.',
            }),
          ),
          defaultClickThroughEventTagProperties: Schema.optionalKey(
            DefaultClickThroughEventTagPropertiesSchema.annotate({
              description: 'Click-through event tag ID override properties for this campaign.',
            }),
          ),
          defaultLandingPageId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The default landing page ID for this campaign.',
            }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          eventTagOverrides: Schema.optionalKey(
            Schema.Array(EventTagOverrideSchema).annotate({
              description:
                'Overrides that can be used to activate or deactivate advertiser event tags.',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({ description: 'External ID for this campaign.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this campaign. This is a read-only auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this campaign. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the most recent modification of this campaign. This is a read-only field.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
            }),
          ),
          nielsenOcrEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether Nielsen reports are enabled for this campaign.',
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
            }),
          ),
          traffickerEmails: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Campaign trafficker contact emails.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this campaign. This is a read-only field that can be left blank.',
            }),
          ),
          adBlockingConfiguration: Schema.optionalKey(
            AdBlockingConfigurationSchema.annotate({
              description: 'Ad blocking settings for this campaign.',
            }),
          ),
          additionalCreativeOptimizationConfigurations: Schema.optionalKey(
            Schema.Array(CreativeOptimizationConfigurationSchema).annotate({
              description: 'Additional creative optimization configurations for the campaign.',
            }),
          ),
          advertiserGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser group ID of the associated advertiser.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser ID of this campaign. This is a required field.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the advertiser ID of this campaign. This is a read-only, auto-generated field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this campaign has been archived.' }),
          ),
          audienceSegmentGroups: Schema.optionalKey(
            Schema.Array(AudienceSegmentGroupSchema).annotate({
              description:
                'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
            }),
          ),
          billingInvoiceCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
            }),
          ),
          clickThroughUrlSuffixProperties: Schema.optionalKey(
            ClickThroughUrlSuffixPropertiesSchema.annotate({
              description: 'Click-through URL suffix override properties for this campaign.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Arbitrary comments about this campaign. Must be less than 256 characters long.',
            }),
          ),
          createInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the creation of this campaign. This is a read-only field.',
            }),
          ),
          creativeGroupIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of creative group IDs that are assigned to the campaign.',
            }),
          ),
          creativeOptimizationConfiguration: Schema.optionalKey(
            CreativeOptimizationConfigurationSchema.annotate({
              description: 'Creative optimization configuration for the campaign.',
            }),
          ),
          defaultClickThroughEventTagProperties: Schema.optionalKey(
            DefaultClickThroughEventTagPropertiesSchema.annotate({
              description: 'Click-through event tag ID override properties for this campaign.',
            }),
          ),
          defaultLandingPageId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The default landing page ID for this campaign.',
            }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          eventTagOverrides: Schema.optionalKey(
            Schema.Array(EventTagOverrideSchema).annotate({
              description:
                'Overrides that can be used to activate or deactivate advertiser event tags.',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({ description: 'External ID for this campaign.' }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this campaign. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the most recent modification of this campaign. This is a read-only field.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
            }),
          ),
          nielsenOcrEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether Nielsen reports are enabled for this campaign.',
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
            }),
          ),
          traffickerEmails: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Campaign trafficker contact emails.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          campaignId: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignCreativeAssociationsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          campaignId: Schema.String,
          creativeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the creative associated with the campaign. This is a required field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociation".',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignCreativeAssociationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCampaignsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdChangeLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          action: Schema.optionalKey(
            Schema.Literals([
              'ACTION_CREATE',
              'ACTION_UPDATE',
              'ACTION_DELETE',
              'ACTION_ENABLE',
              'ACTION_DISABLE',
              'ACTION_ADD',
              'ACTION_REMOVE',
              'ACTION_MARK_AS_DEFAULT',
              'ACTION_ASSOCIATE',
              'ACTION_ASSIGN',
              'ACTION_UNASSIGN',
              'ACTION_SEND',
              'ACTION_LINK',
              'ACTION_UNLINK',
              'ACTION_PUSH',
              'ACTION_EMAIL_TAGS',
              'ACTION_SHARE',
            ]),
          ),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxChangeTime: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          minChangeTime: Schema.optionalKey(Schema.String),
          objectIds: Schema.optionalKey(Schema.Array(Schema.String)),
          objectType: Schema.optionalKey(
            Schema.Literals([
              'OBJECT_ADVERTISER',
              'OBJECT_FLOODLIGHT_CONFIGURATION',
              'OBJECT_AD',
              'OBJECT_FLOODLIGHT_ACTVITY',
              'OBJECT_CAMPAIGN',
              'OBJECT_FLOODLIGHT_ACTIVITY_GROUP',
              'OBJECT_CREATIVE',
              'OBJECT_PLACEMENT',
              'OBJECT_DFA_SITE',
              'OBJECT_USER_ROLE',
              'OBJECT_USER_PROFILE',
              'OBJECT_ADVERTISER_GROUP',
              'OBJECT_ACCOUNT',
              'OBJECT_SUBACCOUNT',
              'OBJECT_RICHMEDIA_CREATIVE',
              'OBJECT_INSTREAM_CREATIVE',
              'OBJECT_MEDIA_ORDER',
              'OBJECT_CONTENT_CATEGORY',
              'OBJECT_PLACEMENT_STRATEGY',
              'OBJECT_SD_SITE',
              'OBJECT_SIZE',
              'OBJECT_CREATIVE_GROUP',
              'OBJECT_CREATIVE_ASSET',
              'OBJECT_USER_PROFILE_FILTER',
              'OBJECT_LANDING_PAGE',
              'OBJECT_CREATIVE_FIELD',
              'OBJECT_REMARKETING_LIST',
              'OBJECT_PROVIDED_LIST_CLIENT',
              'OBJECT_EVENT_TAG',
              'OBJECT_CREATIVE_BUNDLE',
              'OBJECT_BILLING_ACCOUNT_GROUP',
              'OBJECT_BILLING_FEATURE',
              'OBJECT_RATE_CARD',
              'OBJECT_ACCOUNT_BILLING_FEATURE',
              'OBJECT_BILLING_MINIMUM_FEE',
              'OBJECT_BILLING_PROFILE',
              'OBJECT_PLAYSTORE_LINK',
              'OBJECT_TARGETING_TEMPLATE',
              'OBJECT_SEARCH_LIFT_STUDY',
              'OBJECT_FLOODLIGHT_DV360_LINK',
              'OBJECT_ADVERTISER_CUSTOMER_LINK',
            ]),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          userProfileIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChangeLogsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdChangeLogsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChangeLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          countryDartIds: Schema.optionalKey(Schema.Array(Schema.String)),
          dartIds: Schema.optionalKey(Schema.Array(Schema.String)),
          namePrefix: Schema.optionalKey(Schema.String),
          regionDartIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CitiesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdConnectionTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionTypesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdConnectionTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdContentCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentCategoriesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdContentCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this content category. This is a read-only field that can be left blank.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this content category. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdContentCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this content category. This is a read-only field that can be left blank.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this content category. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdContentCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this content category. This is a read-only field that can be left blank.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdContentCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdContentCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdConversionsBatchinsert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          conversions: Schema.optionalKey(
            Schema.Array(ConversionSchema).annotate({
              description: 'The set of conversions to insert.',
            }),
          ),
          encryptionInfo: Schema.optionalKey(
            EncryptionInfoSchema.annotate({
              description:
                'Describes how encryptedUserId or encryptedUserIdCandidates[] is encrypted. This is a required field if encryptedUserId or encryptedUserIdCandidates[] is used.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertRequest".',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionsBatchInsertResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdConversionsBatchupdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          conversions: Schema.optionalKey(
            Schema.Array(ConversionSchema).annotate({
              description: 'The set of conversions to update.',
            }),
          ),
          encryptionInfo: Schema.optionalKey(
            EncryptionInfoSchema.annotate({
              description:
                'Describes how encryptedUserId is encrypted. This is a required field if encryptedUserId is used.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateRequest".',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversionsBatchUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCountries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CountriesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCountriesDartId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          dartId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CountrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeAssetMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativeFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserIds: Schema.optionalKey(Schema.Array(Schema.String)),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeFieldsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdCreativeFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this creative field. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this creative field. This is a required field on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this creative field. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeFieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCreativeFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this creative field. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this creative field. This is a required field on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this creative field. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeFieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdCreativeFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this creative field. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this creative field. This is a required field on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeFieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          creativeFieldId: Schema.String,
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'VALUE'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeFieldValuesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          creativeFieldId: Schema.String,
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this creative field value. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeFieldValueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          creativeFieldId: Schema.String,
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this creative field value. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeFieldValueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          creativeFieldId: Schema.String,
          id: Schema.String,
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeFieldValueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          creativeFieldId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeFieldValueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          creativeFieldId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativeFieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdCreativeFieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativeGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserIds: Schema.optionalKey(Schema.Array(Schema.String)),
          groupNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2),
            ),
          ),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeGroupsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdCreativeGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this creative group. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this creative group. This is a required field on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          groupNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this creative group. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCreativeGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this creative group. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this creative group. This is a required field on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          groupNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this creative group. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdCreativeGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this creative group. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this creative group. This is a required field on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          groupNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativeGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreatives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          advertiserId: Schema.optionalKey(Schema.String),
          archived: Schema.optionalKey(Schema.Boolean),
          campaignId: Schema.optionalKey(Schema.String),
          companionCreativeIds: Schema.optionalKey(Schema.Array(Schema.String)),
          creativeFieldIds: Schema.optionalKey(Schema.Array(Schema.String)),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          renderingIds: Schema.optionalKey(Schema.Array(Schema.String)),
          searchString: Schema.optionalKey(Schema.String),
          sizeIds: Schema.optionalKey(Schema.Array(Schema.String)),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          studioCreativeId: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'IMAGE',
                'DISPLAY_REDIRECT',
                'CUSTOM_DISPLAY',
                'INTERNAL_REDIRECT',
                'CUSTOM_DISPLAY_INTERSTITIAL',
                'INTERSTITIAL_INTERNAL_REDIRECT',
                'TRACKING_TEXT',
                'RICH_MEDIA_DISPLAY_BANNER',
                'RICH_MEDIA_INPAGE_FLOATING',
                'RICH_MEDIA_IM_EXPAND',
                'RICH_MEDIA_DISPLAY_EXPANDING',
                'RICH_MEDIA_DISPLAY_INTERSTITIAL',
                'RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL',
                'RICH_MEDIA_MOBILE_IN_APP',
                'FLASH_INPAGE',
                'INSTREAM_VIDEO',
                'VPAID_LINEAR_VIDEO',
                'VPAID_NON_LINEAR_VIDEO',
                'INSTREAM_VIDEO_REDIRECT',
                'RICH_MEDIA_PEEL_DOWN',
                'HTML5_BANNER',
                'DISPLAY',
                'DISPLAY_IMAGE_GALLERY',
                'BRAND_SAFE_DEFAULT_INSTREAM_VIDEO',
                'INSTREAM_AUDIO',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdCreatives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the creative is active. Applicable to all creative types.',
            }),
          ),
          adParameters: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
            }),
          ),
          adTagKeys: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          additionalSizes: Schema.optionalKey(
            Schema.Array(SizeSchema).annotate({
              description:
                'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
            }),
          ),
          allowScriptAccess: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the creative is archived. Applicable to all creative types.',
            }),
          ),
          artworkType: Schema.optionalKey(
            Schema.Literals([
              'ARTWORK_TYPE_FLASH',
              'ARTWORK_TYPE_HTML5',
              'ARTWORK_TYPE_MIXED',
              'ARTWORK_TYPE_IMAGE',
            ]).annotate({
              description:
                'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          authoringSource: Schema.optionalKey(
            Schema.Literals([
              'CREATIVE_AUTHORING_SOURCE_DCM',
              'CREATIVE_AUTHORING_SOURCE_DBM',
              'CREATIVE_AUTHORING_SOURCE_STUDIO',
              'CREATIVE_AUTHORING_SOURCE_GWD',
              'CREATIVE_AUTHORING_SOURCE_ACS',
            ]).annotate({
              description:
                'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
            }),
          ),
          authoringTool: Schema.optionalKey(
            Schema.Literals(['NINJA', 'SWIFFY']).annotate({
              description:
                'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
            }),
          ),
          autoAdvanceImages: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
            }),
          ),
          backupImageClickThroughUrl: Schema.optionalKey(
            CreativeClickThroughUrlSchema.annotate({
              description:
                'Click-through URL for backup image. Applicable to ENHANCED_BANNER when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          backupImageFeatures: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'CSS_FONT_FACE',
                'CSS_BACKGROUND_SIZE',
                'CSS_BORDER_IMAGE',
                'CSS_BORDER_RADIUS',
                'CSS_BOX_SHADOW',
                'CSS_FLEX_BOX',
                'CSS_HSLA',
                'CSS_MULTIPLE_BGS',
                'CSS_OPACITY',
                'CSS_RGBA',
                'CSS_TEXT_SHADOW',
                'CSS_ANIMATIONS',
                'CSS_COLUMNS',
                'CSS_GENERATED_CONTENT',
                'CSS_GRADIENTS',
                'CSS_REFLECTIONS',
                'CSS_TRANSFORMS',
                'CSS_TRANSFORMS3D',
                'CSS_TRANSITIONS',
                'APPLICATION_CACHE',
                'CANVAS',
                'CANVAS_TEXT',
                'DRAG_AND_DROP',
                'HASH_CHANGE',
                'HISTORY',
                'AUDIO',
                'VIDEO',
                'INDEXED_DB',
                'INPUT_ATTR_AUTOCOMPLETE',
                'INPUT_ATTR_AUTOFOCUS',
                'INPUT_ATTR_LIST',
                'INPUT_ATTR_PLACEHOLDER',
                'INPUT_ATTR_MAX',
                'INPUT_ATTR_MIN',
                'INPUT_ATTR_MULTIPLE',
                'INPUT_ATTR_PATTERN',
                'INPUT_ATTR_REQUIRED',
                'INPUT_ATTR_STEP',
                'INPUT_TYPE_SEARCH',
                'INPUT_TYPE_TEL',
                'INPUT_TYPE_URL',
                'INPUT_TYPE_EMAIL',
                'INPUT_TYPE_DATETIME',
                'INPUT_TYPE_DATE',
                'INPUT_TYPE_MONTH',
                'INPUT_TYPE_WEEK',
                'INPUT_TYPE_TIME',
                'INPUT_TYPE_DATETIME_LOCAL',
                'INPUT_TYPE_NUMBER',
                'INPUT_TYPE_RANGE',
                'INPUT_TYPE_COLOR',
                'LOCAL_STORAGE',
                'POST_MESSAGE',
                'SESSION_STORAGE',
                'WEB_SOCKETS',
                'WEB_SQL_DATABASE',
                'WEB_WORKERS',
                'GEO_LOCATION',
                'INLINE_SVG',
                'SMIL',
                'SVG_HREF',
                'SVG_CLIP_PATHS',
                'TOUCH',
                'WEBGL',
                'SVG_FILTERS',
                'SVG_FE_IMAGE',
              ]),
            ).annotate({
              description:
                "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
            }),
          ),
          backupImageReportingLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          backupImageTargetWindow: Schema.optionalKey(
            TargetWindowSchema.annotate({
              description:
                'Target window for backup image. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          clickTags: Schema.optionalKey(
            Schema.Array(ClickTagSchema).annotate({
              description:
                'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          commercialId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
            }),
          ),
          companionCreatives: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
            }),
          ),
          compatibility: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'DISPLAY',
                'DISPLAY_INTERSTITIAL',
                'APP',
                'APP_INTERSTITIAL',
                'IN_STREAM_VIDEO',
                'IN_STREAM_AUDIO',
              ]),
            ).annotate({
              description:
                'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
            }),
          ),
          convertFlashToHtml5: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
            }),
          ),
          counterCustomEvents: Schema.optionalKey(
            Schema.Array(CreativeCustomEventSchema).annotate({
              description:
                'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
            }),
          ),
          creativeAssetSelection: Schema.optionalKey(
            CreativeAssetSelectionSchema.annotate({
              description: 'Required if dynamicAssetSelection is true.',
            }),
          ),
          creativeAssets: Schema.optionalKey(
            Schema.Array(CreativeAssetSchema).annotate({
              description:
                'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
            }),
          ),
          creativeFieldAssignments: Schema.optionalKey(
            Schema.Array(CreativeFieldAssignmentSchema).annotate({
              description:
                'Creative field assignments for this creative. Applicable to all creative types.',
            }),
          ),
          customKeyValues: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          dynamicAssetSelection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
            }),
          ),
          exitCustomEvents: Schema.optionalKey(
            Schema.Array(CreativeCustomEventSchema).annotate({
              description:
                'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          fsCommand: Schema.optionalKey(
            FsCommandSchema.annotate({
              description:
                'OpenWindow FSCommand of this creative. This lets the SWF file communicate with either Flash Player or the program hosting Flash Player, such as a web browser. This is only triggered if allowScriptAccess field is true. Applicable to the following creative types: FLASH_INPAGE.',
            }),
          ),
          htmlCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
            }),
          ),
          htmlCodeLocked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this creative. This is a read-only, auto-generated field. Applicable to all creative types.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this creative. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Creative last modification information. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          latestTraffickedCreativeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          mediaDescription: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
            }),
          ),
          mediaDuration: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
            }),
          ),
          obaIcon: Schema.optionalKey(
            ObaIconSchema.annotate({
              description:
                'Online behavioral advertising icon to be added to the creative. Applicable to the following creative types: all INSTREAM_VIDEO.',
            }),
          ),
          overrideCss: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
            }),
          ),
          progressOffset: Schema.optionalKey(
            VideoOffsetSchema.annotate({
              description:
                'Amount of time to play the video before counting a view. Applicable to the following creative types: all INSTREAM_VIDEO.',
            }),
          ),
          redirectUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
            }),
          ),
          renderingId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          renderingIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the rendering ID of this creative. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          requiredFlashPluginVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          requiredFlashVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          size: Schema.optionalKey(
            SizeSchema.annotate({
              description:
                'Size associated with this creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. This is a required field when applicable; however for IMAGE, FLASH_INPAGE creatives, and for DISPLAY creatives with a primary asset of type HTML_IMAGE, if left blank, this field will be automatically set using the actual size of the associated image assets. Applicable to the following creative types: DISPLAY, DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA.',
            }),
          ),
          skipOffset: Schema.optionalKey(
            VideoOffsetSchema.annotate({
              description:
                'Amount of time to play the video before the skip button appears. Applicable to the following creative types: all INSTREAM_VIDEO.',
            }),
          ),
          skippable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
            }),
          ),
          sslCompliant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          sslOverride: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
            }),
          ),
          studioAdvertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          studioCreativeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          studioTraffickedCreativeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
            }),
          ),
          thirdPartyBackupImageImpressionsUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
            }),
          ),
          thirdPartyRichMediaImpressionsUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
            }),
          ),
          thirdPartyUrls: Schema.optionalKey(
            Schema.Array(ThirdPartyTrackingUrlSchema).annotate({
              description:
                'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
            }),
          ),
          timerCustomEvents: Schema.optionalKey(
            Schema.Array(CreativeCustomEventSchema).annotate({
              description:
                'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
            }),
          ),
          totalFileSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'IMAGE',
              'DISPLAY_REDIRECT',
              'CUSTOM_DISPLAY',
              'INTERNAL_REDIRECT',
              'CUSTOM_DISPLAY_INTERSTITIAL',
              'INTERSTITIAL_INTERNAL_REDIRECT',
              'TRACKING_TEXT',
              'RICH_MEDIA_DISPLAY_BANNER',
              'RICH_MEDIA_INPAGE_FLOATING',
              'RICH_MEDIA_IM_EXPAND',
              'RICH_MEDIA_DISPLAY_EXPANDING',
              'RICH_MEDIA_DISPLAY_INTERSTITIAL',
              'RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL',
              'RICH_MEDIA_MOBILE_IN_APP',
              'FLASH_INPAGE',
              'INSTREAM_VIDEO',
              'VPAID_LINEAR_VIDEO',
              'VPAID_NON_LINEAR_VIDEO',
              'INSTREAM_VIDEO_REDIRECT',
              'RICH_MEDIA_PEEL_DOWN',
              'HTML5_BANNER',
              'DISPLAY',
              'DISPLAY_IMAGE_GALLERY',
              'BRAND_SAFE_DEFAULT_INSTREAM_VIDEO',
              'INSTREAM_AUDIO',
            ]).annotate({
              description:
                'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
            }),
          ),
          universalAdId: Schema.optionalKey(
            UniversalAdIdSchema.annotate({
              description:
                'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO and INSTREAM_VIDEO and VPAID.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCreatives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the creative is active. Applicable to all creative types.',
            }),
          ),
          adParameters: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
            }),
          ),
          adTagKeys: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          additionalSizes: Schema.optionalKey(
            Schema.Array(SizeSchema).annotate({
              description:
                'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
            }),
          ),
          allowScriptAccess: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the creative is archived. Applicable to all creative types.',
            }),
          ),
          artworkType: Schema.optionalKey(
            Schema.Literals([
              'ARTWORK_TYPE_FLASH',
              'ARTWORK_TYPE_HTML5',
              'ARTWORK_TYPE_MIXED',
              'ARTWORK_TYPE_IMAGE',
            ]).annotate({
              description:
                'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          authoringSource: Schema.optionalKey(
            Schema.Literals([
              'CREATIVE_AUTHORING_SOURCE_DCM',
              'CREATIVE_AUTHORING_SOURCE_DBM',
              'CREATIVE_AUTHORING_SOURCE_STUDIO',
              'CREATIVE_AUTHORING_SOURCE_GWD',
              'CREATIVE_AUTHORING_SOURCE_ACS',
            ]).annotate({
              description:
                'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
            }),
          ),
          authoringTool: Schema.optionalKey(
            Schema.Literals(['NINJA', 'SWIFFY']).annotate({
              description:
                'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
            }),
          ),
          autoAdvanceImages: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
            }),
          ),
          backupImageClickThroughUrl: Schema.optionalKey(
            CreativeClickThroughUrlSchema.annotate({
              description:
                'Click-through URL for backup image. Applicable to ENHANCED_BANNER when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          backupImageFeatures: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'CSS_FONT_FACE',
                'CSS_BACKGROUND_SIZE',
                'CSS_BORDER_IMAGE',
                'CSS_BORDER_RADIUS',
                'CSS_BOX_SHADOW',
                'CSS_FLEX_BOX',
                'CSS_HSLA',
                'CSS_MULTIPLE_BGS',
                'CSS_OPACITY',
                'CSS_RGBA',
                'CSS_TEXT_SHADOW',
                'CSS_ANIMATIONS',
                'CSS_COLUMNS',
                'CSS_GENERATED_CONTENT',
                'CSS_GRADIENTS',
                'CSS_REFLECTIONS',
                'CSS_TRANSFORMS',
                'CSS_TRANSFORMS3D',
                'CSS_TRANSITIONS',
                'APPLICATION_CACHE',
                'CANVAS',
                'CANVAS_TEXT',
                'DRAG_AND_DROP',
                'HASH_CHANGE',
                'HISTORY',
                'AUDIO',
                'VIDEO',
                'INDEXED_DB',
                'INPUT_ATTR_AUTOCOMPLETE',
                'INPUT_ATTR_AUTOFOCUS',
                'INPUT_ATTR_LIST',
                'INPUT_ATTR_PLACEHOLDER',
                'INPUT_ATTR_MAX',
                'INPUT_ATTR_MIN',
                'INPUT_ATTR_MULTIPLE',
                'INPUT_ATTR_PATTERN',
                'INPUT_ATTR_REQUIRED',
                'INPUT_ATTR_STEP',
                'INPUT_TYPE_SEARCH',
                'INPUT_TYPE_TEL',
                'INPUT_TYPE_URL',
                'INPUT_TYPE_EMAIL',
                'INPUT_TYPE_DATETIME',
                'INPUT_TYPE_DATE',
                'INPUT_TYPE_MONTH',
                'INPUT_TYPE_WEEK',
                'INPUT_TYPE_TIME',
                'INPUT_TYPE_DATETIME_LOCAL',
                'INPUT_TYPE_NUMBER',
                'INPUT_TYPE_RANGE',
                'INPUT_TYPE_COLOR',
                'LOCAL_STORAGE',
                'POST_MESSAGE',
                'SESSION_STORAGE',
                'WEB_SOCKETS',
                'WEB_SQL_DATABASE',
                'WEB_WORKERS',
                'GEO_LOCATION',
                'INLINE_SVG',
                'SMIL',
                'SVG_HREF',
                'SVG_CLIP_PATHS',
                'TOUCH',
                'WEBGL',
                'SVG_FILTERS',
                'SVG_FE_IMAGE',
              ]),
            ).annotate({
              description:
                "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
            }),
          ),
          backupImageReportingLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          backupImageTargetWindow: Schema.optionalKey(
            TargetWindowSchema.annotate({
              description:
                'Target window for backup image. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          clickTags: Schema.optionalKey(
            Schema.Array(ClickTagSchema).annotate({
              description:
                'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          commercialId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
            }),
          ),
          companionCreatives: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
            }),
          ),
          compatibility: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'DISPLAY',
                'DISPLAY_INTERSTITIAL',
                'APP',
                'APP_INTERSTITIAL',
                'IN_STREAM_VIDEO',
                'IN_STREAM_AUDIO',
              ]),
            ).annotate({
              description:
                'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
            }),
          ),
          convertFlashToHtml5: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
            }),
          ),
          counterCustomEvents: Schema.optionalKey(
            Schema.Array(CreativeCustomEventSchema).annotate({
              description:
                'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
            }),
          ),
          creativeAssetSelection: Schema.optionalKey(
            CreativeAssetSelectionSchema.annotate({
              description: 'Required if dynamicAssetSelection is true.',
            }),
          ),
          creativeAssets: Schema.optionalKey(
            Schema.Array(CreativeAssetSchema).annotate({
              description:
                'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
            }),
          ),
          creativeFieldAssignments: Schema.optionalKey(
            Schema.Array(CreativeFieldAssignmentSchema).annotate({
              description:
                'Creative field assignments for this creative. Applicable to all creative types.',
            }),
          ),
          customKeyValues: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          dynamicAssetSelection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
            }),
          ),
          exitCustomEvents: Schema.optionalKey(
            Schema.Array(CreativeCustomEventSchema).annotate({
              description:
                'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          fsCommand: Schema.optionalKey(
            FsCommandSchema.annotate({
              description:
                'OpenWindow FSCommand of this creative. This lets the SWF file communicate with either Flash Player or the program hosting Flash Player, such as a web browser. This is only triggered if allowScriptAccess field is true. Applicable to the following creative types: FLASH_INPAGE.',
            }),
          ),
          htmlCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
            }),
          ),
          htmlCodeLocked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this creative. This is a read-only, auto-generated field. Applicable to all creative types.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this creative. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Creative last modification information. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          latestTraffickedCreativeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          mediaDescription: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
            }),
          ),
          mediaDuration: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
            }),
          ),
          obaIcon: Schema.optionalKey(
            ObaIconSchema.annotate({
              description:
                'Online behavioral advertising icon to be added to the creative. Applicable to the following creative types: all INSTREAM_VIDEO.',
            }),
          ),
          overrideCss: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
            }),
          ),
          progressOffset: Schema.optionalKey(
            VideoOffsetSchema.annotate({
              description:
                'Amount of time to play the video before counting a view. Applicable to the following creative types: all INSTREAM_VIDEO.',
            }),
          ),
          redirectUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
            }),
          ),
          renderingId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          renderingIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the rendering ID of this creative. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          requiredFlashPluginVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          requiredFlashVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          size: Schema.optionalKey(
            SizeSchema.annotate({
              description:
                'Size associated with this creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. This is a required field when applicable; however for IMAGE, FLASH_INPAGE creatives, and for DISPLAY creatives with a primary asset of type HTML_IMAGE, if left blank, this field will be automatically set using the actual size of the associated image assets. Applicable to the following creative types: DISPLAY, DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA.',
            }),
          ),
          skipOffset: Schema.optionalKey(
            VideoOffsetSchema.annotate({
              description:
                'Amount of time to play the video before the skip button appears. Applicable to the following creative types: all INSTREAM_VIDEO.',
            }),
          ),
          skippable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
            }),
          ),
          sslCompliant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          sslOverride: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
            }),
          ),
          studioAdvertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          studioCreativeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          studioTraffickedCreativeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
            }),
          ),
          thirdPartyBackupImageImpressionsUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
            }),
          ),
          thirdPartyRichMediaImpressionsUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
            }),
          ),
          thirdPartyUrls: Schema.optionalKey(
            Schema.Array(ThirdPartyTrackingUrlSchema).annotate({
              description:
                'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
            }),
          ),
          timerCustomEvents: Schema.optionalKey(
            Schema.Array(CreativeCustomEventSchema).annotate({
              description:
                'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
            }),
          ),
          totalFileSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'IMAGE',
              'DISPLAY_REDIRECT',
              'CUSTOM_DISPLAY',
              'INTERNAL_REDIRECT',
              'CUSTOM_DISPLAY_INTERSTITIAL',
              'INTERSTITIAL_INTERNAL_REDIRECT',
              'TRACKING_TEXT',
              'RICH_MEDIA_DISPLAY_BANNER',
              'RICH_MEDIA_INPAGE_FLOATING',
              'RICH_MEDIA_IM_EXPAND',
              'RICH_MEDIA_DISPLAY_EXPANDING',
              'RICH_MEDIA_DISPLAY_INTERSTITIAL',
              'RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL',
              'RICH_MEDIA_MOBILE_IN_APP',
              'FLASH_INPAGE',
              'INSTREAM_VIDEO',
              'VPAID_LINEAR_VIDEO',
              'VPAID_NON_LINEAR_VIDEO',
              'INSTREAM_VIDEO_REDIRECT',
              'RICH_MEDIA_PEEL_DOWN',
              'HTML5_BANNER',
              'DISPLAY',
              'DISPLAY_IMAGE_GALLERY',
              'BRAND_SAFE_DEFAULT_INSTREAM_VIDEO',
              'INSTREAM_AUDIO',
            ]).annotate({
              description:
                'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
            }),
          ),
          universalAdId: Schema.optionalKey(
            UniversalAdIdSchema.annotate({
              description:
                'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO and INSTREAM_VIDEO and VPAID.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdCreatives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the creative is active. Applicable to all creative types.',
            }),
          ),
          adParameters: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
            }),
          ),
          adTagKeys: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          additionalSizes: Schema.optionalKey(
            Schema.Array(SizeSchema).annotate({
              description:
                'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
            }),
          ),
          allowScriptAccess: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the creative is archived. Applicable to all creative types.',
            }),
          ),
          artworkType: Schema.optionalKey(
            Schema.Literals([
              'ARTWORK_TYPE_FLASH',
              'ARTWORK_TYPE_HTML5',
              'ARTWORK_TYPE_MIXED',
              'ARTWORK_TYPE_IMAGE',
            ]).annotate({
              description:
                'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          authoringSource: Schema.optionalKey(
            Schema.Literals([
              'CREATIVE_AUTHORING_SOURCE_DCM',
              'CREATIVE_AUTHORING_SOURCE_DBM',
              'CREATIVE_AUTHORING_SOURCE_STUDIO',
              'CREATIVE_AUTHORING_SOURCE_GWD',
              'CREATIVE_AUTHORING_SOURCE_ACS',
            ]).annotate({
              description:
                'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
            }),
          ),
          authoringTool: Schema.optionalKey(
            Schema.Literals(['NINJA', 'SWIFFY']).annotate({
              description:
                'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
            }),
          ),
          autoAdvanceImages: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
            }),
          ),
          backupImageClickThroughUrl: Schema.optionalKey(
            CreativeClickThroughUrlSchema.annotate({
              description:
                'Click-through URL for backup image. Applicable to ENHANCED_BANNER when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          backupImageFeatures: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'CSS_FONT_FACE',
                'CSS_BACKGROUND_SIZE',
                'CSS_BORDER_IMAGE',
                'CSS_BORDER_RADIUS',
                'CSS_BOX_SHADOW',
                'CSS_FLEX_BOX',
                'CSS_HSLA',
                'CSS_MULTIPLE_BGS',
                'CSS_OPACITY',
                'CSS_RGBA',
                'CSS_TEXT_SHADOW',
                'CSS_ANIMATIONS',
                'CSS_COLUMNS',
                'CSS_GENERATED_CONTENT',
                'CSS_GRADIENTS',
                'CSS_REFLECTIONS',
                'CSS_TRANSFORMS',
                'CSS_TRANSFORMS3D',
                'CSS_TRANSITIONS',
                'APPLICATION_CACHE',
                'CANVAS',
                'CANVAS_TEXT',
                'DRAG_AND_DROP',
                'HASH_CHANGE',
                'HISTORY',
                'AUDIO',
                'VIDEO',
                'INDEXED_DB',
                'INPUT_ATTR_AUTOCOMPLETE',
                'INPUT_ATTR_AUTOFOCUS',
                'INPUT_ATTR_LIST',
                'INPUT_ATTR_PLACEHOLDER',
                'INPUT_ATTR_MAX',
                'INPUT_ATTR_MIN',
                'INPUT_ATTR_MULTIPLE',
                'INPUT_ATTR_PATTERN',
                'INPUT_ATTR_REQUIRED',
                'INPUT_ATTR_STEP',
                'INPUT_TYPE_SEARCH',
                'INPUT_TYPE_TEL',
                'INPUT_TYPE_URL',
                'INPUT_TYPE_EMAIL',
                'INPUT_TYPE_DATETIME',
                'INPUT_TYPE_DATE',
                'INPUT_TYPE_MONTH',
                'INPUT_TYPE_WEEK',
                'INPUT_TYPE_TIME',
                'INPUT_TYPE_DATETIME_LOCAL',
                'INPUT_TYPE_NUMBER',
                'INPUT_TYPE_RANGE',
                'INPUT_TYPE_COLOR',
                'LOCAL_STORAGE',
                'POST_MESSAGE',
                'SESSION_STORAGE',
                'WEB_SOCKETS',
                'WEB_SQL_DATABASE',
                'WEB_WORKERS',
                'GEO_LOCATION',
                'INLINE_SVG',
                'SMIL',
                'SVG_HREF',
                'SVG_CLIP_PATHS',
                'TOUCH',
                'WEBGL',
                'SVG_FILTERS',
                'SVG_FE_IMAGE',
              ]),
            ).annotate({
              description:
                "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
            }),
          ),
          backupImageReportingLabel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          backupImageTargetWindow: Schema.optionalKey(
            TargetWindowSchema.annotate({
              description:
                'Target window for backup image. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          clickTags: Schema.optionalKey(
            Schema.Array(ClickTagSchema).annotate({
              description:
                'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          commercialId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
            }),
          ),
          companionCreatives: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
            }),
          ),
          compatibility: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'DISPLAY',
                'DISPLAY_INTERSTITIAL',
                'APP',
                'APP_INTERSTITIAL',
                'IN_STREAM_VIDEO',
                'IN_STREAM_AUDIO',
              ]),
            ).annotate({
              description:
                'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
            }),
          ),
          convertFlashToHtml5: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
            }),
          ),
          counterCustomEvents: Schema.optionalKey(
            Schema.Array(CreativeCustomEventSchema).annotate({
              description:
                'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
            }),
          ),
          creativeAssetSelection: Schema.optionalKey(
            CreativeAssetSelectionSchema.annotate({
              description: 'Required if dynamicAssetSelection is true.',
            }),
          ),
          creativeAssets: Schema.optionalKey(
            Schema.Array(CreativeAssetSchema).annotate({
              description:
                'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
            }),
          ),
          creativeFieldAssignments: Schema.optionalKey(
            Schema.Array(CreativeFieldAssignmentSchema).annotate({
              description:
                'Creative field assignments for this creative. Applicable to all creative types.',
            }),
          ),
          customKeyValues: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          dynamicAssetSelection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
            }),
          ),
          exitCustomEvents: Schema.optionalKey(
            Schema.Array(CreativeCustomEventSchema).annotate({
              description:
                'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          fsCommand: Schema.optionalKey(
            FsCommandSchema.annotate({
              description:
                'OpenWindow FSCommand of this creative. This lets the SWF file communicate with either Flash Player or the program hosting Flash Player, such as a web browser. This is only triggered if allowScriptAccess field is true. Applicable to the following creative types: FLASH_INPAGE.',
            }),
          ),
          htmlCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
            }),
          ),
          htmlCodeLocked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this creative. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Creative last modification information. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          latestTraffickedCreativeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          mediaDescription: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
            }),
          ),
          mediaDuration: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description:
                'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
            }),
          ),
          obaIcon: Schema.optionalKey(
            ObaIconSchema.annotate({
              description:
                'Online behavioral advertising icon to be added to the creative. Applicable to the following creative types: all INSTREAM_VIDEO.',
            }),
          ),
          overrideCss: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
            }),
          ),
          progressOffset: Schema.optionalKey(
            VideoOffsetSchema.annotate({
              description:
                'Amount of time to play the video before counting a view. Applicable to the following creative types: all INSTREAM_VIDEO.',
            }),
          ),
          redirectUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
            }),
          ),
          renderingId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          renderingIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the rendering ID of this creative. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          requiredFlashPluginVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          requiredFlashVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
            }),
          ),
          size: Schema.optionalKey(
            SizeSchema.annotate({
              description:
                'Size associated with this creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. This is a required field when applicable; however for IMAGE, FLASH_INPAGE creatives, and for DISPLAY creatives with a primary asset of type HTML_IMAGE, if left blank, this field will be automatically set using the actual size of the associated image assets. Applicable to the following creative types: DISPLAY, DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER, IMAGE, and all RICH_MEDIA.',
            }),
          ),
          skipOffset: Schema.optionalKey(
            VideoOffsetSchema.annotate({
              description:
                'Amount of time to play the video before the skip button appears. Applicable to the following creative types: all INSTREAM_VIDEO.',
            }),
          ),
          skippable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
            }),
          ),
          sslCompliant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
            }),
          ),
          sslOverride: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
            }),
          ),
          studioAdvertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          studioCreativeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          studioTraffickedCreativeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
            }),
          ),
          thirdPartyBackupImageImpressionsUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
            }),
          ),
          thirdPartyRichMediaImpressionsUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
            }),
          ),
          thirdPartyUrls: Schema.optionalKey(
            Schema.Array(ThirdPartyTrackingUrlSchema).annotate({
              description:
                'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
            }),
          ),
          timerCustomEvents: Schema.optionalKey(
            Schema.Array(CreativeCustomEventSchema).annotate({
              description:
                'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
            }),
          ),
          totalFileSize: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'IMAGE',
              'DISPLAY_REDIRECT',
              'CUSTOM_DISPLAY',
              'INTERNAL_REDIRECT',
              'CUSTOM_DISPLAY_INTERSTITIAL',
              'INTERSTITIAL_INTERNAL_REDIRECT',
              'TRACKING_TEXT',
              'RICH_MEDIA_DISPLAY_BANNER',
              'RICH_MEDIA_INPAGE_FLOATING',
              'RICH_MEDIA_IM_EXPAND',
              'RICH_MEDIA_DISPLAY_EXPANDING',
              'RICH_MEDIA_DISPLAY_INTERSTITIAL',
              'RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL',
              'RICH_MEDIA_MOBILE_IN_APP',
              'FLASH_INPAGE',
              'INSTREAM_VIDEO',
              'VPAID_LINEAR_VIDEO',
              'VPAID_NON_LINEAR_VIDEO',
              'INSTREAM_VIDEO_REDIRECT',
              'RICH_MEDIA_PEEL_DOWN',
              'HTML5_BANNER',
              'DISPLAY',
              'DISPLAY_IMAGE_GALLERY',
              'BRAND_SAFE_DEFAULT_INSTREAM_VIDEO',
              'INSTREAM_AUDIO',
            ]).annotate({
              description:
                'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
            }),
          ),
          universalAdId: Schema.optionalKey(
            UniversalAdIdSchema.annotate({
              description:
                'A Universal Ad ID as per the VAST 4.0 spec. Applicable to the following creative types: INSTREAM_AUDIO and INSTREAM_VIDEO and VPAID.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdCreativesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreativeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdCustomEventsBatchinsert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          customEvents: Schema.optionalKey(
            Schema.Array(CustomEventSchema).annotate({
              description: 'The set of custom events to insert.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertRequest".',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomEventsBatchInsertResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdDimensionvaluesQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          dimensionName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the dimension for which values should be requested.',
            }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          filters: Schema.optionalKey(
            Schema.Array(DimensionFilterSchema).annotate({
              description: 'The list of filters by which to filter values. The filters are ANDed.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The kind of request this is, in this case dfareporting#dimensionValueRequest .',
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DimensionValueListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdDirectorySites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          acceptsInStreamVideoPlacements: Schema.optionalKey(Schema.Boolean),
          acceptsInterstitialPlacements: Schema.optionalKey(Schema.Boolean),
          acceptsPublisherPaidPlacements: Schema.optionalKey(Schema.Boolean),
          active: Schema.optionalKey(Schema.Boolean),
          dfpNetworkCode: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectorySitesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdDirectorySites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this directory site. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this directory site. This is a read-only, auto-generated field.',
            }),
          ),
          inpageTagFormats: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'STANDARD',
                'IFRAME_JAVASCRIPT_INPAGE',
                'INTERNAL_REDIRECT_INPAGE',
                'JAVASCRIPT_INPAGE',
              ]),
            ).annotate({
              description:
                'Tag types for regular placements. Acceptable values are: - "STANDARD" - "IFRAME_JAVASCRIPT_INPAGE" - "INTERNAL_REDIRECT_INPAGE" - "JAVASCRIPT_INPAGE" ',
            }),
          ),
          interstitialTagFormats: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'IFRAME_JAVASCRIPT_INTERSTITIAL',
                'INTERNAL_REDIRECT_INTERSTITIAL',
                'JAVASCRIPT_INTERSTITIAL',
              ]),
            ).annotate({
              description:
                'Tag types for interstitial placements. Acceptable values are: - "IFRAME_JAVASCRIPT_INTERSTITIAL" - "INTERNAL_REDIRECT_INTERSTITIAL" - "JAVASCRIPT_INTERSTITIAL" ',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySite".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of this directory site.' }),
          ),
          settings: Schema.optionalKey(
            DirectorySiteSettingsSchema.annotate({ description: 'Directory site settings.' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of this directory site.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectorySiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdDirectorySitesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectorySiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdDynamicTargetingKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserId: Schema.optionalKey(Schema.String),
          names: Schema.optionalKey(Schema.Array(Schema.String)),
          objectId: Schema.optionalKey(Schema.String),
          objectType: Schema.optionalKey(
            Schema.Literals([
              'OBJECT_ADVERTISER',
              'OBJECT_AD',
              'OBJECT_CREATIVE',
              'OBJECT_PLACEMENT',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicTargetingKeysListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdDynamicTargetingKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKey".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this dynamic targeting key. This is a required field. Must be less than 256 characters long and cannot contain commas. All characters are converted to lowercase.',
            }),
          ),
          objectId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the object of this dynamic targeting key. This is a required field.',
            }),
          ),
          objectType: Schema.optionalKey(
            Schema.Literals([
              'OBJECT_ADVERTISER',
              'OBJECT_AD',
              'OBJECT_CREATIVE',
              'OBJECT_PLACEMENT',
            ]).annotate({
              description:
                'Type of the object of this dynamic targeting key. This is a required field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicTargetingKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdDynamicTargetingKeysObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          objectId: Schema.String,
          name: Schema.String,
          objectType: Schema.Literals([
            'OBJECT_ADVERTISER',
            'OBJECT_AD',
            'OBJECT_CREATIVE',
            'OBJECT_PLACEMENT',
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdEventTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          adId: Schema.optionalKey(Schema.String),
          advertiserId: Schema.optionalKey(Schema.String),
          campaignId: Schema.optionalKey(Schema.String),
          definitionsOnly: Schema.optionalKey(Schema.Boolean),
          enabled: Schema.optionalKey(Schema.Boolean),
          eventTagTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'IMPRESSION_IMAGE_EVENT_TAG',
                'IMPRESSION_JAVASCRIPT_EVENT_TAG',
                'CLICK_THROUGH_EVENT_TAG',
              ]),
            ),
          ),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTagsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdEventTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this event tag. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          campaignId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
            }),
          ),
          campaignIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
            }),
          ),
          enabledByDefault: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
            }),
          ),
          excludeFromAdxRequests: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this event tag. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this event tag. This is a required field and must be less than 256 characters long.',
            }),
          ),
          siteFilterType: Schema.optionalKey(
            Schema.Literals(['WHITELIST', 'BLACKLIST']).annotate({
              description:
                'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
            }),
          ),
          siteIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
            }),
          ),
          sslCompliant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this tag is SSL-compliant or not. This is a read-only field.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['ENABLED', 'DISABLED']).annotate({
              description:
                'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'IMPRESSION_IMAGE_EVENT_TAG',
              'IMPRESSION_JAVASCRIPT_EVENT_TAG',
              'CLICK_THROUGH_EVENT_TAG',
            ]).annotate({
              description:
                'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
            }),
          ),
          urlEscapeLevels: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdEventTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this event tag. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          campaignId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
            }),
          ),
          campaignIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
            }),
          ),
          enabledByDefault: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
            }),
          ),
          excludeFromAdxRequests: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this event tag. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this event tag. This is a required field and must be less than 256 characters long.',
            }),
          ),
          siteFilterType: Schema.optionalKey(
            Schema.Literals(['WHITELIST', 'BLACKLIST']).annotate({
              description:
                'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
            }),
          ),
          siteIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
            }),
          ),
          sslCompliant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this tag is SSL-compliant or not. This is a read-only field.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['ENABLED', 'DISABLED']).annotate({
              description:
                'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'IMPRESSION_IMAGE_EVENT_TAG',
              'IMPRESSION_JAVASCRIPT_EVENT_TAG',
              'CLICK_THROUGH_EVENT_TAG',
            ]).annotate({
              description:
                'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
            }),
          ),
          urlEscapeLevels: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdEventTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this event tag. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          campaignId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
            }),
          ),
          campaignIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
            }),
          ),
          enabledByDefault: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
            }),
          ),
          excludeFromAdxRequests: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this event tag. This is a required field and must be less than 256 characters long.',
            }),
          ),
          siteFilterType: Schema.optionalKey(
            Schema.Literals(['WHITELIST', 'BLACKLIST']).annotate({
              description:
                'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
            }),
          ),
          siteIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
            }),
          ),
          sslCompliant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this tag is SSL-compliant or not. This is a read-only field.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['ENABLED', 'DISABLED']).annotate({
              description:
                'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'IMPRESSION_IMAGE_EVENT_TAG',
              'IMPRESSION_JAVASCRIPT_EVENT_TAG',
              'CLICK_THROUGH_EVENT_TAG',
            ]).annotate({
              description:
                'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
            }),
          ),
          urlEscapeLevels: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdEventTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdEventTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.Literals(['ALL', 'MINE', 'SHARED_WITH_ME'])),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'LAST_MODIFIED_TIME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFloodlightActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserId: Schema.optionalKey(Schema.String),
          floodlightActivityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
          floodlightActivityGroupName: Schema.optionalKey(Schema.String),
          floodlightActivityGroupTagString: Schema.optionalKey(Schema.String),
          floodlightActivityGroupType: Schema.optionalKey(Schema.Literals(['COUNTER', 'SALE'])),
          floodlightConfigurationId: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          tagString: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightActivitiesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdFloodlightActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          attributionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the activity is enabled for attribution.',
            }),
          ),
          cacheBustingType: Schema.optionalKey(
            Schema.Literals([
              'JAVASCRIPT',
              'ACTIVE_SERVER_PAGE',
              'JSP',
              'PHP',
              'COLD_FUSION',
            ]).annotate({
              description:
                'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
            }),
          ),
          countingMethod: Schema.optionalKey(
            Schema.Literals([
              'STANDARD_COUNTING',
              'UNIQUE_COUNTING',
              'SESSION_COUNTING',
              'TRANSACTIONS_COUNTING',
              'ITEMS_SOLD_COUNTING',
            ]).annotate({
              description:
                'Counting method for conversions for this floodlight activity. This is a required field.',
            }),
          ),
          defaultTags: Schema.optionalKey(
            Schema.Array(FloodlightActivityDynamicTagSchema).annotate({
              description: 'Dynamic floodlight tags.',
            }),
          ),
          expectedUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
            }),
          ),
          floodlightActivityGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Floodlight activity group ID of this floodlight activity. This is a required field.',
            }),
          ),
          floodlightActivityGroupName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the associated floodlight activity group. This is a read-only field.',
            }),
          ),
          floodlightActivityGroupTagString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Tag string of the associated floodlight activity group. This is a read-only field.',
            }),
          ),
          floodlightActivityGroupType: Schema.optionalKey(
            Schema.Literals(['COUNTER', 'SALE']).annotate({
              description:
                'Type of the associated floodlight activity group. This is a read-only field.',
            }),
          ),
          floodlightConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
            }),
          ),
          floodlightConfigurationIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
            }),
          ),
          floodlightTagType: Schema.optionalKey(
            Schema.Literals(['IFRAME', 'IMAGE', 'GLOBAL_SITE_TAG']).annotate({
              description:
                'The type of Floodlight tag this activity will generate. This is a required field.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this floodlight activity. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this floodlight activity. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'General notes or implementation instructions for the tag.',
            }),
          ),
          publisherTags: Schema.optionalKey(
            Schema.Array(FloodlightActivityPublisherDynamicTagSchema).annotate({
              description: 'Publisher dynamic floodlight tags.',
            }),
          ),
          secure: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this tag should use SSL.' }),
          ),
          sslCompliant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
            }),
          ),
          sslRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this floodlight activity must be SSL-compliant.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACTIVE',
              'ARCHIVED_AND_DISABLED',
              'ARCHIVED',
              'DISABLED_POLICY',
            ]).annotate({
              description:
                'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
            }),
          ),
          tagFormat: Schema.optionalKey(
            Schema.Literals(['HTML', 'XHTML']).annotate({
              description:
                'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
            }),
          ),
          tagString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
            }),
          ),
          userDefinedVariableTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'U1',
                'U2',
                'U3',
                'U4',
                'U5',
                'U6',
                'U7',
                'U8',
                'U9',
                'U10',
                'U11',
                'U12',
                'U13',
                'U14',
                'U15',
                'U16',
                'U17',
                'U18',
                'U19',
                'U20',
                'U21',
                'U22',
                'U23',
                'U24',
                'U25',
                'U26',
                'U27',
                'U28',
                'U29',
                'U30',
                'U31',
                'U32',
                'U33',
                'U34',
                'U35',
                'U36',
                'U37',
                'U38',
                'U39',
                'U40',
                'U41',
                'U42',
                'U43',
                'U44',
                'U45',
                'U46',
                'U47',
                'U48',
                'U49',
                'U50',
                'U51',
                'U52',
                'U53',
                'U54',
                'U55',
                'U56',
                'U57',
                'U58',
                'U59',
                'U60',
                'U61',
                'U62',
                'U63',
                'U64',
                'U65',
                'U66',
                'U67',
                'U68',
                'U69',
                'U70',
                'U71',
                'U72',
                'U73',
                'U74',
                'U75',
                'U76',
                'U77',
                'U78',
                'U79',
                'U80',
                'U81',
                'U82',
                'U83',
                'U84',
                'U85',
                'U86',
                'U87',
                'U88',
                'U89',
                'U90',
                'U91',
                'U92',
                'U93',
                'U94',
                'U95',
                'U96',
                'U97',
                'U98',
                'U99',
                'U100',
              ]),
            ).annotate({
              description:
                'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightActivitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdFloodlightActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          attributionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the activity is enabled for attribution.',
            }),
          ),
          cacheBustingType: Schema.optionalKey(
            Schema.Literals([
              'JAVASCRIPT',
              'ACTIVE_SERVER_PAGE',
              'JSP',
              'PHP',
              'COLD_FUSION',
            ]).annotate({
              description:
                'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
            }),
          ),
          countingMethod: Schema.optionalKey(
            Schema.Literals([
              'STANDARD_COUNTING',
              'UNIQUE_COUNTING',
              'SESSION_COUNTING',
              'TRANSACTIONS_COUNTING',
              'ITEMS_SOLD_COUNTING',
            ]).annotate({
              description:
                'Counting method for conversions for this floodlight activity. This is a required field.',
            }),
          ),
          defaultTags: Schema.optionalKey(
            Schema.Array(FloodlightActivityDynamicTagSchema).annotate({
              description: 'Dynamic floodlight tags.',
            }),
          ),
          expectedUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
            }),
          ),
          floodlightActivityGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Floodlight activity group ID of this floodlight activity. This is a required field.',
            }),
          ),
          floodlightActivityGroupName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the associated floodlight activity group. This is a read-only field.',
            }),
          ),
          floodlightActivityGroupTagString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Tag string of the associated floodlight activity group. This is a read-only field.',
            }),
          ),
          floodlightActivityGroupType: Schema.optionalKey(
            Schema.Literals(['COUNTER', 'SALE']).annotate({
              description:
                'Type of the associated floodlight activity group. This is a read-only field.',
            }),
          ),
          floodlightConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
            }),
          ),
          floodlightConfigurationIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
            }),
          ),
          floodlightTagType: Schema.optionalKey(
            Schema.Literals(['IFRAME', 'IMAGE', 'GLOBAL_SITE_TAG']).annotate({
              description:
                'The type of Floodlight tag this activity will generate. This is a required field.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this floodlight activity. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this floodlight activity. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'General notes or implementation instructions for the tag.',
            }),
          ),
          publisherTags: Schema.optionalKey(
            Schema.Array(FloodlightActivityPublisherDynamicTagSchema).annotate({
              description: 'Publisher dynamic floodlight tags.',
            }),
          ),
          secure: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this tag should use SSL.' }),
          ),
          sslCompliant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
            }),
          ),
          sslRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this floodlight activity must be SSL-compliant.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACTIVE',
              'ARCHIVED_AND_DISABLED',
              'ARCHIVED',
              'DISABLED_POLICY',
            ]).annotate({
              description:
                'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
            }),
          ),
          tagFormat: Schema.optionalKey(
            Schema.Literals(['HTML', 'XHTML']).annotate({
              description:
                'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
            }),
          ),
          tagString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
            }),
          ),
          userDefinedVariableTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'U1',
                'U2',
                'U3',
                'U4',
                'U5',
                'U6',
                'U7',
                'U8',
                'U9',
                'U10',
                'U11',
                'U12',
                'U13',
                'U14',
                'U15',
                'U16',
                'U17',
                'U18',
                'U19',
                'U20',
                'U21',
                'U22',
                'U23',
                'U24',
                'U25',
                'U26',
                'U27',
                'U28',
                'U29',
                'U30',
                'U31',
                'U32',
                'U33',
                'U34',
                'U35',
                'U36',
                'U37',
                'U38',
                'U39',
                'U40',
                'U41',
                'U42',
                'U43',
                'U44',
                'U45',
                'U46',
                'U47',
                'U48',
                'U49',
                'U50',
                'U51',
                'U52',
                'U53',
                'U54',
                'U55',
                'U56',
                'U57',
                'U58',
                'U59',
                'U60',
                'U61',
                'U62',
                'U63',
                'U64',
                'U65',
                'U66',
                'U67',
                'U68',
                'U69',
                'U70',
                'U71',
                'U72',
                'U73',
                'U74',
                'U75',
                'U76',
                'U77',
                'U78',
                'U79',
                'U80',
                'U81',
                'U82',
                'U83',
                'U84',
                'U85',
                'U86',
                'U87',
                'U88',
                'U89',
                'U90',
                'U91',
                'U92',
                'U93',
                'U94',
                'U95',
                'U96',
                'U97',
                'U98',
                'U99',
                'U100',
              ]),
            ).annotate({
              description:
                'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightActivitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdFloodlightActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          attributionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the activity is enabled for attribution.',
            }),
          ),
          cacheBustingType: Schema.optionalKey(
            Schema.Literals([
              'JAVASCRIPT',
              'ACTIVE_SERVER_PAGE',
              'JSP',
              'PHP',
              'COLD_FUSION',
            ]).annotate({
              description:
                'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
            }),
          ),
          countingMethod: Schema.optionalKey(
            Schema.Literals([
              'STANDARD_COUNTING',
              'UNIQUE_COUNTING',
              'SESSION_COUNTING',
              'TRANSACTIONS_COUNTING',
              'ITEMS_SOLD_COUNTING',
            ]).annotate({
              description:
                'Counting method for conversions for this floodlight activity. This is a required field.',
            }),
          ),
          defaultTags: Schema.optionalKey(
            Schema.Array(FloodlightActivityDynamicTagSchema).annotate({
              description: 'Dynamic floodlight tags.',
            }),
          ),
          expectedUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
            }),
          ),
          floodlightActivityGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Floodlight activity group ID of this floodlight activity. This is a required field.',
            }),
          ),
          floodlightActivityGroupName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the associated floodlight activity group. This is a read-only field.',
            }),
          ),
          floodlightActivityGroupTagString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Tag string of the associated floodlight activity group. This is a read-only field.',
            }),
          ),
          floodlightActivityGroupType: Schema.optionalKey(
            Schema.Literals(['COUNTER', 'SALE']).annotate({
              description:
                'Type of the associated floodlight activity group. This is a read-only field.',
            }),
          ),
          floodlightConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
            }),
          ),
          floodlightConfigurationIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
            }),
          ),
          floodlightTagType: Schema.optionalKey(
            Schema.Literals(['IFRAME', 'IMAGE', 'GLOBAL_SITE_TAG']).annotate({
              description:
                'The type of Floodlight tag this activity will generate. This is a required field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this floodlight activity. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'General notes or implementation instructions for the tag.',
            }),
          ),
          publisherTags: Schema.optionalKey(
            Schema.Array(FloodlightActivityPublisherDynamicTagSchema).annotate({
              description: 'Publisher dynamic floodlight tags.',
            }),
          ),
          secure: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this tag should use SSL.' }),
          ),
          sslCompliant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
            }),
          ),
          sslRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this floodlight activity must be SSL-compliant.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACTIVE',
              'ARCHIVED_AND_DISABLED',
              'ARCHIVED',
              'DISABLED_POLICY',
            ]).annotate({
              description:
                'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
            }),
          ),
          tagFormat: Schema.optionalKey(
            Schema.Literals(['HTML', 'XHTML']).annotate({
              description:
                'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
            }),
          ),
          tagString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
            }),
          ),
          userDefinedVariableTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'U1',
                'U2',
                'U3',
                'U4',
                'U5',
                'U6',
                'U7',
                'U8',
                'U9',
                'U10',
                'U11',
                'U12',
                'U13',
                'U14',
                'U15',
                'U16',
                'U17',
                'U18',
                'U19',
                'U20',
                'U21',
                'U22',
                'U23',
                'U24',
                'U25',
                'U26',
                'U27',
                'U28',
                'U29',
                'U30',
                'U31',
                'U32',
                'U33',
                'U34',
                'U35',
                'U36',
                'U37',
                'U38',
                'U39',
                'U40',
                'U41',
                'U42',
                'U43',
                'U44',
                'U45',
                'U46',
                'U47',
                'U48',
                'U49',
                'U50',
                'U51',
                'U52',
                'U53',
                'U54',
                'U55',
                'U56',
                'U57',
                'U58',
                'U59',
                'U60',
                'U61',
                'U62',
                'U63',
                'U64',
                'U65',
                'U66',
                'U67',
                'U68',
                'U69',
                'U70',
                'U71',
                'U72',
                'U73',
                'U74',
                'U75',
                'U76',
                'U77',
                'U78',
                'U79',
                'U80',
                'U81',
                'U82',
                'U83',
                'U84',
                'U85',
                'U86',
                'U87',
                'U88',
                'U89',
                'U90',
                'U91',
                'U92',
                'U93',
                'U94',
                'U95',
                'U96',
                'U97',
                'U98',
                'U99',
                'U100',
              ]),
            ).annotate({
              description:
                'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightActivitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdFloodlightActivitiesGeneratetag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          floodlightActivityId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightActivitiesGenerateTagResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFloodlightActivitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdFloodlightActivitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFloodlightActivityGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserId: Schema.optionalKey(Schema.String),
          floodlightConfigurationId: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          type: Schema.optionalKey(Schema.Literals(['COUNTER', 'SALE'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightActivityGroupsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdFloodlightActivityGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          floodlightConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Floodlight configuration ID of this floodlight activity group. This is a required field.',
            }),
          ),
          floodlightConfigurationIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this floodlight activity group. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this floodlight activity group. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
            }),
          ),
          tagString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['COUNTER', 'SALE']).annotate({
              description:
                'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightActivityGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdFloodlightActivityGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          floodlightConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Floodlight configuration ID of this floodlight activity group. This is a required field.',
            }),
          ),
          floodlightConfigurationIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this floodlight activity group. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this floodlight activity group. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
            }),
          ),
          tagString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['COUNTER', 'SALE']).annotate({
              description:
                'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightActivityGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdFloodlightActivityGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          floodlightConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Floodlight configuration ID of this floodlight activity group. This is a required field.',
            }),
          ),
          floodlightConfigurationIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the floodlight configuration. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this floodlight activity group. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
            }),
          ),
          tagString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['COUNTER', 'SALE']).annotate({
              description:
                'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightActivityGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFloodlightActivityGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightActivityGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFloodlightConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightConfigurationsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdFloodlightConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this floodlight configuration. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of the parent advertiser of this floodlight configuration.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          analyticsDataSharingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether advertiser data is shared with Google Analytics.',
            }),
          ),
          customViewabilityMetric: Schema.optionalKey(
            CustomViewabilityMetricSchema.annotate({
              description: 'Custom Viewability metric for the floodlight configuration.',
            }),
          ),
          exposureToConversionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the exposure-to-conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
            }),
          ),
          firstDayOfWeek: Schema.optionalKey(
            Schema.Literals(['MONDAY', 'SUNDAY']).annotate({
              description:
                'Day that will be counted as the first day of the week in reports. This is a required field.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this floodlight configuration. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this floodlight configuration. This is a read-only, auto-generated field.',
            }),
          ),
          inAppAttributionTrackingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether in-app attribution tracking is enabled.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfiguration".',
            }),
          ),
          lookbackConfiguration: Schema.optionalKey(
            LookbackConfigurationSchema.annotate({
              description: 'Lookback window settings for this floodlight configuration.',
            }),
          ),
          naturalSearchConversionAttributionOption: Schema.optionalKey(
            Schema.Literals([
              'EXCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
              'INCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
              'INCLUDE_NATURAL_SEARCH_TIERED_CONVERSION_ATTRIBUTION',
            ]).annotate({
              description: 'Types of attribution options for natural search conversions.',
            }),
          ),
          omnitureSettings: Schema.optionalKey(
            OmnitureSettingsSchema.annotate({
              description: 'Settings for Campaign Manager Omniture integration.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this floodlight configuration. This is a read-only field that can be left blank.',
            }),
          ),
          tagSettings: Schema.optionalKey(
            TagSettingsSchema.annotate({
              description: 'Configuration settings for dynamic and image floodlight tags.',
            }),
          ),
          thirdPartyAuthenticationTokens: Schema.optionalKey(
            Schema.Array(ThirdPartyAuthenticationTokenSchema).annotate({
              description:
                'List of third-party authentication tokens enabled for this configuration.',
            }),
          ),
          userDefinedVariableConfigurations: Schema.optionalKey(
            Schema.Array(UserDefinedVariableConfigurationSchema).annotate({
              description: 'List of user defined variables enabled for this configuration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdFloodlightConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this floodlight configuration. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of the parent advertiser of this floodlight configuration.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          analyticsDataSharingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether advertiser data is shared with Google Analytics.',
            }),
          ),
          customViewabilityMetric: Schema.optionalKey(
            CustomViewabilityMetricSchema.annotate({
              description: 'Custom Viewability metric for the floodlight configuration.',
            }),
          ),
          exposureToConversionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the exposure-to-conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
            }),
          ),
          firstDayOfWeek: Schema.optionalKey(
            Schema.Literals(['MONDAY', 'SUNDAY']).annotate({
              description:
                'Day that will be counted as the first day of the week in reports. This is a required field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this floodlight configuration. This is a read-only, auto-generated field.',
            }),
          ),
          inAppAttributionTrackingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether in-app attribution tracking is enabled.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfiguration".',
            }),
          ),
          lookbackConfiguration: Schema.optionalKey(
            LookbackConfigurationSchema.annotate({
              description: 'Lookback window settings for this floodlight configuration.',
            }),
          ),
          naturalSearchConversionAttributionOption: Schema.optionalKey(
            Schema.Literals([
              'EXCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
              'INCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
              'INCLUDE_NATURAL_SEARCH_TIERED_CONVERSION_ATTRIBUTION',
            ]).annotate({
              description: 'Types of attribution options for natural search conversions.',
            }),
          ),
          omnitureSettings: Schema.optionalKey(
            OmnitureSettingsSchema.annotate({
              description: 'Settings for Campaign Manager Omniture integration.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this floodlight configuration. This is a read-only field that can be left blank.',
            }),
          ),
          tagSettings: Schema.optionalKey(
            TagSettingsSchema.annotate({
              description: 'Configuration settings for dynamic and image floodlight tags.',
            }),
          ),
          thirdPartyAuthenticationTokens: Schema.optionalKey(
            Schema.Array(ThirdPartyAuthenticationTokenSchema).annotate({
              description:
                'List of third-party authentication tokens enabled for this configuration.',
            }),
          ),
          userDefinedVariableConfigurations: Schema.optionalKey(
            Schema.Array(UserDefinedVariableConfigurationSchema).annotate({
              description: 'List of user defined variables enabled for this configuration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdFloodlightConfigurationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FloodlightConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdLanguages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LanguagesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdMetros: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetrosListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdMobileApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          directories: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'UNKNOWN',
                'APPLE_APP_STORE',
                'GOOGLE_PLAY_STORE',
                'ROKU_APP_STORE',
                'AMAZON_FIRETV_APP_STORE',
                'PLAYSTATION_APP_STORE',
                'APPLE_TV_APP_STORE',
                'XBOX_APP_STORE',
                'SAMSUNG_TV_APP_STORE',
                'ANDROID_TV_APP_STORE',
                'GENERIC_CTV_APP_STORE',
              ]),
            ),
          ),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MobileAppsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdMobileAppsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MobileAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdMobileCarriers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MobileCarriersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdMobileCarriersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MobileCarrierSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdOperatingSystemVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperatingSystemVersionsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdOperatingSystemVersionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperatingSystemVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdOperatingSystems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperatingSystemsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdOperatingSystemsDartId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          dartId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperatingSystemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlacementGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserIds: Schema.optionalKey(Schema.Array(Schema.String)),
          archived: Schema.optionalKey(Schema.Boolean),
          campaignIds: Schema.optionalKey(Schema.Array(Schema.String)),
          contentCategoryIds: Schema.optionalKey(Schema.Array(Schema.String)),
          directorySiteIds: Schema.optionalKey(Schema.Array(Schema.String)),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxEndDate: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(800),
            ),
          ),
          maxStartDate: Schema.optionalKey(Schema.String),
          minEndDate: Schema.optionalKey(Schema.String),
          minStartDate: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          placementGroupType: Schema.optionalKey(
            Schema.Literals(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK']),
          ),
          placementStrategyIds: Schema.optionalKey(Schema.Array(Schema.String)),
          pricingTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'PRICING_TYPE_CPM',
                'PRICING_TYPE_CPC',
                'PRICING_TYPE_CPA',
                'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
                'PRICING_TYPE_FLAT_RATE_CLICKS',
                'PRICING_TYPE_CPM_ACTIVEVIEW',
              ]),
            ),
          ),
          searchString: Schema.optionalKey(Schema.String),
          siteIds: Schema.optionalKey(Schema.Array(Schema.String)),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementGroupsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdPlacementGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this placement group. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this placement group. This is a required field on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this placement group is archived.' }),
          ),
          campaignId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Campaign ID of this placement group. This field is required on insertion.',
            }),
          ),
          campaignIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
            }),
          ),
          childPlacementIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comments for this placement group.' }),
          ),
          contentCategoryId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the content category assigned to this placement group.',
            }),
          ),
          createInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the creation of this placement group. This is a read-only field.',
            }),
          ),
          directorySiteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
            }),
          ),
          directorySiteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({ description: 'External ID for this placement.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this placement group. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this placement group. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the most recent modification of this placement group. This is a read-only field.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this placement group. This is a required field and must be less than 256 characters long.',
            }),
          ),
          placementGroupType: Schema.optionalKey(
            Schema.Literals(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK']).annotate({
              description:
                'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
            }),
          ),
          placementStrategyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the placement strategy assigned to this placement group.',
            }),
          ),
          pricingSchedule: Schema.optionalKey(
            PricingScheduleSchema.annotate({
              description:
                'Pricing schedule of this placement group. This field is required on insertion.',
            }),
          ),
          primaryPlacementId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
            }),
          ),
          primaryPlacementIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the primary placement. This is a read-only, auto-generated field.',
            }),
          ),
          siteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
            }),
          ),
          siteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdPlacementGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this placement group. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this placement group. This is a required field on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this placement group is archived.' }),
          ),
          campaignId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Campaign ID of this placement group. This field is required on insertion.',
            }),
          ),
          campaignIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
            }),
          ),
          childPlacementIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comments for this placement group.' }),
          ),
          contentCategoryId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the content category assigned to this placement group.',
            }),
          ),
          createInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the creation of this placement group. This is a read-only field.',
            }),
          ),
          directorySiteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
            }),
          ),
          directorySiteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({ description: 'External ID for this placement.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this placement group. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this placement group. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the most recent modification of this placement group. This is a read-only field.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this placement group. This is a required field and must be less than 256 characters long.',
            }),
          ),
          placementGroupType: Schema.optionalKey(
            Schema.Literals(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK']).annotate({
              description:
                'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
            }),
          ),
          placementStrategyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the placement strategy assigned to this placement group.',
            }),
          ),
          pricingSchedule: Schema.optionalKey(
            PricingScheduleSchema.annotate({
              description:
                'Pricing schedule of this placement group. This field is required on insertion.',
            }),
          ),
          primaryPlacementId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
            }),
          ),
          primaryPlacementIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the primary placement. This is a read-only, auto-generated field.',
            }),
          ),
          siteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
            }),
          ),
          siteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdPlacementGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this placement group. This is a read-only field that can be left blank.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this placement group. This is a required field on insertion.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this placement group is archived.' }),
          ),
          campaignId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Campaign ID of this placement group. This field is required on insertion.',
            }),
          ),
          campaignIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
            }),
          ),
          childPlacementIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comments for this placement group.' }),
          ),
          contentCategoryId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the content category assigned to this placement group.',
            }),
          ),
          createInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the creation of this placement group. This is a read-only field.',
            }),
          ),
          directorySiteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
            }),
          ),
          directorySiteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({ description: 'External ID for this placement.' }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this placement group. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the most recent modification of this placement group. This is a read-only field.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this placement group. This is a required field and must be less than 256 characters long.',
            }),
          ),
          placementGroupType: Schema.optionalKey(
            Schema.Literals(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK']).annotate({
              description:
                'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
            }),
          ),
          placementStrategyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the placement strategy assigned to this placement group.',
            }),
          ),
          pricingSchedule: Schema.optionalKey(
            PricingScheduleSchema.annotate({
              description:
                'Pricing schedule of this placement group. This field is required on insertion.',
            }),
          ),
          primaryPlacementId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
            }),
          ),
          primaryPlacementIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the primary placement. This is a read-only, auto-generated field.',
            }),
          ),
          siteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
            }),
          ),
          siteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlacementGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlacementStrategies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementStrategiesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdPlacementStrategies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this placement strategy.This is a read-only field that can be left blank.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this placement strategy. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementStrategySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdPlacementStrategies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this placement strategy.This is a read-only field that can be left blank.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this placement strategy. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementStrategySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdPlacementStrategies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this placement strategy.This is a read-only field that can be left blank.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementStrategySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlacementStrategiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementStrategySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdPlacementStrategiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlacements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserIds: Schema.optionalKey(Schema.Array(Schema.String)),
          archived: Schema.optionalKey(Schema.Boolean),
          campaignIds: Schema.optionalKey(Schema.Array(Schema.String)),
          compatibilities: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'DISPLAY',
                'DISPLAY_INTERSTITIAL',
                'APP',
                'APP_INTERSTITIAL',
                'IN_STREAM_VIDEO',
                'IN_STREAM_AUDIO',
              ]),
            ),
          ),
          contentCategoryIds: Schema.optionalKey(Schema.Array(Schema.String)),
          directorySiteIds: Schema.optionalKey(Schema.Array(Schema.String)),
          groupIds: Schema.optionalKey(Schema.Array(Schema.String)),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxEndDate: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          maxStartDate: Schema.optionalKey(Schema.String),
          minEndDate: Schema.optionalKey(Schema.String),
          minStartDate: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          paymentSource: Schema.optionalKey(
            Schema.Literals(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID']),
          ),
          placementStrategyIds: Schema.optionalKey(Schema.Array(Schema.String)),
          pricingTypes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'PRICING_TYPE_CPM',
                'PRICING_TYPE_CPC',
                'PRICING_TYPE_CPA',
                'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
                'PRICING_TYPE_FLAT_RATE_CLICKS',
                'PRICING_TYPE_CPM_ACTIVEVIEW',
              ]),
            ),
          ),
          searchString: Schema.optionalKey(Schema.String),
          siteIds: Schema.optionalKey(Schema.Array(Schema.String)),
          sizeIds: Schema.optionalKey(Schema.Array(Schema.String)),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdPlacements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Account ID of this placement. This field can be left blank.',
            }),
          ),
          adBlockingOptOut: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
            }),
          ),
          additionalSizes: Schema.optionalKey(
            Schema.Array(SizeSchema).annotate({
              description:
                'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser ID of this placement. This field can be left blank.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this placement is archived.' }),
          ),
          campaignId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Campaign ID of this placement. This field is a required field on insertion.',
            }),
          ),
          campaignIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comments for this placement.' }),
          ),
          compatibility: Schema.optionalKey(
            Schema.Literals([
              'DISPLAY',
              'DISPLAY_INTERSTITIAL',
              'APP',
              'APP_INTERSTITIAL',
              'IN_STREAM_VIDEO',
              'IN_STREAM_AUDIO',
            ]).annotate({
              description:
                'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
            }),
          ),
          contentCategoryId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the content category assigned to this placement.',
            }),
          ),
          createInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the creation of this placement. This is a read-only field.',
            }),
          ),
          directorySiteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
            }),
          ),
          directorySiteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({ description: 'External ID for this placement.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this placement. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this placement. This is a read-only, auto-generated field.',
            }),
          ),
          keyName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Key name of this placement. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the most recent modification of this placement. This is a read-only field.',
            }),
          ),
          lookbackConfiguration: Schema.optionalKey(
            LookbackConfigurationSchema.annotate({
              description: 'Lookback window settings for this placement.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
            }),
          ),
          paymentApproved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
            }),
          ),
          paymentSource: Schema.optionalKey(
            Schema.Literals(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID']).annotate({
              description:
                'Payment source for this placement. This is a required field that is read-only after insertion.',
            }),
          ),
          placementGroupId: Schema.optionalKey(
            Schema.String.annotate({ description: "ID of this placement's group, if applicable." }),
          ),
          placementGroupIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the placement group. This is a read-only, auto-generated field.',
            }),
          ),
          placementStrategyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the placement strategy assigned to this placement.',
            }),
          ),
          pricingSchedule: Schema.optionalKey(
            PricingScheduleSchema.annotate({
              description:
                'Pricing schedule of this placement. This field is required on insertion, specifically subfields startDate, endDate and pricingType.',
            }),
          ),
          primary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
            }),
          ),
          publisherUpdateInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the last publisher update. This is a read-only field.',
            }),
          ),
          siteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
            }),
          ),
          siteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
            }),
          ),
          size: Schema.optionalKey(
            SizeSchema.annotate({
              description:
                'Size associated with this placement. When inserting or updating a placement, only the size ID field is used. This field is required on insertion.',
            }),
          ),
          sslRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether creatives assigned to this placement must be SSL-compliant.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'PENDING_REVIEW',
              'PAYMENT_ACCEPTED',
              'PAYMENT_REJECTED',
              'ACKNOWLEDGE_REJECTION',
              'ACKNOWLEDGE_ACCEPTANCE',
              'DRAFT',
            ]).annotate({ description: 'Third-party placement status.' }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subaccount ID of this placement. This field can be left blank.',
            }),
          ),
          tagFormats: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'PLACEMENT_TAG_STANDARD',
                'PLACEMENT_TAG_IFRAME_JAVASCRIPT',
                'PLACEMENT_TAG_IFRAME_ILAYER',
                'PLACEMENT_TAG_INTERNAL_REDIRECT',
                'PLACEMENT_TAG_JAVASCRIPT',
                'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT',
                'PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT',
                'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT',
                'PLACEMENT_TAG_CLICK_COMMANDS',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH',
                'PLACEMENT_TAG_TRACKING',
                'PLACEMENT_TAG_TRACKING_IFRAME',
                'PLACEMENT_TAG_TRACKING_JAVASCRIPT',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3',
                'PLACEMENT_TAG_IFRAME_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4',
                'PLACEMENT_TAG_TRACKING_THIRD_PARTY_MEASUREMENT',
              ]),
            ).annotate({
              description:
                'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
            }),
          ),
          tagSetting: Schema.optionalKey(
            TagSettingSchema.annotate({ description: 'Tag settings for this placement.' }),
          ),
          videoActiveViewOptOut: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
            }),
          ),
          videoSettings: Schema.optionalKey(
            VideoSettingsSchema.annotate({
              description:
                'A collection of settings which affect video creatives served through this placement. Applicable to placements with IN_STREAM_VIDEO compatibility.',
            }),
          ),
          vpaidAdapterChoice: Schema.optionalKey(
            Schema.Literals(['DEFAULT', 'FLASH', 'HTML5', 'BOTH']).annotate({
              description:
                'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdPlacements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Account ID of this placement. This field can be left blank.',
            }),
          ),
          adBlockingOptOut: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
            }),
          ),
          additionalSizes: Schema.optionalKey(
            Schema.Array(SizeSchema).annotate({
              description:
                'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser ID of this placement. This field can be left blank.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this placement is archived.' }),
          ),
          campaignId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Campaign ID of this placement. This field is a required field on insertion.',
            }),
          ),
          campaignIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comments for this placement.' }),
          ),
          compatibility: Schema.optionalKey(
            Schema.Literals([
              'DISPLAY',
              'DISPLAY_INTERSTITIAL',
              'APP',
              'APP_INTERSTITIAL',
              'IN_STREAM_VIDEO',
              'IN_STREAM_AUDIO',
            ]).annotate({
              description:
                'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
            }),
          ),
          contentCategoryId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the content category assigned to this placement.',
            }),
          ),
          createInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the creation of this placement. This is a read-only field.',
            }),
          ),
          directorySiteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
            }),
          ),
          directorySiteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({ description: 'External ID for this placement.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this placement. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this placement. This is a read-only, auto-generated field.',
            }),
          ),
          keyName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Key name of this placement. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the most recent modification of this placement. This is a read-only field.',
            }),
          ),
          lookbackConfiguration: Schema.optionalKey(
            LookbackConfigurationSchema.annotate({
              description: 'Lookback window settings for this placement.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
            }),
          ),
          paymentApproved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
            }),
          ),
          paymentSource: Schema.optionalKey(
            Schema.Literals(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID']).annotate({
              description:
                'Payment source for this placement. This is a required field that is read-only after insertion.',
            }),
          ),
          placementGroupId: Schema.optionalKey(
            Schema.String.annotate({ description: "ID of this placement's group, if applicable." }),
          ),
          placementGroupIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the placement group. This is a read-only, auto-generated field.',
            }),
          ),
          placementStrategyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the placement strategy assigned to this placement.',
            }),
          ),
          pricingSchedule: Schema.optionalKey(
            PricingScheduleSchema.annotate({
              description:
                'Pricing schedule of this placement. This field is required on insertion, specifically subfields startDate, endDate and pricingType.',
            }),
          ),
          primary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
            }),
          ),
          publisherUpdateInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the last publisher update. This is a read-only field.',
            }),
          ),
          siteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
            }),
          ),
          siteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
            }),
          ),
          size: Schema.optionalKey(
            SizeSchema.annotate({
              description:
                'Size associated with this placement. When inserting or updating a placement, only the size ID field is used. This field is required on insertion.',
            }),
          ),
          sslRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether creatives assigned to this placement must be SSL-compliant.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'PENDING_REVIEW',
              'PAYMENT_ACCEPTED',
              'PAYMENT_REJECTED',
              'ACKNOWLEDGE_REJECTION',
              'ACKNOWLEDGE_ACCEPTANCE',
              'DRAFT',
            ]).annotate({ description: 'Third-party placement status.' }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subaccount ID of this placement. This field can be left blank.',
            }),
          ),
          tagFormats: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'PLACEMENT_TAG_STANDARD',
                'PLACEMENT_TAG_IFRAME_JAVASCRIPT',
                'PLACEMENT_TAG_IFRAME_ILAYER',
                'PLACEMENT_TAG_INTERNAL_REDIRECT',
                'PLACEMENT_TAG_JAVASCRIPT',
                'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT',
                'PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT',
                'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT',
                'PLACEMENT_TAG_CLICK_COMMANDS',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH',
                'PLACEMENT_TAG_TRACKING',
                'PLACEMENT_TAG_TRACKING_IFRAME',
                'PLACEMENT_TAG_TRACKING_JAVASCRIPT',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3',
                'PLACEMENT_TAG_IFRAME_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4',
                'PLACEMENT_TAG_TRACKING_THIRD_PARTY_MEASUREMENT',
              ]),
            ).annotate({
              description:
                'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
            }),
          ),
          tagSetting: Schema.optionalKey(
            TagSettingSchema.annotate({ description: 'Tag settings for this placement.' }),
          ),
          videoActiveViewOptOut: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
            }),
          ),
          videoSettings: Schema.optionalKey(
            VideoSettingsSchema.annotate({
              description:
                'A collection of settings which affect video creatives served through this placement. Applicable to placements with IN_STREAM_VIDEO compatibility.',
            }),
          ),
          vpaidAdapterChoice: Schema.optionalKey(
            Schema.Literals(['DEFAULT', 'FLASH', 'HTML5', 'BOTH']).annotate({
              description:
                'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdPlacements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Account ID of this placement. This field can be left blank.',
            }),
          ),
          adBlockingOptOut: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
            }),
          ),
          additionalSizes: Schema.optionalKey(
            Schema.Array(SizeSchema).annotate({
              description:
                'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Advertiser ID of this placement. This field can be left blank.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this placement is archived.' }),
          ),
          campaignId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Campaign ID of this placement. This field is a required field on insertion.',
            }),
          ),
          campaignIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the campaign. This is a read-only, auto-generated field.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comments for this placement.' }),
          ),
          compatibility: Schema.optionalKey(
            Schema.Literals([
              'DISPLAY',
              'DISPLAY_INTERSTITIAL',
              'APP',
              'APP_INTERSTITIAL',
              'IN_STREAM_VIDEO',
              'IN_STREAM_AUDIO',
            ]).annotate({
              description:
                'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
            }),
          ),
          contentCategoryId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the content category assigned to this placement.',
            }),
          ),
          createInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the creation of this placement. This is a read-only field.',
            }),
          ),
          directorySiteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
            }),
          ),
          directorySiteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({ description: 'External ID for this placement.' }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this placement. This is a read-only, auto-generated field.',
            }),
          ),
          keyName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Key name of this placement. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
            }),
          ),
          lastModifiedInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the most recent modification of this placement. This is a read-only field.',
            }),
          ),
          lookbackConfiguration: Schema.optionalKey(
            LookbackConfigurationSchema.annotate({
              description: 'Lookback window settings for this placement.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
            }),
          ),
          paymentApproved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
            }),
          ),
          paymentSource: Schema.optionalKey(
            Schema.Literals(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID']).annotate({
              description:
                'Payment source for this placement. This is a required field that is read-only after insertion.',
            }),
          ),
          placementGroupId: Schema.optionalKey(
            Schema.String.annotate({ description: "ID of this placement's group, if applicable." }),
          ),
          placementGroupIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the placement group. This is a read-only, auto-generated field.',
            }),
          ),
          placementStrategyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the placement strategy assigned to this placement.',
            }),
          ),
          pricingSchedule: Schema.optionalKey(
            PricingScheduleSchema.annotate({
              description:
                'Pricing schedule of this placement. This field is required on insertion, specifically subfields startDate, endDate and pricingType.',
            }),
          ),
          primary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
            }),
          ),
          publisherUpdateInfo: Schema.optionalKey(
            LastModifiedInfoSchema.annotate({
              description:
                'Information about the last publisher update. This is a read-only field.',
            }),
          ),
          siteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
            }),
          ),
          siteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the site. This is a read-only, auto-generated field.',
            }),
          ),
          size: Schema.optionalKey(
            SizeSchema.annotate({
              description:
                'Size associated with this placement. When inserting or updating a placement, only the size ID field is used. This field is required on insertion.',
            }),
          ),
          sslRequired: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether creatives assigned to this placement must be SSL-compliant.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'PENDING_REVIEW',
              'PAYMENT_ACCEPTED',
              'PAYMENT_REJECTED',
              'ACKNOWLEDGE_REJECTION',
              'ACKNOWLEDGE_ACCEPTANCE',
              'DRAFT',
            ]).annotate({ description: 'Third-party placement status.' }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subaccount ID of this placement. This field can be left blank.',
            }),
          ),
          tagFormats: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'PLACEMENT_TAG_STANDARD',
                'PLACEMENT_TAG_IFRAME_JAVASCRIPT',
                'PLACEMENT_TAG_IFRAME_ILAYER',
                'PLACEMENT_TAG_INTERNAL_REDIRECT',
                'PLACEMENT_TAG_JAVASCRIPT',
                'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT',
                'PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT',
                'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT',
                'PLACEMENT_TAG_CLICK_COMMANDS',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH',
                'PLACEMENT_TAG_TRACKING',
                'PLACEMENT_TAG_TRACKING_IFRAME',
                'PLACEMENT_TAG_TRACKING_JAVASCRIPT',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3',
                'PLACEMENT_TAG_IFRAME_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4',
                'PLACEMENT_TAG_TRACKING_THIRD_PARTY_MEASUREMENT',
              ]),
            ).annotate({
              description:
                'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
            }),
          ),
          tagSetting: Schema.optionalKey(
            TagSettingSchema.annotate({ description: 'Tag settings for this placement.' }),
          ),
          videoActiveViewOptOut: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
            }),
          ),
          videoSettings: Schema.optionalKey(
            VideoSettingsSchema.annotate({
              description:
                'A collection of settings which affect video creatives served through this placement. Applicable to placements with IN_STREAM_VIDEO compatibility.',
            }),
          ),
          vpaidAdapterChoice: Schema.optionalKey(
            Schema.Literals(['DEFAULT', 'FLASH', 'HTML5', 'BOTH']).annotate({
              description:
                'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdPlacementsGeneratetags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          campaignId: Schema.optionalKey(Schema.String),
          placementIds: Schema.optionalKey(Schema.Array(Schema.String)),
          tagFormats: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'PLACEMENT_TAG_STANDARD',
                'PLACEMENT_TAG_IFRAME_JAVASCRIPT',
                'PLACEMENT_TAG_IFRAME_ILAYER',
                'PLACEMENT_TAG_INTERNAL_REDIRECT',
                'PLACEMENT_TAG_JAVASCRIPT',
                'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT',
                'PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT',
                'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT',
                'PLACEMENT_TAG_CLICK_COMMANDS',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH',
                'PLACEMENT_TAG_TRACKING',
                'PLACEMENT_TAG_TRACKING_IFRAME',
                'PLACEMENT_TAG_TRACKING_JAVASCRIPT',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3',
                'PLACEMENT_TAG_IFRAME_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4',
                'PLACEMENT_TAG_TRACKING_THIRD_PARTY_MEASUREMENT',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementsGenerateTagsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlacementsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlacementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlatformTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlatformTypesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPlatformTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlatformTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPostalCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostalCodesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdPostalCodesCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          code: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostalCodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserIds: Schema.optionalKey(Schema.Array(Schema.String)),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsProjectIdInventoryItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          projectId: Schema.String,
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          inPlan: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          orderId: Schema.optionalKey(Schema.Array(Schema.String)),
          pageToken: Schema.optionalKey(Schema.String),
          siteId: Schema.optionalKey(Schema.Array(Schema.String)),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          type: Schema.optionalKey(
            Schema.Literals(['PLANNING_PLACEMENT_TYPE_REGULAR', 'PLANNING_PLACEMENT_TYPE_CREDIT']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InventoryItemsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsProjectIdInventoryItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          projectId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InventoryItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsProjectIdOrderDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          projectId: Schema.String,
          approved: Schema.optionalKey(Schema.Boolean),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          orderId: Schema.optionalKey(Schema.Array(Schema.String)),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          siteId: Schema.optionalKey(Schema.Array(Schema.String)),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderDocumentsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsProjectIdOrderDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          projectId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsProjectIdOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          projectId: Schema.String,
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          siteId: Schema.optionalKey(Schema.Array(Schema.String)),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrdersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdProjectsProjectIdOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          projectId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdRemarketingListShares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListShare".',
            }),
          ),
          remarketingListId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Remarketing list ID. This is a read-only, auto-generated field.',
            }),
          ),
          sharedAccountIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Accounts that the remarketing list is shared with.',
            }),
          ),
          sharedAdvertiserIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Advertisers that the remarketing list is shared with.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemarketingListShareSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdRemarketingListShares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListShare".',
            }),
          ),
          remarketingListId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Remarketing list ID. This is a read-only, auto-generated field.',
            }),
          ),
          sharedAccountIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Accounts that the remarketing list is shared with.',
            }),
          ),
          sharedAdvertiserIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Advertisers that the remarketing list is shared with.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemarketingListShareSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdRemarketingListSharesRemarketingListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          remarketingListId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemarketingListShareSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdRemarketingLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserId: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          floodlightActivityId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemarketingListsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdRemarketingLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this remarketing list is active.' }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Remarketing list description.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Remarketing list ID. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
            }),
          ),
          lifeSpan: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
            }),
          ),
          listPopulationRule: Schema.optionalKey(
            ListPopulationRuleSchema.annotate({
              description: 'Rule used to populate the remarketing list with users.',
            }),
          ),
          listSize: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Number of users currently in the list. This is a read-only field.',
            }),
          ),
          listSource: Schema.optionalKey(
            Schema.Literals([
              'REMARKETING_LIST_SOURCE_OTHER',
              'REMARKETING_LIST_SOURCE_ADX',
              'REMARKETING_LIST_SOURCE_DFP',
              'REMARKETING_LIST_SOURCE_XFP',
              'REMARKETING_LIST_SOURCE_DFA',
              'REMARKETING_LIST_SOURCE_GA',
              'REMARKETING_LIST_SOURCE_YOUTUBE',
              'REMARKETING_LIST_SOURCE_DBM',
              'REMARKETING_LIST_SOURCE_GPLUS',
              'REMARKETING_LIST_SOURCE_DMP',
              'REMARKETING_LIST_SOURCE_PLAY_STORE',
            ]).annotate({
              description: 'Product from which this remarketing list was originated.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemarketingListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdRemarketingLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this remarketing list is active.' }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Remarketing list description.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Remarketing list ID. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
            }),
          ),
          lifeSpan: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
            }),
          ),
          listPopulationRule: Schema.optionalKey(
            ListPopulationRuleSchema.annotate({
              description: 'Rule used to populate the remarketing list with users.',
            }),
          ),
          listSize: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Number of users currently in the list. This is a read-only field.',
            }),
          ),
          listSource: Schema.optionalKey(
            Schema.Literals([
              'REMARKETING_LIST_SOURCE_OTHER',
              'REMARKETING_LIST_SOURCE_ADX',
              'REMARKETING_LIST_SOURCE_DFP',
              'REMARKETING_LIST_SOURCE_XFP',
              'REMARKETING_LIST_SOURCE_DFA',
              'REMARKETING_LIST_SOURCE_GA',
              'REMARKETING_LIST_SOURCE_YOUTUBE',
              'REMARKETING_LIST_SOURCE_DBM',
              'REMARKETING_LIST_SOURCE_GPLUS',
              'REMARKETING_LIST_SOURCE_DMP',
              'REMARKETING_LIST_SOURCE_PLAY_STORE',
            ]).annotate({
              description: 'Product from which this remarketing list was originated.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemarketingListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdRemarketingLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this remarketing list is active.' }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Remarketing list description.' }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
            }),
          ),
          lifeSpan: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
            }),
          ),
          listPopulationRule: Schema.optionalKey(
            ListPopulationRuleSchema.annotate({
              description: 'Rule used to populate the remarketing list with users.',
            }),
          ),
          listSize: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Number of users currently in the list. This is a read-only field.',
            }),
          ),
          listSource: Schema.optionalKey(
            Schema.Literals([
              'REMARKETING_LIST_SOURCE_OTHER',
              'REMARKETING_LIST_SOURCE_ADX',
              'REMARKETING_LIST_SOURCE_DFP',
              'REMARKETING_LIST_SOURCE_XFP',
              'REMARKETING_LIST_SOURCE_DFA',
              'REMARKETING_LIST_SOURCE_GA',
              'REMARKETING_LIST_SOURCE_YOUTUBE',
              'REMARKETING_LIST_SOURCE_DBM',
              'REMARKETING_LIST_SOURCE_GPLUS',
              'REMARKETING_LIST_SOURCE_DMP',
              'REMARKETING_LIST_SOURCE_PLAY_STORE',
            ]).annotate({
              description: 'Product from which this remarketing list was originated.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemarketingListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdRemarketingListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemarketingListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.Literals(['ALL', 'MINE'])),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'LAST_MODIFIED_TIME', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The account ID to which this report belongs.' }),
          ),
          criteria: Schema.optionalKey(
            Schema.Struct({
              activities: Schema.optionalKey(
                ActivitiesSchema.annotate({ description: 'Activity group.' }),
              ),
              customRichMediaEvents: Schema.optionalKey(
                CustomRichMediaEventsSchema.annotate({
                  description: 'Custom Rich Media Events group.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range for which this report should be run.',
                }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description:
                    'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of standard dimensions the report should include.',
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "STANDARD".' }),
          ),
          crossDimensionReachCriteria: Schema.optionalKey(
            Schema.Struct({
              breakdown: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimension: Schema.optionalKey(
                Schema.Literals([
                  'ADVERTISER',
                  'CAMPAIGN',
                  'SITE_BY_ADVERTISER',
                  'SITE_BY_CAMPAIGN',
                ]).annotate({ description: 'The dimension option.' }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: 'The list of filters on which dimensions are filtered.',
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              overlapMetricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of overlap metrics the report should include.',
                }),
              ),
              pivoted: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the report is pivoted or not. Defaults to true.',
                }),
              ),
            }).annotate({
              description: 'The report criteria for a report of type "CROSS_DIMENSION_REACH".',
            }),
          ),
          delivery: Schema.optionalKey(
            Schema.Struct({
              emailOwner: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the report should be emailed to the report owner.',
                }),
              ),
              emailOwnerDeliveryType: Schema.optionalKey(
                Schema.Literals(['LINK', 'ATTACHMENT']).annotate({
                  description: 'The type of delivery for the owner to receive, if enabled.',
                }),
              ),
              message: Schema.optionalKey(
                Schema.String.annotate({ description: 'The message to be sent with each email.' }),
              ),
              recipients: Schema.optionalKey(
                Schema.Array(RecipientSchema).annotate({
                  description: 'The list of recipients to which to email the report.',
                }),
              ),
            }).annotate({ description: "The report's email delivery settings." }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The eTag of this response for caching purposes.',
            }),
          ),
          fileName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The filename used when generating report files for this report.',
            }),
          ),
          floodlightCriteria: Schema.optionalKey(
            Schema.Struct({
              customRichMediaEvents: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: 'The list of custom rich media events to include.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description:
                    'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              reportProperties: Schema.optionalKey(
                Schema.Struct({
                  includeAttributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions that have no cookie, but do have an exposure path.',
                    }),
                  ),
                  includeUnattributedCookieConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                    }),
                  ),
                  includeUnattributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                    }),
                  ),
                }).annotate({ description: 'The properties of the report.' }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "FLOODLIGHT".' }),
          ),
          format: Schema.optionalKey(
            Schema.Literals(['CSV', 'EXCEL']).annotate({
              description:
                'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique ID identifying this report resource.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The kind of resource this is, in this case dfareporting#report.',
            }),
          ),
          lastModifiedTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp (in milliseconds since epoch) of when this report was last modified.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the report.' }),
          ),
          ownerProfileId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user profile id of the owner of this report.',
            }),
          ),
          pathAttributionCriteria: Schema.optionalKey(
            Schema.Struct({
              activityFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: "The list of 'dfa:activity' values to filter on.",
                }),
              ),
              customChannelGrouping: Schema.optionalKey(
                ChannelGroupingSchema.annotate({ description: 'Channel Grouping.' }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              pathFilters: Schema.optionalKey(
                Schema.Array(PathFilterSchema).annotate({ description: 'Path Filters.' }),
              ),
            }).annotate({
              description: 'The report criteria for a report of type "PATH_ATTRIBUTION".',
            }),
          ),
          pathCriteria: Schema.optionalKey(
            Schema.Struct({
              activityFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: "The list of 'dfa:activity' values to filter on.",
                }),
              ),
              customChannelGrouping: Schema.optionalKey(
                ChannelGroupingSchema.annotate({ description: 'Channel Grouping.' }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              pathFilters: Schema.optionalKey(
                Schema.Array(PathFilterSchema).annotate({ description: 'Path Filters.' }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "PATH".' }),
          ),
          pathToConversionCriteria: Schema.optionalKey(
            Schema.Struct({
              activityFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: "The list of 'dfa:activity' values to filter on.",
                }),
              ),
              conversionDimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of conversion dimensions the report should include.',
                }),
              ),
              customFloodlightVariables: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of custom floodlight variables the report should include.',
                }),
              ),
              customRichMediaEvents: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: 'The list of custom rich media events to include.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              perInteractionDimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of per interaction dimensions the report should include.',
                }),
              ),
              reportProperties: Schema.optionalKey(
                Schema.Struct({
                  clicksLookbackWindow: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                    }),
                  ),
                  impressionsLookbackWindow: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                    }),
                  ),
                  includeAttributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Deprecated: has no effect.' }),
                  ),
                  includeUnattributedCookieConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                    }),
                  ),
                  includeUnattributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                    }),
                  ),
                  maximumClickInteractions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                    }),
                  ),
                  maximumImpressionInteractions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                    }),
                  ),
                  maximumInteractionGap: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
                    }),
                  ),
                  pivotOnInteractionPath: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Enable pivoting on interaction path.',
                    }),
                  ),
                }).annotate({ description: 'The properties of the report.' }),
              ),
            }).annotate({
              description: 'The report criteria for a report of type "PATH_TO_CONVERSION".',
            }),
          ),
          reachCriteria: Schema.optionalKey(
            Schema.Struct({
              activities: Schema.optionalKey(
                ActivitiesSchema.annotate({ description: 'Activity group.' }),
              ),
              customRichMediaEvents: Schema.optionalKey(
                CustomRichMediaEventsSchema.annotate({
                  description: 'Custom Rich Media Events group.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description:
                    'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              enableAllDimensionCombinations: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              reachByFrequencyMetricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The list of names of Reach By Frequency metrics the report should include.',
                }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "REACH".' }),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the schedule is active or not. Must be set to either true or false.',
                }),
              ),
              every: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
                }),
              ),
              expirationDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
              repeats: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
                }),
              ),
              repeatsOnWeekDays: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'SUNDAY',
                    'MONDAY',
                    'TUESDAY',
                    'WEDNESDAY',
                    'THURSDAY',
                    'FRIDAY',
                    'SATURDAY',
                  ]),
                ).annotate({
                  description: 'List of week days "WEEKLY" on which scheduled reports should run.',
                }),
              ),
              runsOnDayOfMonth: Schema.optionalKey(
                Schema.Literals(['DAY_OF_MONTH', 'WEEK_OF_MONTH']).annotate({
                  description:
                    'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
                }),
              ),
              startDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
            }).annotate({
              description:
                "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
            }),
          ),
          subAccountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subaccount ID to which this report belongs if applicable.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'STANDARD',
              'REACH',
              'PATH_TO_CONVERSION',
              'CROSS_DIMENSION_REACH',
              'FLOODLIGHT',
              'PATH',
              'PATH_ATTRIBUTION',
            ]).annotate({ description: 'The type of the report.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdReportsCompatiblefieldsQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The account ID to which this report belongs.' }),
          ),
          criteria: Schema.optionalKey(
            Schema.Struct({
              activities: Schema.optionalKey(
                ActivitiesSchema.annotate({ description: 'Activity group.' }),
              ),
              customRichMediaEvents: Schema.optionalKey(
                CustomRichMediaEventsSchema.annotate({
                  description: 'Custom Rich Media Events group.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range for which this report should be run.',
                }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description:
                    'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of standard dimensions the report should include.',
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "STANDARD".' }),
          ),
          crossDimensionReachCriteria: Schema.optionalKey(
            Schema.Struct({
              breakdown: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimension: Schema.optionalKey(
                Schema.Literals([
                  'ADVERTISER',
                  'CAMPAIGN',
                  'SITE_BY_ADVERTISER',
                  'SITE_BY_CAMPAIGN',
                ]).annotate({ description: 'The dimension option.' }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: 'The list of filters on which dimensions are filtered.',
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              overlapMetricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of overlap metrics the report should include.',
                }),
              ),
              pivoted: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the report is pivoted or not. Defaults to true.',
                }),
              ),
            }).annotate({
              description: 'The report criteria for a report of type "CROSS_DIMENSION_REACH".',
            }),
          ),
          delivery: Schema.optionalKey(
            Schema.Struct({
              emailOwner: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the report should be emailed to the report owner.',
                }),
              ),
              emailOwnerDeliveryType: Schema.optionalKey(
                Schema.Literals(['LINK', 'ATTACHMENT']).annotate({
                  description: 'The type of delivery for the owner to receive, if enabled.',
                }),
              ),
              message: Schema.optionalKey(
                Schema.String.annotate({ description: 'The message to be sent with each email.' }),
              ),
              recipients: Schema.optionalKey(
                Schema.Array(RecipientSchema).annotate({
                  description: 'The list of recipients to which to email the report.',
                }),
              ),
            }).annotate({ description: "The report's email delivery settings." }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The eTag of this response for caching purposes.',
            }),
          ),
          fileName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The filename used when generating report files for this report.',
            }),
          ),
          floodlightCriteria: Schema.optionalKey(
            Schema.Struct({
              customRichMediaEvents: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: 'The list of custom rich media events to include.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description:
                    'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              reportProperties: Schema.optionalKey(
                Schema.Struct({
                  includeAttributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions that have no cookie, but do have an exposure path.',
                    }),
                  ),
                  includeUnattributedCookieConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                    }),
                  ),
                  includeUnattributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                    }),
                  ),
                }).annotate({ description: 'The properties of the report.' }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "FLOODLIGHT".' }),
          ),
          format: Schema.optionalKey(
            Schema.Literals(['CSV', 'EXCEL']).annotate({
              description:
                'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique ID identifying this report resource.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The kind of resource this is, in this case dfareporting#report.',
            }),
          ),
          lastModifiedTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp (in milliseconds since epoch) of when this report was last modified.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the report.' }),
          ),
          ownerProfileId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user profile id of the owner of this report.',
            }),
          ),
          pathAttributionCriteria: Schema.optionalKey(
            Schema.Struct({
              activityFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: "The list of 'dfa:activity' values to filter on.",
                }),
              ),
              customChannelGrouping: Schema.optionalKey(
                ChannelGroupingSchema.annotate({ description: 'Channel Grouping.' }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              pathFilters: Schema.optionalKey(
                Schema.Array(PathFilterSchema).annotate({ description: 'Path Filters.' }),
              ),
            }).annotate({
              description: 'The report criteria for a report of type "PATH_ATTRIBUTION".',
            }),
          ),
          pathCriteria: Schema.optionalKey(
            Schema.Struct({
              activityFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: "The list of 'dfa:activity' values to filter on.",
                }),
              ),
              customChannelGrouping: Schema.optionalKey(
                ChannelGroupingSchema.annotate({ description: 'Channel Grouping.' }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              pathFilters: Schema.optionalKey(
                Schema.Array(PathFilterSchema).annotate({ description: 'Path Filters.' }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "PATH".' }),
          ),
          pathToConversionCriteria: Schema.optionalKey(
            Schema.Struct({
              activityFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: "The list of 'dfa:activity' values to filter on.",
                }),
              ),
              conversionDimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of conversion dimensions the report should include.',
                }),
              ),
              customFloodlightVariables: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of custom floodlight variables the report should include.',
                }),
              ),
              customRichMediaEvents: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: 'The list of custom rich media events to include.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              perInteractionDimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of per interaction dimensions the report should include.',
                }),
              ),
              reportProperties: Schema.optionalKey(
                Schema.Struct({
                  clicksLookbackWindow: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                    }),
                  ),
                  impressionsLookbackWindow: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                    }),
                  ),
                  includeAttributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Deprecated: has no effect.' }),
                  ),
                  includeUnattributedCookieConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                    }),
                  ),
                  includeUnattributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                    }),
                  ),
                  maximumClickInteractions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                    }),
                  ),
                  maximumImpressionInteractions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                    }),
                  ),
                  maximumInteractionGap: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
                    }),
                  ),
                  pivotOnInteractionPath: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Enable pivoting on interaction path.',
                    }),
                  ),
                }).annotate({ description: 'The properties of the report.' }),
              ),
            }).annotate({
              description: 'The report criteria for a report of type "PATH_TO_CONVERSION".',
            }),
          ),
          reachCriteria: Schema.optionalKey(
            Schema.Struct({
              activities: Schema.optionalKey(
                ActivitiesSchema.annotate({ description: 'Activity group.' }),
              ),
              customRichMediaEvents: Schema.optionalKey(
                CustomRichMediaEventsSchema.annotate({
                  description: 'Custom Rich Media Events group.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description:
                    'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              enableAllDimensionCombinations: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              reachByFrequencyMetricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The list of names of Reach By Frequency metrics the report should include.',
                }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "REACH".' }),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the schedule is active or not. Must be set to either true or false.',
                }),
              ),
              every: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
                }),
              ),
              expirationDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
              repeats: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
                }),
              ),
              repeatsOnWeekDays: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'SUNDAY',
                    'MONDAY',
                    'TUESDAY',
                    'WEDNESDAY',
                    'THURSDAY',
                    'FRIDAY',
                    'SATURDAY',
                  ]),
                ).annotate({
                  description: 'List of week days "WEEKLY" on which scheduled reports should run.',
                }),
              ),
              runsOnDayOfMonth: Schema.optionalKey(
                Schema.Literals(['DAY_OF_MONTH', 'WEEK_OF_MONTH']).annotate({
                  description:
                    'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
                }),
              ),
              startDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
            }).annotate({
              description:
                "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
            }),
          ),
          subAccountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subaccount ID to which this report belongs if applicable.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'STANDARD',
              'REACH',
              'PATH_TO_CONVERSION',
              'CROSS_DIMENSION_REACH',
              'FLOODLIGHT',
              'PATH',
              'PATH_ATTRIBUTION',
            ]).annotate({ description: 'The type of the report.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompatibleFieldsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdReportsReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          reportId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdReportsReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          reportId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The account ID to which this report belongs.' }),
          ),
          criteria: Schema.optionalKey(
            Schema.Struct({
              activities: Schema.optionalKey(
                ActivitiesSchema.annotate({ description: 'Activity group.' }),
              ),
              customRichMediaEvents: Schema.optionalKey(
                CustomRichMediaEventsSchema.annotate({
                  description: 'Custom Rich Media Events group.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range for which this report should be run.',
                }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description:
                    'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of standard dimensions the report should include.',
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "STANDARD".' }),
          ),
          crossDimensionReachCriteria: Schema.optionalKey(
            Schema.Struct({
              breakdown: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimension: Schema.optionalKey(
                Schema.Literals([
                  'ADVERTISER',
                  'CAMPAIGN',
                  'SITE_BY_ADVERTISER',
                  'SITE_BY_CAMPAIGN',
                ]).annotate({ description: 'The dimension option.' }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: 'The list of filters on which dimensions are filtered.',
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              overlapMetricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of overlap metrics the report should include.',
                }),
              ),
              pivoted: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the report is pivoted or not. Defaults to true.',
                }),
              ),
            }).annotate({
              description: 'The report criteria for a report of type "CROSS_DIMENSION_REACH".',
            }),
          ),
          delivery: Schema.optionalKey(
            Schema.Struct({
              emailOwner: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the report should be emailed to the report owner.',
                }),
              ),
              emailOwnerDeliveryType: Schema.optionalKey(
                Schema.Literals(['LINK', 'ATTACHMENT']).annotate({
                  description: 'The type of delivery for the owner to receive, if enabled.',
                }),
              ),
              message: Schema.optionalKey(
                Schema.String.annotate({ description: 'The message to be sent with each email.' }),
              ),
              recipients: Schema.optionalKey(
                Schema.Array(RecipientSchema).annotate({
                  description: 'The list of recipients to which to email the report.',
                }),
              ),
            }).annotate({ description: "The report's email delivery settings." }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The eTag of this response for caching purposes.',
            }),
          ),
          fileName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The filename used when generating report files for this report.',
            }),
          ),
          floodlightCriteria: Schema.optionalKey(
            Schema.Struct({
              customRichMediaEvents: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: 'The list of custom rich media events to include.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description:
                    'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              reportProperties: Schema.optionalKey(
                Schema.Struct({
                  includeAttributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions that have no cookie, but do have an exposure path.',
                    }),
                  ),
                  includeUnattributedCookieConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                    }),
                  ),
                  includeUnattributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                    }),
                  ),
                }).annotate({ description: 'The properties of the report.' }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "FLOODLIGHT".' }),
          ),
          format: Schema.optionalKey(
            Schema.Literals(['CSV', 'EXCEL']).annotate({
              description:
                'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique ID identifying this report resource.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The kind of resource this is, in this case dfareporting#report.',
            }),
          ),
          lastModifiedTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp (in milliseconds since epoch) of when this report was last modified.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the report.' }),
          ),
          ownerProfileId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user profile id of the owner of this report.',
            }),
          ),
          pathAttributionCriteria: Schema.optionalKey(
            Schema.Struct({
              activityFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: "The list of 'dfa:activity' values to filter on.",
                }),
              ),
              customChannelGrouping: Schema.optionalKey(
                ChannelGroupingSchema.annotate({ description: 'Channel Grouping.' }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              pathFilters: Schema.optionalKey(
                Schema.Array(PathFilterSchema).annotate({ description: 'Path Filters.' }),
              ),
            }).annotate({
              description: 'The report criteria for a report of type "PATH_ATTRIBUTION".',
            }),
          ),
          pathCriteria: Schema.optionalKey(
            Schema.Struct({
              activityFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: "The list of 'dfa:activity' values to filter on.",
                }),
              ),
              customChannelGrouping: Schema.optionalKey(
                ChannelGroupingSchema.annotate({ description: 'Channel Grouping.' }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              pathFilters: Schema.optionalKey(
                Schema.Array(PathFilterSchema).annotate({ description: 'Path Filters.' }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "PATH".' }),
          ),
          pathToConversionCriteria: Schema.optionalKey(
            Schema.Struct({
              activityFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: "The list of 'dfa:activity' values to filter on.",
                }),
              ),
              conversionDimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of conversion dimensions the report should include.',
                }),
              ),
              customFloodlightVariables: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of custom floodlight variables the report should include.',
                }),
              ),
              customRichMediaEvents: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: 'The list of custom rich media events to include.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              perInteractionDimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of per interaction dimensions the report should include.',
                }),
              ),
              reportProperties: Schema.optionalKey(
                Schema.Struct({
                  clicksLookbackWindow: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                    }),
                  ),
                  impressionsLookbackWindow: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                    }),
                  ),
                  includeAttributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Deprecated: has no effect.' }),
                  ),
                  includeUnattributedCookieConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                    }),
                  ),
                  includeUnattributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                    }),
                  ),
                  maximumClickInteractions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                    }),
                  ),
                  maximumImpressionInteractions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                    }),
                  ),
                  maximumInteractionGap: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
                    }),
                  ),
                  pivotOnInteractionPath: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Enable pivoting on interaction path.',
                    }),
                  ),
                }).annotate({ description: 'The properties of the report.' }),
              ),
            }).annotate({
              description: 'The report criteria for a report of type "PATH_TO_CONVERSION".',
            }),
          ),
          reachCriteria: Schema.optionalKey(
            Schema.Struct({
              activities: Schema.optionalKey(
                ActivitiesSchema.annotate({ description: 'Activity group.' }),
              ),
              customRichMediaEvents: Schema.optionalKey(
                CustomRichMediaEventsSchema.annotate({
                  description: 'Custom Rich Media Events group.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description:
                    'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              enableAllDimensionCombinations: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              reachByFrequencyMetricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The list of names of Reach By Frequency metrics the report should include.',
                }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "REACH".' }),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the schedule is active or not. Must be set to either true or false.',
                }),
              ),
              every: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
                }),
              ),
              expirationDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
              repeats: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
                }),
              ),
              repeatsOnWeekDays: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'SUNDAY',
                    'MONDAY',
                    'TUESDAY',
                    'WEDNESDAY',
                    'THURSDAY',
                    'FRIDAY',
                    'SATURDAY',
                  ]),
                ).annotate({
                  description: 'List of week days "WEEKLY" on which scheduled reports should run.',
                }),
              ),
              runsOnDayOfMonth: Schema.optionalKey(
                Schema.Literals(['DAY_OF_MONTH', 'WEEK_OF_MONTH']).annotate({
                  description:
                    'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
                }),
              ),
              startDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
            }).annotate({
              description:
                "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
            }),
          ),
          subAccountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subaccount ID to which this report belongs if applicable.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'STANDARD',
              'REACH',
              'PATH_TO_CONVERSION',
              'CROSS_DIMENSION_REACH',
              'FLOODLIGHT',
              'PATH',
              'PATH_ATTRIBUTION',
            ]).annotate({ description: 'The type of the report.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdReportsReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          reportId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdReportsReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          reportId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The account ID to which this report belongs.' }),
          ),
          criteria: Schema.optionalKey(
            Schema.Struct({
              activities: Schema.optionalKey(
                ActivitiesSchema.annotate({ description: 'Activity group.' }),
              ),
              customRichMediaEvents: Schema.optionalKey(
                CustomRichMediaEventsSchema.annotate({
                  description: 'Custom Rich Media Events group.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range for which this report should be run.',
                }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description:
                    'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of standard dimensions the report should include.',
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "STANDARD".' }),
          ),
          crossDimensionReachCriteria: Schema.optionalKey(
            Schema.Struct({
              breakdown: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimension: Schema.optionalKey(
                Schema.Literals([
                  'ADVERTISER',
                  'CAMPAIGN',
                  'SITE_BY_ADVERTISER',
                  'SITE_BY_CAMPAIGN',
                ]).annotate({ description: 'The dimension option.' }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: 'The list of filters on which dimensions are filtered.',
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              overlapMetricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of overlap metrics the report should include.',
                }),
              ),
              pivoted: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the report is pivoted or not. Defaults to true.',
                }),
              ),
            }).annotate({
              description: 'The report criteria for a report of type "CROSS_DIMENSION_REACH".',
            }),
          ),
          delivery: Schema.optionalKey(
            Schema.Struct({
              emailOwner: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the report should be emailed to the report owner.',
                }),
              ),
              emailOwnerDeliveryType: Schema.optionalKey(
                Schema.Literals(['LINK', 'ATTACHMENT']).annotate({
                  description: 'The type of delivery for the owner to receive, if enabled.',
                }),
              ),
              message: Schema.optionalKey(
                Schema.String.annotate({ description: 'The message to be sent with each email.' }),
              ),
              recipients: Schema.optionalKey(
                Schema.Array(RecipientSchema).annotate({
                  description: 'The list of recipients to which to email the report.',
                }),
              ),
            }).annotate({ description: "The report's email delivery settings." }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The eTag of this response for caching purposes.',
            }),
          ),
          fileName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The filename used when generating report files for this report.',
            }),
          ),
          floodlightCriteria: Schema.optionalKey(
            Schema.Struct({
              customRichMediaEvents: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: 'The list of custom rich media events to include.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description:
                    'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              reportProperties: Schema.optionalKey(
                Schema.Struct({
                  includeAttributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions that have no cookie, but do have an exposure path.',
                    }),
                  ),
                  includeUnattributedCookieConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                    }),
                  ),
                  includeUnattributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                    }),
                  ),
                }).annotate({ description: 'The properties of the report.' }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "FLOODLIGHT".' }),
          ),
          format: Schema.optionalKey(
            Schema.Literals(['CSV', 'EXCEL']).annotate({
              description:
                'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique ID identifying this report resource.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The kind of resource this is, in this case dfareporting#report.',
            }),
          ),
          lastModifiedTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp (in milliseconds since epoch) of when this report was last modified.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the report.' }),
          ),
          ownerProfileId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user profile id of the owner of this report.',
            }),
          ),
          pathAttributionCriteria: Schema.optionalKey(
            Schema.Struct({
              activityFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: "The list of 'dfa:activity' values to filter on.",
                }),
              ),
              customChannelGrouping: Schema.optionalKey(
                ChannelGroupingSchema.annotate({ description: 'Channel Grouping.' }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              pathFilters: Schema.optionalKey(
                Schema.Array(PathFilterSchema).annotate({ description: 'Path Filters.' }),
              ),
            }).annotate({
              description: 'The report criteria for a report of type "PATH_ATTRIBUTION".',
            }),
          ),
          pathCriteria: Schema.optionalKey(
            Schema.Struct({
              activityFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: "The list of 'dfa:activity' values to filter on.",
                }),
              ),
              customChannelGrouping: Schema.optionalKey(
                ChannelGroupingSchema.annotate({ description: 'Channel Grouping.' }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              pathFilters: Schema.optionalKey(
                Schema.Array(PathFilterSchema).annotate({ description: 'Path Filters.' }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "PATH".' }),
          ),
          pathToConversionCriteria: Schema.optionalKey(
            Schema.Struct({
              activityFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: "The list of 'dfa:activity' values to filter on.",
                }),
              ),
              conversionDimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of conversion dimensions the report should include.',
                }),
              ),
              customFloodlightVariables: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of custom floodlight variables the report should include.',
                }),
              ),
              customRichMediaEvents: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description: 'The list of custom rich media events to include.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              floodlightConfigId: Schema.optionalKey(
                DimensionValueSchema.annotate({
                  description:
                    "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              perInteractionDimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of per interaction dimensions the report should include.',
                }),
              ),
              reportProperties: Schema.optionalKey(
                Schema.Struct({
                  clicksLookbackWindow: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                    }),
                  ),
                  impressionsLookbackWindow: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                    }),
                  ),
                  includeAttributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Deprecated: has no effect.' }),
                  ),
                  includeUnattributedCookieConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                    }),
                  ),
                  includeUnattributedIPConversions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                    }),
                  ),
                  maximumClickInteractions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                    }),
                  ),
                  maximumImpressionInteractions: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                    }),
                  ),
                  maximumInteractionGap: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
                    }),
                  ),
                  pivotOnInteractionPath: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Enable pivoting on interaction path.',
                    }),
                  ),
                }).annotate({ description: 'The properties of the report.' }),
              ),
            }).annotate({
              description: 'The report criteria for a report of type "PATH_TO_CONVERSION".',
            }),
          ),
          reachCriteria: Schema.optionalKey(
            Schema.Struct({
              activities: Schema.optionalKey(
                ActivitiesSchema.annotate({ description: 'Activity group.' }),
              ),
              customRichMediaEvents: Schema.optionalKey(
                CustomRichMediaEventsSchema.annotate({
                  description: 'Custom Rich Media Events group.',
                }),
              ),
              dateRange: Schema.optionalKey(
                DateRangeSchema.annotate({
                  description: 'The date range this report should be run for.',
                }),
              ),
              dimensionFilters: Schema.optionalKey(
                Schema.Array(DimensionValueSchema).annotate({
                  description:
                    'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
                }),
              ),
              dimensions: Schema.optionalKey(
                Schema.Array(SortedDimensionSchema).annotate({
                  description: 'The list of dimensions the report should include.',
                }),
              ),
              enableAllDimensionCombinations: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
                }),
              ),
              metricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of names of metrics the report should include.',
                }),
              ),
              reachByFrequencyMetricNames: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The list of names of Reach By Frequency metrics the report should include.',
                }),
              ),
            }).annotate({ description: 'The report criteria for a report of type "REACH".' }),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the schedule is active or not. Must be set to either true or false.',
                }),
              ),
              every: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
                }),
              ),
              expirationDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
              repeats: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
                }),
              ),
              repeatsOnWeekDays: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'SUNDAY',
                    'MONDAY',
                    'TUESDAY',
                    'WEDNESDAY',
                    'THURSDAY',
                    'FRIDAY',
                    'SATURDAY',
                  ]),
                ).annotate({
                  description: 'List of week days "WEEKLY" on which scheduled reports should run.',
                }),
              ),
              runsOnDayOfMonth: Schema.optionalKey(
                Schema.Literals(['DAY_OF_MONTH', 'WEEK_OF_MONTH']).annotate({
                  description:
                    'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
                }),
              ),
              startDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ),
            }).annotate({
              description:
                "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
            }),
          ),
          subAccountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subaccount ID to which this report belongs if applicable.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'STANDARD',
              'REACH',
              'PATH_TO_CONVERSION',
              'CROSS_DIMENSION_REACH',
              'FLOODLIGHT',
              'PATH',
              'PATH_ATTRIBUTION',
            ]).annotate({ description: 'The type of the report.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdReportsReportIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          reportId: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'LAST_MODIFIED_TIME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdReportsReportIdFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          reportId: Schema.String,
          fileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdReportsReportIdRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          reportId: Schema.String,
          synchronous: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          acceptsInStreamVideoPlacements: Schema.optionalKey(Schema.Boolean),
          acceptsInterstitialPlacements: Schema.optionalKey(Schema.Boolean),
          acceptsPublisherPaidPlacements: Schema.optionalKey(Schema.Boolean),
          adWordsSite: Schema.optionalKey(Schema.Boolean),
          approved: Schema.optionalKey(Schema.Boolean),
          campaignIds: Schema.optionalKey(Schema.Array(Schema.String)),
          directorySiteIds: Schema.optionalKey(Schema.Array(Schema.String)),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          subaccountId: Schema.optionalKey(Schema.String),
          unmappedSite: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SitesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this site. This is a read-only field that can be left blank.',
            }),
          ),
          approved: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this site is approved.' }),
          ),
          directorySiteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Directory site associated with this site. This is a required field that is read-only after insertion.',
            }),
          ),
          directorySiteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this site. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this site. This is a read-only, auto-generated field.',
            }),
          ),
          keyName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Key name of this site. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
            }),
          ),
          siteContacts: Schema.optionalKey(
            Schema.Array(SiteContactSchema).annotate({ description: 'Site contacts.' }),
          ),
          siteSettings: Schema.optionalKey(
            SiteSettingsSchema.annotate({ description: 'Site-wide settings.' }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this site. This is a read-only field that can be left blank.',
            }),
          ),
          videoSettings: Schema.optionalKey(
            SiteVideoSettingsSchema.annotate({
              description:
                'Default video settings for new placements created under this site. This value will be used to populate the placements.videoSettings field, when no value is specified for the new placement.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this site. This is a read-only field that can be left blank.',
            }),
          ),
          approved: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this site is approved.' }),
          ),
          directorySiteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Directory site associated with this site. This is a required field that is read-only after insertion.',
            }),
          ),
          directorySiteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this site. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this site. This is a read-only, auto-generated field.',
            }),
          ),
          keyName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Key name of this site. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
            }),
          ),
          siteContacts: Schema.optionalKey(
            Schema.Array(SiteContactSchema).annotate({ description: 'Site contacts.' }),
          ),
          siteSettings: Schema.optionalKey(
            SiteSettingsSchema.annotate({ description: 'Site-wide settings.' }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this site. This is a read-only field that can be left blank.',
            }),
          ),
          videoSettings: Schema.optionalKey(
            SiteVideoSettingsSchema.annotate({
              description:
                'Default video settings for new placements created under this site. This value will be used to populate the placements.videoSettings field, when no value is specified for the new placement.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdSites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this site. This is a read-only field that can be left blank.',
            }),
          ),
          approved: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this site is approved.' }),
          ),
          directorySiteId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Directory site associated with this site. This is a required field that is read-only after insertion.',
            }),
          ),
          directorySiteIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the directory site. This is a read-only, auto-generated field.',
            }),
          ),
          idDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of this site. This is a read-only, auto-generated field.',
            }),
          ),
          keyName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Key name of this site. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
            }),
          ),
          siteContacts: Schema.optionalKey(
            Schema.Array(SiteContactSchema).annotate({ description: 'Site contacts.' }),
          ),
          siteSettings: Schema.optionalKey(
            SiteSettingsSchema.annotate({ description: 'Site-wide settings.' }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this site. This is a read-only field that can be left blank.',
            }),
          ),
          videoSettings: Schema.optionalKey(
            SiteVideoSettingsSchema.annotate({
              description:
                'Default video settings for new placements created under this site. This value will be used to populate the placements.videoSettings field, when no value is specified for the new placement.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdSitesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdSizes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          height: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
          iabStandard: Schema.optionalKey(Schema.Boolean),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          width: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SizesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdSizes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Height of this size. Acceptable values are 0 to 32767, inclusive.',
            }),
          ),
          iab: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'IAB standard size. This is a read-only, auto-generated field.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this size. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#size".',
            }),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Width of this size. Acceptable values are 0 to 32767, inclusive.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SizeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdSizesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SizeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdSubaccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubaccountsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdSubaccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
            }),
          ),
          availablePermissionIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'IDs of the available user role permissions for this subaccount.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this subaccount. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubaccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdSubaccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
            }),
          ),
          availablePermissionIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'IDs of the available user role permissions for this subaccount.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this subaccount. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubaccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdSubaccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
            }),
          ),
          availablePermissionIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'IDs of the available user role permissions for this subaccount.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubaccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdSubaccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubaccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdTargetableRemarketingLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserId: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TargetableRemarketingListsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdTargetableRemarketingListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TargetableRemarketingListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdTargetingTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          advertiserId: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TargetingTemplatesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdTargetingTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          dayPartTargeting: Schema.optionalKey(
            DayPartTargetingSchema.annotate({ description: 'Time and day targeting criteria.' }),
          ),
          geoTargeting: Schema.optionalKey(
            GeoTargetingSchema.annotate({ description: 'Geographical targeting criteria.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this targeting template. This is a read-only, auto-generated field.',
            }),
          ),
          keyValueTargetingExpression: Schema.optionalKey(
            KeyValueTargetingExpressionSchema.annotate({
              description: 'Key-value targeting criteria.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
            }),
          ),
          languageTargeting: Schema.optionalKey(
            LanguageTargetingSchema.annotate({ description: 'Language targeting criteria.' }),
          ),
          listTargetingExpression: Schema.optionalKey(
            ListTargetingExpressionSchema.annotate({
              description: 'Remarketing list targeting criteria.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
            }),
          ),
          technologyTargeting: Schema.optionalKey(
            TechnologyTargetingSchema.annotate({
              description: 'Technology platform targeting criteria.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TargetingTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdTargetingTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          dayPartTargeting: Schema.optionalKey(
            DayPartTargetingSchema.annotate({ description: 'Time and day targeting criteria.' }),
          ),
          geoTargeting: Schema.optionalKey(
            GeoTargetingSchema.annotate({ description: 'Geographical targeting criteria.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of this targeting template. This is a read-only, auto-generated field.',
            }),
          ),
          keyValueTargetingExpression: Schema.optionalKey(
            KeyValueTargetingExpressionSchema.annotate({
              description: 'Key-value targeting criteria.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
            }),
          ),
          languageTargeting: Schema.optionalKey(
            LanguageTargetingSchema.annotate({ description: 'Language targeting criteria.' }),
          ),
          listTargetingExpression: Schema.optionalKey(
            ListTargetingExpressionSchema.annotate({
              description: 'Remarketing list targeting criteria.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
            }),
          ),
          technologyTargeting: Schema.optionalKey(
            TechnologyTargetingSchema.annotate({
              description: 'Technology platform targeting criteria.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TargetingTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdTargetingTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
            }),
          ),
          advertiserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
            }),
          ),
          advertiserIdDimensionValue: Schema.optionalKey(
            DimensionValueSchema.annotate({
              description:
                'Dimension value for the ID of the advertiser. This is a read-only, auto-generated field.',
            }),
          ),
          dayPartTargeting: Schema.optionalKey(
            DayPartTargetingSchema.annotate({ description: 'Time and day targeting criteria.' }),
          ),
          geoTargeting: Schema.optionalKey(
            GeoTargetingSchema.annotate({ description: 'Geographical targeting criteria.' }),
          ),
          keyValueTargetingExpression: Schema.optionalKey(
            KeyValueTargetingExpressionSchema.annotate({
              description: 'Key-value targeting criteria.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
            }),
          ),
          languageTargeting: Schema.optionalKey(
            LanguageTargetingSchema.annotate({ description: 'Language targeting criteria.' }),
          ),
          listTargetingExpression: Schema.optionalKey(
            ListTargetingExpressionSchema.annotate({
              description: 'Remarketing list targeting criteria.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
            }),
          ),
          technologyTargeting: Schema.optionalKey(
            TechnologyTargetingSchema.annotate({
              description: 'Technology platform targeting criteria.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TargetingTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdTargetingTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TargetingTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdUserRolePermissionGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRolePermissionGroupsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdUserRolePermissionGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRolePermissionGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdUserRolePermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRolePermissionsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdUserRolePermissionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRolePermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdUserRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountUserRoleOnly: Schema.optionalKey(Schema.Boolean),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          searchString: Schema.optionalKey(Schema.String),
          sortField: Schema.optionalKey(Schema.Literals(['ID', 'NAME'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['ASCENDING', 'DESCENDING'])),
          subaccountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRolesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserprofilesProfileIdUserRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this user role. This is a read-only field that can be left blank.',
            }),
          ),
          defaultUserRole: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this user role. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
            }),
          ),
          parentUserRoleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the user role that this user role is based on or copied from. This is a required field.',
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(UserRolePermissionSchema).annotate({
              description: 'List of permissions associated with this user role.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this user role. This is a read-only field that can be left blank.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserprofilesProfileIdUserRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this user role. This is a read-only field that can be left blank.',
            }),
          ),
          defaultUserRole: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of this user role. This is a read-only, auto-generated field.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
            }),
          ),
          parentUserRoleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the user role that this user role is based on or copied from. This is a required field.',
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(UserRolePermissionSchema).annotate({
              description: 'List of permissions associated with this user role.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this user role. This is a read-only field that can be left blank.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserprofilesProfileIdUserRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Account ID of this user role. This is a read-only field that can be left blank.',
            }),
          ),
          defaultUserRole: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
            }),
          ),
          parentUserRoleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the user role that this user role is based on or copied from. This is a required field.',
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(UserRolePermissionSchema).annotate({
              description: 'List of permissions associated with this user role.',
            }),
          ),
          subaccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subaccount ID of this user role. This is a read-only field that can be left blank.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdUserRolesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserprofilesProfileIdUserRolesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdVideoFormats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoFormatsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserprofilesProfileIdVideoFormatsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          profileId: Schema.String,
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoFormatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
