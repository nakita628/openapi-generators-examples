import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getReportsReportIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/reports/{reportId}/files/{fileId}',
      tags: ['files'],
      description:
        'Retrieves a report file by its report ID and file ID. This method supports media download.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        reportId: z.string(),
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(FileSchema),
  getUserprofiles: oc
    .route({
      method: 'GET',
      path: '/userprofiles',
      tags: ['userProfiles'],
      description: 'Retrieves list of user profiles for a user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UserProfileListSchema),
  getUserprofilesProfileId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}',
      tags: ['userProfiles'],
      description: 'Gets one user profile by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UserProfileSchema),
  getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/accountActiveAdSummaries/{summaryAccountId}',
      tags: ['accountActiveAdSummaries'],
      description: "Gets the account's active ad summary by account ID.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        summaryAccountId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AccountActiveAdSummarySchema),
  getUserprofilesProfileIdAccountPermissionGroups: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/accountPermissionGroups',
      tags: ['accountPermissionGroups'],
      description: 'Retrieves the list of account permission groups.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AccountPermissionGroupsListResponseSchema),
  getUserprofilesProfileIdAccountPermissionGroupsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/accountPermissionGroups/{id}',
      tags: ['accountPermissionGroups'],
      description: 'Gets one account permission group by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AccountPermissionGroupSchema),
  getUserprofilesProfileIdAccountPermissions: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/accountPermissions',
      tags: ['accountPermissions'],
      description: 'Retrieves the list of account permissions.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AccountPermissionsListResponseSchema),
  getUserprofilesProfileIdAccountPermissionsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/accountPermissions/{id}',
      tags: ['accountPermissions'],
      description: 'Gets one account permission by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AccountPermissionSchema),
  getUserprofilesProfileIdAccountUserProfiles: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/accountUserProfiles',
      tags: ['accountUserProfiles'],
      description:
        'Retrieves a list of account user profiles, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        subaccountId: z.string().exactOptional(),
        userRoleId: z.string().exactOptional(),
      }),
    )
    .output(AccountUserProfilesListResponseSchema),
  postUserprofilesProfileIdAccountUserProfiles: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/accountUserProfiles',
      tags: ['accountUserProfiles'],
      description: 'Inserts a new account user profile.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of the user profile. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
          })
          .exactOptional(),
        advertiserFilter: ObjectFilterSchema.exactOptional(),
        campaignFilter: ObjectFilterSchema.exactOptional(),
        comments: z
          .string()
          .meta({ description: 'Comments for this user profile.' })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of the user profile. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
          })
          .exactOptional(),
        siteFilter: ObjectFilterSchema.exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        traffickerType: z
          .enum(['INTERNAL_NON_TRAFFICKER', 'INTERNAL_TRAFFICKER', 'EXTERNAL_TRAFFICKER'])
          .meta({ description: 'Trafficker type of this user profile. This is a read-only field.' })
          .exactOptional(),
        userAccessType: z
          .enum(['NORMAL_USER', 'SUPER_USER', 'INTERNAL_ADMINISTRATOR', 'READ_ONLY_SUPER_USER'])
          .meta({
            description:
              'User type of the user profile. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        userRoleFilter: ObjectFilterSchema.exactOptional(),
        userRoleId: z
          .string()
          .meta({ description: 'User role ID of the user profile. This is a required field.' })
          .exactOptional(),
      }),
    )
    .output(AccountUserProfileSchema),
  putUserprofilesProfileIdAccountUserProfiles: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/accountUserProfiles',
      tags: ['accountUserProfiles'],
      description: 'Updates an existing account user profile.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of the user profile. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
          })
          .exactOptional(),
        advertiserFilter: ObjectFilterSchema.exactOptional(),
        campaignFilter: ObjectFilterSchema.exactOptional(),
        comments: z
          .string()
          .meta({ description: 'Comments for this user profile.' })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of the user profile. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
          })
          .exactOptional(),
        siteFilter: ObjectFilterSchema.exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        traffickerType: z
          .enum(['INTERNAL_NON_TRAFFICKER', 'INTERNAL_TRAFFICKER', 'EXTERNAL_TRAFFICKER'])
          .meta({ description: 'Trafficker type of this user profile. This is a read-only field.' })
          .exactOptional(),
        userAccessType: z
          .enum(['NORMAL_USER', 'SUPER_USER', 'INTERNAL_ADMINISTRATOR', 'READ_ONLY_SUPER_USER'])
          .meta({
            description:
              'User type of the user profile. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        userRoleFilter: ObjectFilterSchema.exactOptional(),
        userRoleId: z
          .string()
          .meta({ description: 'User role ID of the user profile. This is a required field.' })
          .exactOptional(),
      }),
    )
    .output(AccountUserProfileSchema),
  patchUserprofilesProfileIdAccountUserProfiles: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/accountUserProfiles',
      tags: ['accountUserProfiles'],
      description:
        'Updates an existing account user profile. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of the user profile. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Whether this user profile is active. This defaults to false, and must be set true on insert for the user profile to be usable.',
          })
          .exactOptional(),
        advertiserFilter: ObjectFilterSchema.exactOptional(),
        campaignFilter: ObjectFilterSchema.exactOptional(),
        comments: z
          .string()
          .meta({ description: 'Comments for this user profile.' })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description:
              'Email of the user profile. The email addresss must be linked to a Google Account. This field is required on insertion and is read-only after insertion.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#accountUserProfile".',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              'Locale of the user profile. This is a required field. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the user profile. This is a required field. Must be less than 64 characters long, must be globally unique, and cannot contain whitespace or any of the following characters: "&;<>"#%,".',
          })
          .exactOptional(),
        siteFilter: ObjectFilterSchema.exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of the user profile. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        traffickerType: z
          .enum(['INTERNAL_NON_TRAFFICKER', 'INTERNAL_TRAFFICKER', 'EXTERNAL_TRAFFICKER'])
          .meta({ description: 'Trafficker type of this user profile. This is a read-only field.' })
          .exactOptional(),
        userAccessType: z
          .enum(['NORMAL_USER', 'SUPER_USER', 'INTERNAL_ADMINISTRATOR', 'READ_ONLY_SUPER_USER'])
          .meta({
            description:
              'User type of the user profile. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        userRoleFilter: ObjectFilterSchema.exactOptional(),
        userRoleId: z
          .string()
          .meta({ description: 'User role ID of the user profile. This is a required field.' })
          .exactOptional(),
      }),
    )
    .output(AccountUserProfileSchema),
  getUserprofilesProfileIdAccountUserProfilesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/accountUserProfiles/{id}',
      tags: ['accountUserProfiles'],
      description: 'Gets one account user profile by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AccountUserProfileSchema),
  getUserprofilesProfileIdAccounts: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/accounts',
      tags: ['accounts'],
      description:
        'Retrieves the list of accounts, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(AccountsListResponseSchema),
  putUserprofilesProfileIdAccounts: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/accounts',
      tags: ['accounts'],
      description: 'Updates an existing account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountPermissionIds: z
          .array(z.string())
          .meta({ description: 'Account permissions assigned to this account.' })
          .exactOptional(),
        accountProfile: z
          .enum(['ACCOUNT_PROFILE_BASIC', 'ACCOUNT_PROFILE_STANDARD'])
          .meta({
            description:
              'Profile for this account. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Whether this account is active.' })
          .exactOptional(),
        activeAdsLimitTier: z
          .enum([
            'ACTIVE_ADS_TIER_40K',
            'ACTIVE_ADS_TIER_75K',
            'ACTIVE_ADS_TIER_100K',
            'ACTIVE_ADS_TIER_200K',
            'ACTIVE_ADS_TIER_300K',
            'ACTIVE_ADS_TIER_500K',
            'ACTIVE_ADS_TIER_750K',
            'ACTIVE_ADS_TIER_1M',
          ])
          .meta({ description: 'Maximum number of active ads allowed for this account.' })
          .exactOptional(),
        activeViewOptOut: z
          .boolean()
          .meta({
            description:
              'Whether to serve creatives with Active View tags. If disabled, viewability data will not be available for any impressions.',
          })
          .exactOptional(),
        availablePermissionIds: z
          .array(z.string())
          .meta({
            description: 'User role permissions available to the user roles of this account.',
          })
          .exactOptional(),
        countryId: z
          .string()
          .meta({ description: 'ID of the country associated with this account.' })
          .exactOptional(),
        currencyId: z
          .string()
          .meta({
            description:
              'ID of currency associated with this account. This is a required field. Acceptable values are: - "1" for USD - "2" for GBP - "3" for ESP - "4" for SEK - "5" for CAD - "6" for JPY - "7" for DEM - "8" for AUD - "9" for FRF - "10" for ITL - "11" for DKK - "12" for NOK - "13" for FIM - "14" for ZAR - "15" for IEP - "16" for NLG - "17" for EUR - "18" for KRW - "19" for TWD - "20" for SGD - "21" for CNY - "22" for HKD - "23" for NZD - "24" for MYR - "25" for BRL - "26" for PTE - "28" for CLP - "29" for TRY - "30" for ARS - "31" for PEN - "32" for ILS - "33" for CHF - "34" for VEF - "35" for COP - "36" for GTQ - "37" for PLN - "39" for INR - "40" for THB - "41" for IDR - "42" for CZK - "43" for RON - "44" for HUF - "45" for RUB - "46" for AED - "47" for BGN - "48" for HRK - "49" for MXN - "50" for NGN - "51" for EGP ',
          })
          .exactOptional(),
        defaultCreativeSizeId: z
          .string()
          .meta({ description: 'Default placement dimensions for this account.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of this account.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this account. This is a read-only, auto-generated field.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#account".',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              'Locale of this account. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
          })
          .exactOptional(),
        maximumImageSize: z
          .string()
          .meta({
            description:
              'Maximum image size allowed for this account, in kilobytes. Value must be greater than or equal to 1.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this account. This is a required field, and must be less than 128 characters long and be globally unique.',
          })
          .exactOptional(),
        nielsenOcrEnabled: z
          .boolean()
          .meta({
            description:
              'Whether campaigns created in this account will be enabled for Nielsen OCR reach ratings by default.',
          })
          .exactOptional(),
        reportsConfiguration: ReportsConfigurationSchema.exactOptional(),
        shareReportsWithTwitter: z
          .boolean()
          .meta({ description: 'Share Path to Conversion reports with Twitter.' })
          .exactOptional(),
        teaserSizeLimit: z
          .string()
          .meta({
            description:
              'File size limit in kilobytes of Rich Media teaser creatives. Acceptable values are 1 to 10240, inclusive.',
          })
          .exactOptional(),
      }),
    )
    .output(AccountSchema),
  patchUserprofilesProfileIdAccounts: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/accounts',
      tags: ['accounts'],
      description: 'Updates an existing account. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountPermissionIds: z
          .array(z.string())
          .meta({ description: 'Account permissions assigned to this account.' })
          .exactOptional(),
        accountProfile: z
          .enum(['ACCOUNT_PROFILE_BASIC', 'ACCOUNT_PROFILE_STANDARD'])
          .meta({
            description:
              'Profile for this account. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Whether this account is active.' })
          .exactOptional(),
        activeAdsLimitTier: z
          .enum([
            'ACTIVE_ADS_TIER_40K',
            'ACTIVE_ADS_TIER_75K',
            'ACTIVE_ADS_TIER_100K',
            'ACTIVE_ADS_TIER_200K',
            'ACTIVE_ADS_TIER_300K',
            'ACTIVE_ADS_TIER_500K',
            'ACTIVE_ADS_TIER_750K',
            'ACTIVE_ADS_TIER_1M',
          ])
          .meta({ description: 'Maximum number of active ads allowed for this account.' })
          .exactOptional(),
        activeViewOptOut: z
          .boolean()
          .meta({
            description:
              'Whether to serve creatives with Active View tags. If disabled, viewability data will not be available for any impressions.',
          })
          .exactOptional(),
        availablePermissionIds: z
          .array(z.string())
          .meta({
            description: 'User role permissions available to the user roles of this account.',
          })
          .exactOptional(),
        countryId: z
          .string()
          .meta({ description: 'ID of the country associated with this account.' })
          .exactOptional(),
        currencyId: z
          .string()
          .meta({
            description:
              'ID of currency associated with this account. This is a required field. Acceptable values are: - "1" for USD - "2" for GBP - "3" for ESP - "4" for SEK - "5" for CAD - "6" for JPY - "7" for DEM - "8" for AUD - "9" for FRF - "10" for ITL - "11" for DKK - "12" for NOK - "13" for FIM - "14" for ZAR - "15" for IEP - "16" for NLG - "17" for EUR - "18" for KRW - "19" for TWD - "20" for SGD - "21" for CNY - "22" for HKD - "23" for NZD - "24" for MYR - "25" for BRL - "26" for PTE - "28" for CLP - "29" for TRY - "30" for ARS - "31" for PEN - "32" for ILS - "33" for CHF - "34" for VEF - "35" for COP - "36" for GTQ - "37" for PLN - "39" for INR - "40" for THB - "41" for IDR - "42" for CZK - "43" for RON - "44" for HUF - "45" for RUB - "46" for AED - "47" for BGN - "48" for HRK - "49" for MXN - "50" for NGN - "51" for EGP ',
          })
          .exactOptional(),
        defaultCreativeSizeId: z
          .string()
          .meta({ description: 'Default placement dimensions for this account.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of this account.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#account".',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              'Locale of this account. Acceptable values are: - "cs" (Czech) - "de" (German) - "en" (English) - "en-GB" (English United Kingdom) - "es" (Spanish) - "fr" (French) - "it" (Italian) - "ja" (Japanese) - "ko" (Korean) - "pl" (Polish) - "pt-BR" (Portuguese Brazil) - "ru" (Russian) - "sv" (Swedish) - "tr" (Turkish) - "zh-CN" (Chinese Simplified) - "zh-TW" (Chinese Traditional) ',
          })
          .exactOptional(),
        maximumImageSize: z
          .string()
          .meta({
            description:
              'Maximum image size allowed for this account, in kilobytes. Value must be greater than or equal to 1.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this account. This is a required field, and must be less than 128 characters long and be globally unique.',
          })
          .exactOptional(),
        nielsenOcrEnabled: z
          .boolean()
          .meta({
            description:
              'Whether campaigns created in this account will be enabled for Nielsen OCR reach ratings by default.',
          })
          .exactOptional(),
        reportsConfiguration: ReportsConfigurationSchema.exactOptional(),
        shareReportsWithTwitter: z
          .boolean()
          .meta({ description: 'Share Path to Conversion reports with Twitter.' })
          .exactOptional(),
        teaserSizeLimit: z
          .string()
          .meta({
            description:
              'File size limit in kilobytes of Rich Media teaser creatives. Acceptable values are 1 to 10240, inclusive.',
          })
          .exactOptional(),
      }),
    )
    .output(AccountSchema),
  getUserprofilesProfileIdAccountsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/accounts/{id}',
      tags: ['accounts'],
      description: 'Gets one account by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AccountSchema),
  getUserprofilesProfileIdAds: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/ads',
      tags: ['ads'],
      description: 'Retrieves a list of ads, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        advertiserId: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
        audienceSegmentIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        campaignIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        compatibility: z
          .enum([
            'DISPLAY',
            'DISPLAY_INTERSTITIAL',
            'APP',
            'APP_INTERSTITIAL',
            'IN_STREAM_VIDEO',
            'IN_STREAM_AUDIO',
          ])
          .exactOptional(),
        creativeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        creativeOptimizationConfigurationIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dynamicClickTracker: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        landingPageIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        overriddenEventTagId: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        placementIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        remarketingListIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        searchString: z.string().exactOptional(),
        sizeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        sslCompliant: z.stringbool().exactOptional(),
        sslRequired: z.stringbool().exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'AD_SERVING_STANDARD_AD',
                'AD_SERVING_DEFAULT_AD',
                'AD_SERVING_CLICK_TRACKER',
                'AD_SERVING_TRACKING',
                'AD_SERVING_BRAND_SAFE_AD',
              ]),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AdsListResponseSchema),
  postUserprofilesProfileIdAds: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/ads',
      tags: ['ads'],
      description: 'Inserts a new ad.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description: 'Account ID of this ad. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Whether this ad is active. When true, archived must be false.' })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({ description: 'Advertiser ID of this ad. This is a required field on insertion.' })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this ad is archived. When true, active must be false.' })
          .exactOptional(),
        audienceSegmentId: z
          .string()
          .meta({
            description:
              'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
          })
          .exactOptional(),
        campaignId: z
          .string()
          .meta({ description: 'Campaign ID of this ad. This is a required field on insertion.' })
          .exactOptional(),
        campaignIdDimensionValue: DimensionValueSchema.exactOptional(),
        clickThroughUrl: ClickThroughUrlSchema.exactOptional(),
        clickThroughUrlSuffixProperties: ClickThroughUrlSuffixPropertiesSchema.exactOptional(),
        comments: z.string().meta({ description: 'Comments for this ad.' }).exactOptional(),
        compatibility: z
          .enum([
            'DISPLAY',
            'DISPLAY_INTERSTITIAL',
            'APP',
            'APP_INTERSTITIAL',
            'IN_STREAM_VIDEO',
            'IN_STREAM_AUDIO',
          ])
          .meta({
            description:
              'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
          })
          .exactOptional(),
        createInfo: LastModifiedInfoSchema.exactOptional(),
        creativeGroupAssignments: z
          .array(CreativeGroupAssignmentSchema)
          .meta({
            description:
              'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
          })
          .exactOptional(),
        creativeRotation: CreativeRotationSchema.exactOptional(),
        dayPartTargeting: DayPartTargetingSchema.exactOptional(),
        defaultClickThroughEventTagProperties:
          DefaultClickThroughEventTagPropertiesSchema.exactOptional(),
        deliverySchedule: DeliveryScheduleSchema.exactOptional(),
        dynamicClickTracker: z
          .boolean()
          .meta({
            description:
              'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
          })
          .exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        eventTagOverrides: z
          .array(EventTagOverrideSchema)
          .meta({ description: 'Event tag overrides for this ad.' })
          .exactOptional(),
        geoTargeting: GeoTargetingSchema.exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this ad. This is a read-only, auto-generated field.' })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        keyValueTargetingExpression: KeyValueTargetingExpressionSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
          })
          .exactOptional(),
        languageTargeting: LanguageTargetingSchema.exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this ad. This is a required field and must be less than 256 characters long.',
          })
          .exactOptional(),
        placementAssignments: z
          .array(PlacementAssignmentSchema)
          .meta({ description: 'Placement assignments for this ad.' })
          .exactOptional(),
        remarketingListExpression: ListTargetingExpressionSchema.exactOptional(),
        size: SizeSchema.exactOptional(),
        sslCompliant: z
          .boolean()
          .meta({
            description:
              'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
          })
          .exactOptional(),
        sslRequired: z
          .boolean()
          .meta({
            description:
              'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
          })
          .exactOptional(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this ad. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        targetingTemplateId: z
          .string()
          .meta({
            description:
              'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
          })
          .exactOptional(),
        technologyTargeting: TechnologyTargetingSchema.exactOptional(),
        type: z
          .enum([
            'AD_SERVING_STANDARD_AD',
            'AD_SERVING_DEFAULT_AD',
            'AD_SERVING_CLICK_TRACKER',
            'AD_SERVING_TRACKING',
            'AD_SERVING_BRAND_SAFE_AD',
          ])
          .meta({
            description:
              'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
          })
          .exactOptional(),
      }),
    )
    .output(AdSchema),
  putUserprofilesProfileIdAds: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/ads',
      tags: ['ads'],
      description: 'Updates an existing ad.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description: 'Account ID of this ad. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Whether this ad is active. When true, archived must be false.' })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({ description: 'Advertiser ID of this ad. This is a required field on insertion.' })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this ad is archived. When true, active must be false.' })
          .exactOptional(),
        audienceSegmentId: z
          .string()
          .meta({
            description:
              'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
          })
          .exactOptional(),
        campaignId: z
          .string()
          .meta({ description: 'Campaign ID of this ad. This is a required field on insertion.' })
          .exactOptional(),
        campaignIdDimensionValue: DimensionValueSchema.exactOptional(),
        clickThroughUrl: ClickThroughUrlSchema.exactOptional(),
        clickThroughUrlSuffixProperties: ClickThroughUrlSuffixPropertiesSchema.exactOptional(),
        comments: z.string().meta({ description: 'Comments for this ad.' }).exactOptional(),
        compatibility: z
          .enum([
            'DISPLAY',
            'DISPLAY_INTERSTITIAL',
            'APP',
            'APP_INTERSTITIAL',
            'IN_STREAM_VIDEO',
            'IN_STREAM_AUDIO',
          ])
          .meta({
            description:
              'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
          })
          .exactOptional(),
        createInfo: LastModifiedInfoSchema.exactOptional(),
        creativeGroupAssignments: z
          .array(CreativeGroupAssignmentSchema)
          .meta({
            description:
              'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
          })
          .exactOptional(),
        creativeRotation: CreativeRotationSchema.exactOptional(),
        dayPartTargeting: DayPartTargetingSchema.exactOptional(),
        defaultClickThroughEventTagProperties:
          DefaultClickThroughEventTagPropertiesSchema.exactOptional(),
        deliverySchedule: DeliveryScheduleSchema.exactOptional(),
        dynamicClickTracker: z
          .boolean()
          .meta({
            description:
              'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
          })
          .exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        eventTagOverrides: z
          .array(EventTagOverrideSchema)
          .meta({ description: 'Event tag overrides for this ad.' })
          .exactOptional(),
        geoTargeting: GeoTargetingSchema.exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this ad. This is a read-only, auto-generated field.' })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        keyValueTargetingExpression: KeyValueTargetingExpressionSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
          })
          .exactOptional(),
        languageTargeting: LanguageTargetingSchema.exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this ad. This is a required field and must be less than 256 characters long.',
          })
          .exactOptional(),
        placementAssignments: z
          .array(PlacementAssignmentSchema)
          .meta({ description: 'Placement assignments for this ad.' })
          .exactOptional(),
        remarketingListExpression: ListTargetingExpressionSchema.exactOptional(),
        size: SizeSchema.exactOptional(),
        sslCompliant: z
          .boolean()
          .meta({
            description:
              'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
          })
          .exactOptional(),
        sslRequired: z
          .boolean()
          .meta({
            description:
              'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
          })
          .exactOptional(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this ad. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        targetingTemplateId: z
          .string()
          .meta({
            description:
              'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
          })
          .exactOptional(),
        technologyTargeting: TechnologyTargetingSchema.exactOptional(),
        type: z
          .enum([
            'AD_SERVING_STANDARD_AD',
            'AD_SERVING_DEFAULT_AD',
            'AD_SERVING_CLICK_TRACKER',
            'AD_SERVING_TRACKING',
            'AD_SERVING_BRAND_SAFE_AD',
          ])
          .meta({
            description:
              'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
          })
          .exactOptional(),
      }),
    )
    .output(AdSchema),
  patchUserprofilesProfileIdAds: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/ads',
      tags: ['ads'],
      description: 'Updates an existing ad. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description: 'Account ID of this ad. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Whether this ad is active. When true, archived must be false.' })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({ description: 'Advertiser ID of this ad. This is a required field on insertion.' })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this ad is archived. When true, active must be false.' })
          .exactOptional(),
        audienceSegmentId: z
          .string()
          .meta({
            description:
              'Audience segment ID that is being targeted for this ad. Applicable when type is AD_SERVING_STANDARD_AD.',
          })
          .exactOptional(),
        campaignId: z
          .string()
          .meta({ description: 'Campaign ID of this ad. This is a required field on insertion.' })
          .exactOptional(),
        campaignIdDimensionValue: DimensionValueSchema.exactOptional(),
        clickThroughUrl: ClickThroughUrlSchema.exactOptional(),
        clickThroughUrlSuffixProperties: ClickThroughUrlSuffixPropertiesSchema.exactOptional(),
        comments: z.string().meta({ description: 'Comments for this ad.' }).exactOptional(),
        compatibility: z
          .enum([
            'DISPLAY',
            'DISPLAY_INTERSTITIAL',
            'APP',
            'APP_INTERSTITIAL',
            'IN_STREAM_VIDEO',
            'IN_STREAM_AUDIO',
          ])
          .meta({
            description:
              'Compatibility of this ad. Applicable when type is AD_SERVING_DEFAULT_AD. DISPLAY and DISPLAY_INTERSTITIAL refer to either rendering on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are only used for existing default ads. New mobile placements must be assigned DISPLAY or DISPLAY_INTERSTITIAL and default ads created for those placements will be limited to those compatibility types. IN_STREAM_VIDEO refers to rendering in-stream video ads developed with the VAST standard.',
          })
          .exactOptional(),
        createInfo: LastModifiedInfoSchema.exactOptional(),
        creativeGroupAssignments: z
          .array(CreativeGroupAssignmentSchema)
          .meta({
            description:
              'Creative group assignments for this ad. Applicable when type is AD_SERVING_CLICK_TRACKER. Only one assignment per creative group number is allowed for a maximum of two assignments.',
          })
          .exactOptional(),
        creativeRotation: CreativeRotationSchema.exactOptional(),
        dayPartTargeting: DayPartTargetingSchema.exactOptional(),
        defaultClickThroughEventTagProperties:
          DefaultClickThroughEventTagPropertiesSchema.exactOptional(),
        deliverySchedule: DeliveryScheduleSchema.exactOptional(),
        dynamicClickTracker: z
          .boolean()
          .meta({
            description:
              'Whether this ad is a dynamic click tracker. Applicable when type is AD_SERVING_CLICK_TRACKER. This is a required field on insert, and is read-only after insert.',
          })
          .exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        eventTagOverrides: z
          .array(EventTagOverrideSchema)
          .meta({ description: 'Event tag overrides for this ad.' })
          .exactOptional(),
        geoTargeting: GeoTargetingSchema.exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        keyValueTargetingExpression: KeyValueTargetingExpressionSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#ad".',
          })
          .exactOptional(),
        languageTargeting: LanguageTargetingSchema.exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this ad. This is a required field and must be less than 256 characters long.',
          })
          .exactOptional(),
        placementAssignments: z
          .array(PlacementAssignmentSchema)
          .meta({ description: 'Placement assignments for this ad.' })
          .exactOptional(),
        remarketingListExpression: ListTargetingExpressionSchema.exactOptional(),
        size: SizeSchema.exactOptional(),
        sslCompliant: z
          .boolean()
          .meta({
            description:
              'Whether this ad is ssl compliant. This is a read-only field that is auto-generated when the ad is inserted or updated.',
          })
          .exactOptional(),
        sslRequired: z
          .boolean()
          .meta({
            description:
              'Whether this ad requires ssl. This is a read-only field that is auto-generated when the ad is inserted or updated.',
          })
          .exactOptional(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this ad. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        targetingTemplateId: z
          .string()
          .meta({
            description:
              'Targeting template ID, used to apply preconfigured targeting information to this ad. This cannot be set while any of dayPartTargeting, geoTargeting, keyValueTargetingExpression, languageTargeting, remarketingListExpression, or technologyTargeting are set. Applicable when type is AD_SERVING_STANDARD_AD.',
          })
          .exactOptional(),
        technologyTargeting: TechnologyTargetingSchema.exactOptional(),
        type: z
          .enum([
            'AD_SERVING_STANDARD_AD',
            'AD_SERVING_DEFAULT_AD',
            'AD_SERVING_CLICK_TRACKER',
            'AD_SERVING_TRACKING',
            'AD_SERVING_BRAND_SAFE_AD',
          ])
          .meta({
            description:
              'Type of ad. This is a required field on insertion. Note that default ads ( AD_SERVING_DEFAULT_AD) cannot be created directly (see Creative resource).',
          })
          .exactOptional(),
      }),
    )
    .output(AdSchema),
  getUserprofilesProfileIdAdsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/ads/{id}',
      tags: ['ads'],
      description: 'Gets one ad by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AdSchema),
  getUserprofilesProfileIdAdvertiserGroups: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/advertiserGroups',
      tags: ['advertiserGroups'],
      description:
        'Retrieves a list of advertiser groups, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(AdvertiserGroupsListResponseSchema),
  postUserprofilesProfileIdAdvertiserGroups: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/advertiserGroups',
      tags: ['advertiserGroups'],
      description: 'Inserts a new advertiser group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this advertiser group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this advertiser group. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
          })
          .exactOptional(),
      }),
    )
    .output(AdvertiserGroupSchema),
  putUserprofilesProfileIdAdvertiserGroups: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/advertiserGroups',
      tags: ['advertiserGroups'],
      description: 'Updates an existing advertiser group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this advertiser group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this advertiser group. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
          })
          .exactOptional(),
      }),
    )
    .output(AdvertiserGroupSchema),
  patchUserprofilesProfileIdAdvertiserGroups: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/advertiserGroups',
      tags: ['advertiserGroups'],
      description: 'Updates an existing advertiser group. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this advertiser group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiserGroup".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this advertiser group. This is a required field and must be less than 256 characters long and unique among advertiser groups of the same account.',
          })
          .exactOptional(),
      }),
    )
    .output(AdvertiserGroupSchema),
  getUserprofilesProfileIdAdvertiserGroupsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/advertiserGroups/{id}',
      tags: ['advertiserGroups'],
      description: 'Gets one advertiser group by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AdvertiserGroupSchema),
  deleteUserprofilesProfileIdAdvertiserGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/userprofiles/{profileId}/advertiserGroups/{id}',
      tags: ['advertiserGroups'],
      description: 'Deletes an existing advertiser group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getUserprofilesProfileIdAdvertiserLandingPages: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/advertiserLandingPages',
      tags: ['advertiserLandingPages'],
      description: 'Retrieves a list of landing pages.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        archived: z.stringbool().exactOptional(),
        campaignIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        subaccountId: z.string().exactOptional(),
      }),
    )
    .output(AdvertiserLandingPagesListResponseSchema),
  postUserprofilesProfileIdAdvertiserLandingPages: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/advertiserLandingPages',
      tags: ['advertiserLandingPages'],
      description: 'Inserts a new landing page.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z
          .string()
          .meta({ description: 'Advertiser ID of this landing page. This is a required field.' })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this landing page has been archived.' })
          .exactOptional(),
        deepLinks: z
          .array(DeepLinkSchema)
          .meta({ description: 'Links that will direct the user to a mobile app, if installed.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this landing page. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this landing page. This is a required field. It must be less than 256 characters long.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'URL of this landing page. This is a required field.' })
          .exactOptional(),
      }),
    )
    .output(LandingPageSchema),
  putUserprofilesProfileIdAdvertiserLandingPages: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/advertiserLandingPages',
      tags: ['advertiserLandingPages'],
      description: 'Updates an existing landing page.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z
          .string()
          .meta({ description: 'Advertiser ID of this landing page. This is a required field.' })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this landing page has been archived.' })
          .exactOptional(),
        deepLinks: z
          .array(DeepLinkSchema)
          .meta({ description: 'Links that will direct the user to a mobile app, if installed.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this landing page. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this landing page. This is a required field. It must be less than 256 characters long.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'URL of this landing page. This is a required field.' })
          .exactOptional(),
      }),
    )
    .output(LandingPageSchema),
  patchUserprofilesProfileIdAdvertiserLandingPages: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/advertiserLandingPages',
      tags: ['advertiserLandingPages'],
      description:
        'Updates an existing advertiser landing page. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        advertiserId: z
          .string()
          .meta({ description: 'Advertiser ID of this landing page. This is a required field.' })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this landing page has been archived.' })
          .exactOptional(),
        deepLinks: z
          .array(DeepLinkSchema)
          .meta({ description: 'Links that will direct the user to a mobile app, if installed.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#landingPage".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this landing page. This is a required field. It must be less than 256 characters long.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'URL of this landing page. This is a required field.' })
          .exactOptional(),
      }),
    )
    .output(LandingPageSchema),
  getUserprofilesProfileIdAdvertiserLandingPagesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/advertiserLandingPages/{id}',
      tags: ['advertiserLandingPages'],
      description: 'Gets one landing page by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(LandingPageSchema),
  getUserprofilesProfileIdAdvertisers: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/advertisers',
      tags: ['advertisers'],
      description:
        'Retrieves a list of advertisers, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        floodlightConfigurationIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeAdvertisersWithoutGroupsOnly: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        onlyParent: z.stringbool().exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        status: z.enum(['APPROVED', 'ON_HOLD']).exactOptional(),
        subaccountId: z.string().exactOptional(),
      }),
    )
    .output(AdvertisersListResponseSchema),
  postUserprofilesProfileIdAdvertisers: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/advertisers',
      tags: ['advertisers'],
      description: 'Inserts a new advertiser.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this advertiser.This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserGroupId: z
          .string()
          .meta({
            description:
              'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
          })
          .exactOptional(),
        clickThroughUrlSuffix: z
          .string()
          .meta({
            description:
              'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
          })
          .exactOptional(),
        defaultClickThroughEventTagId: z
          .string()
          .meta({
            description:
              "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
          })
          .exactOptional(),
        defaultEmail: z
          .string()
          .meta({ description: 'Default email address used in sender field for tag emails.' })
          .exactOptional(),
        floodlightConfigurationId: z
          .string()
          .meta({
            description:
              "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
          })
          .exactOptional(),
        floodlightConfigurationIdDimensionValue: DimensionValueSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this advertiser. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
          })
          .exactOptional(),
        originalFloodlightConfigurationId: z
          .string()
          .meta({
            description:
              "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
          })
          .exactOptional(),
        status: z
          .enum(['APPROVED', 'ON_HOLD'])
          .meta({ description: 'Status of this advertiser.' })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        suspended: z
          .boolean()
          .meta({ description: 'Suspension status of this advertiser.' })
          .exactOptional(),
      }),
    )
    .output(AdvertiserSchema),
  putUserprofilesProfileIdAdvertisers: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/advertisers',
      tags: ['advertisers'],
      description: 'Updates an existing advertiser.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this advertiser.This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserGroupId: z
          .string()
          .meta({
            description:
              'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
          })
          .exactOptional(),
        clickThroughUrlSuffix: z
          .string()
          .meta({
            description:
              'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
          })
          .exactOptional(),
        defaultClickThroughEventTagId: z
          .string()
          .meta({
            description:
              "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
          })
          .exactOptional(),
        defaultEmail: z
          .string()
          .meta({ description: 'Default email address used in sender field for tag emails.' })
          .exactOptional(),
        floodlightConfigurationId: z
          .string()
          .meta({
            description:
              "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
          })
          .exactOptional(),
        floodlightConfigurationIdDimensionValue: DimensionValueSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this advertiser. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
          })
          .exactOptional(),
        originalFloodlightConfigurationId: z
          .string()
          .meta({
            description:
              "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
          })
          .exactOptional(),
        status: z
          .enum(['APPROVED', 'ON_HOLD'])
          .meta({ description: 'Status of this advertiser.' })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        suspended: z
          .boolean()
          .meta({ description: 'Suspension status of this advertiser.' })
          .exactOptional(),
      }),
    )
    .output(AdvertiserSchema),
  patchUserprofilesProfileIdAdvertisers: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/advertisers',
      tags: ['advertisers'],
      description: 'Updates an existing advertiser. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this advertiser.This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserGroupId: z
          .string()
          .meta({
            description:
              'ID of the advertiser group this advertiser belongs to. You can group advertisers for reporting purposes, allowing you to see aggregated information for all advertisers in each group.',
          })
          .exactOptional(),
        clickThroughUrlSuffix: z
          .string()
          .meta({
            description:
              'Suffix added to click-through URL of ad creative associations under this advertiser. Must be less than 129 characters long.',
          })
          .exactOptional(),
        defaultClickThroughEventTagId: z
          .string()
          .meta({
            description:
              "ID of the click-through event tag to apply by default to the landing pages of this advertiser's campaigns.",
          })
          .exactOptional(),
        defaultEmail: z
          .string()
          .meta({ description: 'Default email address used in sender field for tag emails.' })
          .exactOptional(),
        floodlightConfigurationId: z
          .string()
          .meta({
            description:
              "Floodlight configuration ID of this advertiser. The floodlight configuration ID will be created automatically, so on insert this field should be left blank. This field can be set to another advertiser's floodlight configuration ID in order to share that advertiser's floodlight configuration with this advertiser, so long as: - This advertiser's original floodlight configuration is not already associated with floodlight activities or floodlight activity groups. - This advertiser's original floodlight configuration is not already shared with another advertiser. ",
          })
          .exactOptional(),
        floodlightConfigurationIdDimensionValue: DimensionValueSchema.exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#advertiser".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this advertiser. This is a required field and must be less than 256 characters long and unique among advertisers of the same account.',
          })
          .exactOptional(),
        originalFloodlightConfigurationId: z
          .string()
          .meta({
            description:
              "Original floodlight configuration before any sharing occurred. Set the floodlightConfigurationId of this advertiser to originalFloodlightConfigurationId to unshare the advertiser's current floodlight configuration. You cannot unshare an advertiser's floodlight configuration if the shared configuration has activities associated with any campaign or placement.",
          })
          .exactOptional(),
        status: z
          .enum(['APPROVED', 'ON_HOLD'])
          .meta({ description: 'Status of this advertiser.' })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this advertiser.This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        suspended: z
          .boolean()
          .meta({ description: 'Suspension status of this advertiser.' })
          .exactOptional(),
      }),
    )
    .output(AdvertiserSchema),
  getUserprofilesProfileIdAdvertisersId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/advertisers/{id}',
      tags: ['advertisers'],
      description: 'Gets one advertiser by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AdvertiserSchema),
  getUserprofilesProfileIdBrowsers: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/browsers',
      tags: ['browsers'],
      description: 'Retrieves a list of browsers.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(BrowsersListResponseSchema),
  getUserprofilesProfileIdCampaigns: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/campaigns',
      tags: ['campaigns'],
      description: 'Retrieves a list of campaigns, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        archived: z.stringbool().exactOptional(),
        atLeastOneOptimizationActivity: z.stringbool().exactOptional(),
        excludedIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        overriddenEventTagId: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        subaccountId: z.string().exactOptional(),
      }),
    )
    .output(CampaignsListResponseSchema),
  postUserprofilesProfileIdCampaigns: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/campaigns',
      tags: ['campaigns'],
      description: 'Inserts a new campaign.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this campaign. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        adBlockingConfiguration: AdBlockingConfigurationSchema.exactOptional(),
        additionalCreativeOptimizationConfigurations: z
          .array(CreativeOptimizationConfigurationSchema)
          .meta({
            description: 'Additional creative optimization configurations for the campaign.',
          })
          .exactOptional(),
        advertiserGroupId: z
          .string()
          .meta({ description: 'Advertiser group ID of the associated advertiser.' })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({ description: 'Advertiser ID of this campaign. This is a required field.' })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this campaign has been archived.' })
          .exactOptional(),
        audienceSegmentGroups: z
          .array(AudienceSegmentGroupSchema)
          .meta({
            description:
              'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
          })
          .exactOptional(),
        billingInvoiceCode: z
          .string()
          .meta({
            description:
              'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
          })
          .exactOptional(),
        clickThroughUrlSuffixProperties: ClickThroughUrlSuffixPropertiesSchema.exactOptional(),
        comment: z
          .string()
          .meta({
            description:
              'Arbitrary comments about this campaign. Must be less than 256 characters long.',
          })
          .exactOptional(),
        createInfo: LastModifiedInfoSchema.exactOptional(),
        creativeGroupIds: z
          .array(z.string())
          .meta({ description: 'List of creative group IDs that are assigned to the campaign.' })
          .exactOptional(),
        creativeOptimizationConfiguration: CreativeOptimizationConfigurationSchema.exactOptional(),
        defaultClickThroughEventTagProperties:
          DefaultClickThroughEventTagPropertiesSchema.exactOptional(),
        defaultLandingPageId: z
          .string()
          .meta({ description: 'The default landing page ID for this campaign.' })
          .exactOptional(),
        endDate: z.iso.date().exactOptional(),
        eventTagOverrides: z
          .array(EventTagOverrideSchema)
          .meta({
            description:
              'Overrides that can be used to activate or deactivate advertiser event tags.',
          })
          .exactOptional(),
        externalId: z
          .string()
          .meta({ description: 'External ID for this campaign.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this campaign. This is a read-only auto-generated field.' })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
          })
          .exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
          })
          .exactOptional(),
        nielsenOcrEnabled: z
          .boolean()
          .meta({ description: 'Whether Nielsen reports are enabled for this campaign.' })
          .exactOptional(),
        startDate: z.iso.date().exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        traffickerEmails: z
          .array(z.string())
          .meta({ description: 'Campaign trafficker contact emails.' })
          .exactOptional(),
      }),
    )
    .output(CampaignSchema),
  putUserprofilesProfileIdCampaigns: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/campaigns',
      tags: ['campaigns'],
      description: 'Updates an existing campaign.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this campaign. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        adBlockingConfiguration: AdBlockingConfigurationSchema.exactOptional(),
        additionalCreativeOptimizationConfigurations: z
          .array(CreativeOptimizationConfigurationSchema)
          .meta({
            description: 'Additional creative optimization configurations for the campaign.',
          })
          .exactOptional(),
        advertiserGroupId: z
          .string()
          .meta({ description: 'Advertiser group ID of the associated advertiser.' })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({ description: 'Advertiser ID of this campaign. This is a required field.' })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this campaign has been archived.' })
          .exactOptional(),
        audienceSegmentGroups: z
          .array(AudienceSegmentGroupSchema)
          .meta({
            description:
              'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
          })
          .exactOptional(),
        billingInvoiceCode: z
          .string()
          .meta({
            description:
              'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
          })
          .exactOptional(),
        clickThroughUrlSuffixProperties: ClickThroughUrlSuffixPropertiesSchema.exactOptional(),
        comment: z
          .string()
          .meta({
            description:
              'Arbitrary comments about this campaign. Must be less than 256 characters long.',
          })
          .exactOptional(),
        createInfo: LastModifiedInfoSchema.exactOptional(),
        creativeGroupIds: z
          .array(z.string())
          .meta({ description: 'List of creative group IDs that are assigned to the campaign.' })
          .exactOptional(),
        creativeOptimizationConfiguration: CreativeOptimizationConfigurationSchema.exactOptional(),
        defaultClickThroughEventTagProperties:
          DefaultClickThroughEventTagPropertiesSchema.exactOptional(),
        defaultLandingPageId: z
          .string()
          .meta({ description: 'The default landing page ID for this campaign.' })
          .exactOptional(),
        endDate: z.iso.date().exactOptional(),
        eventTagOverrides: z
          .array(EventTagOverrideSchema)
          .meta({
            description:
              'Overrides that can be used to activate or deactivate advertiser event tags.',
          })
          .exactOptional(),
        externalId: z
          .string()
          .meta({ description: 'External ID for this campaign.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this campaign. This is a read-only auto-generated field.' })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
          })
          .exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
          })
          .exactOptional(),
        nielsenOcrEnabled: z
          .boolean()
          .meta({ description: 'Whether Nielsen reports are enabled for this campaign.' })
          .exactOptional(),
        startDate: z.iso.date().exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        traffickerEmails: z
          .array(z.string())
          .meta({ description: 'Campaign trafficker contact emails.' })
          .exactOptional(),
      }),
    )
    .output(CampaignSchema),
  patchUserprofilesProfileIdCampaigns: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/campaigns',
      tags: ['campaigns'],
      description: 'Updates an existing campaign. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this campaign. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        adBlockingConfiguration: AdBlockingConfigurationSchema.exactOptional(),
        additionalCreativeOptimizationConfigurations: z
          .array(CreativeOptimizationConfigurationSchema)
          .meta({
            description: 'Additional creative optimization configurations for the campaign.',
          })
          .exactOptional(),
        advertiserGroupId: z
          .string()
          .meta({ description: 'Advertiser group ID of the associated advertiser.' })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({ description: 'Advertiser ID of this campaign. This is a required field.' })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this campaign has been archived.' })
          .exactOptional(),
        audienceSegmentGroups: z
          .array(AudienceSegmentGroupSchema)
          .meta({
            description:
              'Audience segment groups assigned to this campaign. Cannot have more than 300 segment groups.',
          })
          .exactOptional(),
        billingInvoiceCode: z
          .string()
          .meta({
            description:
              'Billing invoice code included in the Campaign Manager client billing invoices associated with the campaign.',
          })
          .exactOptional(),
        clickThroughUrlSuffixProperties: ClickThroughUrlSuffixPropertiesSchema.exactOptional(),
        comment: z
          .string()
          .meta({
            description:
              'Arbitrary comments about this campaign. Must be less than 256 characters long.',
          })
          .exactOptional(),
        createInfo: LastModifiedInfoSchema.exactOptional(),
        creativeGroupIds: z
          .array(z.string())
          .meta({ description: 'List of creative group IDs that are assigned to the campaign.' })
          .exactOptional(),
        creativeOptimizationConfiguration: CreativeOptimizationConfigurationSchema.exactOptional(),
        defaultClickThroughEventTagProperties:
          DefaultClickThroughEventTagPropertiesSchema.exactOptional(),
        defaultLandingPageId: z
          .string()
          .meta({ description: 'The default landing page ID for this campaign.' })
          .exactOptional(),
        endDate: z.iso.date().exactOptional(),
        eventTagOverrides: z
          .array(EventTagOverrideSchema)
          .meta({
            description:
              'Overrides that can be used to activate or deactivate advertiser event tags.',
          })
          .exactOptional(),
        externalId: z
          .string()
          .meta({ description: 'External ID for this campaign.' })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaign".',
          })
          .exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this campaign. This is a required field and must be less than 512 characters long and unique among campaigns of the same advertiser.',
          })
          .exactOptional(),
        nielsenOcrEnabled: z
          .boolean()
          .meta({ description: 'Whether Nielsen reports are enabled for this campaign.' })
          .exactOptional(),
        startDate: z.iso.date().exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this campaign. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        traffickerEmails: z
          .array(z.string())
          .meta({ description: 'Campaign trafficker contact emails.' })
          .exactOptional(),
      }),
    )
    .output(CampaignSchema),
  getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/campaigns/{campaignId}/campaignCreativeAssociations',
      tags: ['campaignCreativeAssociations'],
      description:
        'Retrieves the list of creative IDs associated with the specified campaign. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        campaignId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(CampaignCreativeAssociationsListResponseSchema),
  postUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/campaigns/{campaignId}/campaignCreativeAssociations',
      tags: ['campaignCreativeAssociations'],
      description:
        'Associates a creative with the specified campaign. This method creates a default ad with dimensions matching the creative in the campaign if such a default ad does not exist already.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        campaignId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        creativeId: z
          .string()
          .meta({
            description:
              'ID of the creative associated with the campaign. This is a required field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#campaignCreativeAssociation".',
          })
          .exactOptional(),
      }),
    )
    .output(CampaignCreativeAssociationSchema),
  getUserprofilesProfileIdCampaignsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/campaigns/{id}',
      tags: ['campaigns'],
      description: 'Gets one campaign by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CampaignSchema),
  getUserprofilesProfileIdChangeLogs: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/changeLogs',
      tags: ['changeLogs'],
      description: 'Retrieves a list of change logs. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        action: z
          .enum([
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
          ])
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxChangeTime: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        minChangeTime: z.string().exactOptional(),
        objectIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        objectType: z
          .enum([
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
          ])
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        userProfileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(ChangeLogsListResponseSchema),
  getUserprofilesProfileIdChangeLogsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/changeLogs/{id}',
      tags: ['changeLogs'],
      description: 'Gets one change log by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ChangeLogSchema),
  getUserprofilesProfileIdCities: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/cities',
      tags: ['cities'],
      description: 'Retrieves a list of cities, possibly filtered.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        countryDartIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dartIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        namePrefix: z.string().exactOptional(),
        regionDartIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(CitiesListResponseSchema),
  getUserprofilesProfileIdConnectionTypes: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/connectionTypes',
      tags: ['connectionTypes'],
      description: 'Retrieves a list of connection types.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ConnectionTypesListResponseSchema),
  getUserprofilesProfileIdConnectionTypesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/connectionTypes/{id}',
      tags: ['connectionTypes'],
      description: 'Gets one connection type by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ConnectionTypeSchema),
  getUserprofilesProfileIdContentCategories: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/contentCategories',
      tags: ['contentCategories'],
      description:
        'Retrieves a list of content categories, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(ContentCategoriesListResponseSchema),
  postUserprofilesProfileIdContentCategories: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/contentCategories',
      tags: ['contentCategories'],
      description: 'Inserts a new content category.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this content category. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this content category. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
          })
          .exactOptional(),
      }),
    )
    .output(ContentCategorySchema),
  putUserprofilesProfileIdContentCategories: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/contentCategories',
      tags: ['contentCategories'],
      description: 'Updates an existing content category.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this content category. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this content category. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
          })
          .exactOptional(),
      }),
    )
    .output(ContentCategorySchema),
  patchUserprofilesProfileIdContentCategories: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/contentCategories',
      tags: ['contentCategories'],
      description: 'Updates an existing content category. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this content category. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#contentCategory".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this content category. This is a required field and must be less than 256 characters long and unique among content categories of the same account.',
          })
          .exactOptional(),
      }),
    )
    .output(ContentCategorySchema),
  getUserprofilesProfileIdContentCategoriesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/contentCategories/{id}',
      tags: ['contentCategories'],
      description: 'Gets one content category by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ContentCategorySchema),
  deleteUserprofilesProfileIdContentCategoriesId: oc
    .route({
      method: 'DELETE',
      path: '/userprofiles/{profileId}/contentCategories/{id}',
      tags: ['contentCategories'],
      description: 'Deletes an existing content category.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  postUserprofilesProfileIdConversionsBatchinsert: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/conversions/batchinsert',
      tags: ['conversions'],
      description: 'Inserts conversions.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        conversions: z
          .array(ConversionSchema)
          .meta({ description: 'The set of conversions to insert.' })
          .exactOptional(),
        encryptionInfo: EncryptionInfoSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchInsertRequest".',
          })
          .exactOptional(),
      }),
    )
    .output(ConversionsBatchInsertResponseSchema),
  postUserprofilesProfileIdConversionsBatchupdate: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/conversions/batchupdate',
      tags: ['conversions'],
      description: 'Updates existing conversions.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        conversions: z
          .array(ConversionSchema)
          .meta({ description: 'The set of conversions to update.' })
          .exactOptional(),
        encryptionInfo: EncryptionInfoSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#conversionsBatchUpdateRequest".',
          })
          .exactOptional(),
      }),
    )
    .output(ConversionsBatchUpdateResponseSchema),
  getUserprofilesProfileIdCountries: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/countries',
      tags: ['countries'],
      description: 'Retrieves a list of countries.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CountriesListResponseSchema),
  getUserprofilesProfileIdCountriesDartId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/countries/{dartId}',
      tags: ['countries'],
      description: 'Gets one country by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        dartId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CountrySchema),
  postUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssets: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/creativeAssets/{advertiserId}/creativeAssets',
      tags: ['creativeAssets'],
      description: 'Inserts a new creative asset.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        advertiserId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CreativeAssetMetadataSchema),
  getUserprofilesProfileIdCreativeFields: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/creativeFields',
      tags: ['creativeFields'],
      description:
        'Retrieves a list of creative fields, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(CreativeFieldsListResponseSchema),
  postUserprofilesProfileIdCreativeFields: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/creativeFields',
      tags: ['creativeFields'],
      description: 'Inserts a new creative field.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this creative field. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this creative field. This is a required field on insertion.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this creative field. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeFieldSchema),
  putUserprofilesProfileIdCreativeFields: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/creativeFields',
      tags: ['creativeFields'],
      description: 'Updates an existing creative field.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this creative field. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this creative field. This is a required field on insertion.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this creative field. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeFieldSchema),
  patchUserprofilesProfileIdCreativeFields: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/creativeFields',
      tags: ['creativeFields'],
      description: 'Updates an existing creative field. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this creative field. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this creative field. This is a required field on insertion.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeField".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this creative field. This is a required field and must be less than 256 characters long and unique among creative fields of the same advertiser.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this creative field. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeFieldSchema),
  getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
      tags: ['creativeFieldValues'],
      description:
        'Retrieves a list of creative field values, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        creativeFieldId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'VALUE']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(CreativeFieldValuesListResponseSchema),
  postUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
      tags: ['creativeFieldValues'],
      description: 'Inserts a new creative field value.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        creativeFieldId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this creative field value. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeFieldValueSchema),
  putUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
      tags: ['creativeFieldValues'],
      description: 'Updates an existing creative field value.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        creativeFieldId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this creative field value. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeFieldValueSchema),
  patchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
      tags: ['creativeFieldValues'],
      description:
        'Updates an existing creative field value. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        creativeFieldId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeFieldValue".',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'Value of this creative field value. It needs to be less than 256 characters in length and unique per creative field.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeFieldValueSchema),
  getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues/{id}',
      tags: ['creativeFieldValues'],
      description: 'Gets one creative field value by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        creativeFieldId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CreativeFieldValueSchema),
  deleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId: oc
    .route({
      method: 'DELETE',
      path: '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues/{id}',
      tags: ['creativeFieldValues'],
      description: 'Deletes an existing creative field value.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        creativeFieldId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getUserprofilesProfileIdCreativeFieldsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/creativeFields/{id}',
      tags: ['creativeFields'],
      description: 'Gets one creative field by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CreativeFieldSchema),
  deleteUserprofilesProfileIdCreativeFieldsId: oc
    .route({
      method: 'DELETE',
      path: '/userprofiles/{profileId}/creativeFields/{id}',
      tags: ['creativeFields'],
      description: 'Deletes an existing creative field.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getUserprofilesProfileIdCreativeGroups: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/creativeGroups',
      tags: ['creativeGroups'],
      description:
        'Retrieves a list of creative groups, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        groupNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(CreativeGroupsListResponseSchema),
  postUserprofilesProfileIdCreativeGroups: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/creativeGroups',
      tags: ['creativeGroups'],
      description: 'Inserts a new creative group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this creative group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this creative group. This is a required field on insertion.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        groupNumber: z
          .int32()
          .meta({
            description:
              'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this creative group. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeGroupSchema),
  putUserprofilesProfileIdCreativeGroups: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/creativeGroups',
      tags: ['creativeGroups'],
      description: 'Updates an existing creative group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this creative group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this creative group. This is a required field on insertion.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        groupNumber: z
          .int32()
          .meta({
            description:
              'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this creative group. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeGroupSchema),
  patchUserprofilesProfileIdCreativeGroups: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/creativeGroups',
      tags: ['creativeGroups'],
      description: 'Updates an existing creative group. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this creative group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this creative group. This is a required field on insertion.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        groupNumber: z
          .int32()
          .meta({
            description:
              'Subgroup of the creative group. Assign your creative groups to a subgroup in order to filter or manage them more easily. This field is required on insertion and is read-only after insertion. Acceptable values are 1 to 2, inclusive.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creativeGroup".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this creative group. This is a required field and must be less than 256 characters long and unique among creative groups of the same advertiser.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this creative group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeGroupSchema),
  getUserprofilesProfileIdCreativeGroupsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/creativeGroups/{id}',
      tags: ['creativeGroups'],
      description: 'Gets one creative group by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CreativeGroupSchema),
  getUserprofilesProfileIdCreatives: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/creatives',
      tags: ['creatives'],
      description: 'Retrieves a list of creatives, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        advertiserId: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
        campaignId: z.string().exactOptional(),
        companionCreativeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        creativeFieldIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        renderingIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        searchString: z.string().exactOptional(),
        sizeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        studioCreativeId: z.string().exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(CreativesListResponseSchema),
  postUserprofilesProfileIdCreatives: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/creatives',
      tags: ['creatives'],
      description: 'Inserts a new creative.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description: 'Whether the creative is active. Applicable to all creative types.',
          })
          .exactOptional(),
        adParameters: z
          .string()
          .meta({
            description:
              'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
          })
          .exactOptional(),
        adTagKeys: z
          .array(z.string())
          .meta({
            description:
              'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        additionalSizes: z
          .array(SizeSchema)
          .meta({
            description:
              'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
          })
          .exactOptional(),
        allowScriptAccess: z
          .boolean()
          .meta({
            description:
              'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
          })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({
            description: 'Whether the creative is archived. Applicable to all creative types.',
          })
          .exactOptional(),
        artworkType: z
          .enum([
            'ARTWORK_TYPE_FLASH',
            'ARTWORK_TYPE_HTML5',
            'ARTWORK_TYPE_MIXED',
            'ARTWORK_TYPE_IMAGE',
          ])
          .meta({
            description:
              'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        authoringSource: z
          .enum([
            'CREATIVE_AUTHORING_SOURCE_DCM',
            'CREATIVE_AUTHORING_SOURCE_DBM',
            'CREATIVE_AUTHORING_SOURCE_STUDIO',
            'CREATIVE_AUTHORING_SOURCE_GWD',
            'CREATIVE_AUTHORING_SOURCE_ACS',
          ])
          .meta({
            description:
              'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
          })
          .exactOptional(),
        authoringTool: z
          .enum(['NINJA', 'SWIFFY'])
          .meta({
            description:
              'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
          })
          .exactOptional(),
        autoAdvanceImages: z
          .boolean()
          .meta({
            description:
              'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
          })
          .exactOptional(),
        backgroundColor: z
          .string()
          .meta({
            description:
              'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
          })
          .exactOptional(),
        backupImageClickThroughUrl: CreativeClickThroughUrlSchema.exactOptional(),
        backupImageFeatures: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
          })
          .exactOptional(),
        backupImageReportingLabel: z
          .string()
          .meta({
            description:
              'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
          })
          .exactOptional(),
        backupImageTargetWindow: TargetWindowSchema.exactOptional(),
        clickTags: z
          .array(ClickTagSchema)
          .meta({
            description:
              'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          })
          .exactOptional(),
        commercialId: z
          .string()
          .meta({
            description:
              'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
          })
          .exactOptional(),
        companionCreatives: z
          .array(z.string())
          .meta({
            description:
              'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
          })
          .exactOptional(),
        compatibility: z
          .array(
            z.enum([
              'DISPLAY',
              'DISPLAY_INTERSTITIAL',
              'APP',
              'APP_INTERSTITIAL',
              'IN_STREAM_VIDEO',
              'IN_STREAM_AUDIO',
            ]),
          )
          .meta({
            description:
              'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
          })
          .exactOptional(),
        convertFlashToHtml5: z
          .boolean()
          .meta({
            description:
              "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
          })
          .exactOptional(),
        counterCustomEvents: z
          .array(CreativeCustomEventSchema)
          .meta({
            description:
              'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        creativeAssetSelection: CreativeAssetSelectionSchema.exactOptional(),
        creativeAssets: z
          .array(CreativeAssetSchema)
          .meta({
            description:
              'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
          })
          .exactOptional(),
        creativeFieldAssignments: z
          .array(CreativeFieldAssignmentSchema)
          .meta({
            description:
              'Creative field assignments for this creative. Applicable to all creative types.',
          })
          .exactOptional(),
        customKeyValues: z
          .array(z.string())
          .meta({
            description:
              'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        dynamicAssetSelection: z
          .boolean()
          .meta({
            description:
              'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
          })
          .exactOptional(),
        exitCustomEvents: z
          .array(CreativeCustomEventSchema)
          .meta({
            description:
              'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          })
          .exactOptional(),
        fsCommand: FsCommandSchema.exactOptional(),
        htmlCode: z
          .string()
          .meta({
            description:
              'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
          })
          .exactOptional(),
        htmlCodeLocked: z
          .boolean()
          .meta({
            description:
              'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this creative. This is a read-only, auto-generated field. Applicable to all creative types.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
          })
          .exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        latestTraffickedCreativeId: z
          .string()
          .meta({
            description:
              'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        mediaDescription: z
          .string()
          .meta({
            description:
              'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
          })
          .exactOptional(),
        mediaDuration: z
          .float32()
          .meta({
            description:
              'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
          })
          .exactOptional(),
        obaIcon: ObaIconSchema.exactOptional(),
        overrideCss: z
          .string()
          .meta({
            description:
              'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
          })
          .exactOptional(),
        progressOffset: VideoOffsetSchema.exactOptional(),
        redirectUrl: z
          .string()
          .meta({
            description:
              'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
          })
          .exactOptional(),
        renderingId: z
          .string()
          .meta({
            description:
              'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
          })
          .exactOptional(),
        renderingIdDimensionValue: DimensionValueSchema.exactOptional(),
        requiredFlashPluginVersion: z
          .string()
          .meta({
            description:
              'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        requiredFlashVersion: z
          .int32()
          .meta({
            description:
              'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          })
          .exactOptional(),
        size: SizeSchema.exactOptional(),
        skipOffset: VideoOffsetSchema.exactOptional(),
        skippable: z
          .boolean()
          .meta({
            description:
              'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
          })
          .exactOptional(),
        sslCompliant: z
          .boolean()
          .meta({
            description:
              'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
          })
          .exactOptional(),
        sslOverride: z
          .boolean()
          .meta({
            description:
              "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
          })
          .exactOptional(),
        studioAdvertiserId: z
          .string()
          .meta({
            description:
              'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        studioCreativeId: z
          .string()
          .meta({
            description:
              'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        studioTraffickedCreativeId: z
          .string()
          .meta({
            description:
              'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
          })
          .exactOptional(),
        thirdPartyBackupImageImpressionsUrl: z
          .string()
          .meta({
            description:
              'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
          })
          .exactOptional(),
        thirdPartyRichMediaImpressionsUrl: z
          .string()
          .meta({
            description:
              'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
          })
          .exactOptional(),
        thirdPartyUrls: z
          .array(ThirdPartyTrackingUrlSchema)
          .meta({
            description:
              'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
          })
          .exactOptional(),
        timerCustomEvents: z
          .array(CreativeCustomEventSchema)
          .meta({
            description:
              'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
          })
          .exactOptional(),
        totalFileSize: z
          .string()
          .meta({
            description:
              'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({
            description:
              'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
          })
          .exactOptional(),
        universalAdId: UniversalAdIdSchema.exactOptional(),
        version: z
          .int32()
          .meta({
            description:
              'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeSchema),
  putUserprofilesProfileIdCreatives: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/creatives',
      tags: ['creatives'],
      description: 'Updates an existing creative.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description: 'Whether the creative is active. Applicable to all creative types.',
          })
          .exactOptional(),
        adParameters: z
          .string()
          .meta({
            description:
              'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
          })
          .exactOptional(),
        adTagKeys: z
          .array(z.string())
          .meta({
            description:
              'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        additionalSizes: z
          .array(SizeSchema)
          .meta({
            description:
              'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
          })
          .exactOptional(),
        allowScriptAccess: z
          .boolean()
          .meta({
            description:
              'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
          })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({
            description: 'Whether the creative is archived. Applicable to all creative types.',
          })
          .exactOptional(),
        artworkType: z
          .enum([
            'ARTWORK_TYPE_FLASH',
            'ARTWORK_TYPE_HTML5',
            'ARTWORK_TYPE_MIXED',
            'ARTWORK_TYPE_IMAGE',
          ])
          .meta({
            description:
              'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        authoringSource: z
          .enum([
            'CREATIVE_AUTHORING_SOURCE_DCM',
            'CREATIVE_AUTHORING_SOURCE_DBM',
            'CREATIVE_AUTHORING_SOURCE_STUDIO',
            'CREATIVE_AUTHORING_SOURCE_GWD',
            'CREATIVE_AUTHORING_SOURCE_ACS',
          ])
          .meta({
            description:
              'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
          })
          .exactOptional(),
        authoringTool: z
          .enum(['NINJA', 'SWIFFY'])
          .meta({
            description:
              'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
          })
          .exactOptional(),
        autoAdvanceImages: z
          .boolean()
          .meta({
            description:
              'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
          })
          .exactOptional(),
        backgroundColor: z
          .string()
          .meta({
            description:
              'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
          })
          .exactOptional(),
        backupImageClickThroughUrl: CreativeClickThroughUrlSchema.exactOptional(),
        backupImageFeatures: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
          })
          .exactOptional(),
        backupImageReportingLabel: z
          .string()
          .meta({
            description:
              'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
          })
          .exactOptional(),
        backupImageTargetWindow: TargetWindowSchema.exactOptional(),
        clickTags: z
          .array(ClickTagSchema)
          .meta({
            description:
              'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          })
          .exactOptional(),
        commercialId: z
          .string()
          .meta({
            description:
              'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
          })
          .exactOptional(),
        companionCreatives: z
          .array(z.string())
          .meta({
            description:
              'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
          })
          .exactOptional(),
        compatibility: z
          .array(
            z.enum([
              'DISPLAY',
              'DISPLAY_INTERSTITIAL',
              'APP',
              'APP_INTERSTITIAL',
              'IN_STREAM_VIDEO',
              'IN_STREAM_AUDIO',
            ]),
          )
          .meta({
            description:
              'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
          })
          .exactOptional(),
        convertFlashToHtml5: z
          .boolean()
          .meta({
            description:
              "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
          })
          .exactOptional(),
        counterCustomEvents: z
          .array(CreativeCustomEventSchema)
          .meta({
            description:
              'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        creativeAssetSelection: CreativeAssetSelectionSchema.exactOptional(),
        creativeAssets: z
          .array(CreativeAssetSchema)
          .meta({
            description:
              'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
          })
          .exactOptional(),
        creativeFieldAssignments: z
          .array(CreativeFieldAssignmentSchema)
          .meta({
            description:
              'Creative field assignments for this creative. Applicable to all creative types.',
          })
          .exactOptional(),
        customKeyValues: z
          .array(z.string())
          .meta({
            description:
              'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        dynamicAssetSelection: z
          .boolean()
          .meta({
            description:
              'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
          })
          .exactOptional(),
        exitCustomEvents: z
          .array(CreativeCustomEventSchema)
          .meta({
            description:
              'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          })
          .exactOptional(),
        fsCommand: FsCommandSchema.exactOptional(),
        htmlCode: z
          .string()
          .meta({
            description:
              'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
          })
          .exactOptional(),
        htmlCodeLocked: z
          .boolean()
          .meta({
            description:
              'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this creative. This is a read-only, auto-generated field. Applicable to all creative types.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
          })
          .exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        latestTraffickedCreativeId: z
          .string()
          .meta({
            description:
              'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        mediaDescription: z
          .string()
          .meta({
            description:
              'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
          })
          .exactOptional(),
        mediaDuration: z
          .float32()
          .meta({
            description:
              'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
          })
          .exactOptional(),
        obaIcon: ObaIconSchema.exactOptional(),
        overrideCss: z
          .string()
          .meta({
            description:
              'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
          })
          .exactOptional(),
        progressOffset: VideoOffsetSchema.exactOptional(),
        redirectUrl: z
          .string()
          .meta({
            description:
              'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
          })
          .exactOptional(),
        renderingId: z
          .string()
          .meta({
            description:
              'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
          })
          .exactOptional(),
        renderingIdDimensionValue: DimensionValueSchema.exactOptional(),
        requiredFlashPluginVersion: z
          .string()
          .meta({
            description:
              'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        requiredFlashVersion: z
          .int32()
          .meta({
            description:
              'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          })
          .exactOptional(),
        size: SizeSchema.exactOptional(),
        skipOffset: VideoOffsetSchema.exactOptional(),
        skippable: z
          .boolean()
          .meta({
            description:
              'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
          })
          .exactOptional(),
        sslCompliant: z
          .boolean()
          .meta({
            description:
              'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
          })
          .exactOptional(),
        sslOverride: z
          .boolean()
          .meta({
            description:
              "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
          })
          .exactOptional(),
        studioAdvertiserId: z
          .string()
          .meta({
            description:
              'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        studioCreativeId: z
          .string()
          .meta({
            description:
              'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        studioTraffickedCreativeId: z
          .string()
          .meta({
            description:
              'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
          })
          .exactOptional(),
        thirdPartyBackupImageImpressionsUrl: z
          .string()
          .meta({
            description:
              'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
          })
          .exactOptional(),
        thirdPartyRichMediaImpressionsUrl: z
          .string()
          .meta({
            description:
              'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
          })
          .exactOptional(),
        thirdPartyUrls: z
          .array(ThirdPartyTrackingUrlSchema)
          .meta({
            description:
              'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
          })
          .exactOptional(),
        timerCustomEvents: z
          .array(CreativeCustomEventSchema)
          .meta({
            description:
              'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
          })
          .exactOptional(),
        totalFileSize: z
          .string()
          .meta({
            description:
              'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({
            description:
              'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
          })
          .exactOptional(),
        universalAdId: UniversalAdIdSchema.exactOptional(),
        version: z
          .int32()
          .meta({
            description:
              'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeSchema),
  patchUserprofilesProfileIdCreatives: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/creatives',
      tags: ['creatives'],
      description: 'Updates an existing creative. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description: 'Whether the creative is active. Applicable to all creative types.',
          })
          .exactOptional(),
        adParameters: z
          .string()
          .meta({
            description:
              'Ad parameters user for VPAID creative. This is a read-only field. Applicable to the following creative types: all VPAID.',
          })
          .exactOptional(),
        adTagKeys: z
          .array(z.string())
          .meta({
            description:
              'Keywords for a Rich Media creative. Keywords let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use keywords to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        additionalSizes: z
          .array(SizeSchema)
          .meta({
            description:
              'Additional sizes associated with a responsive creative. When inserting or updating a creative either the size ID field or size width and height fields can be used. Applicable to DISPLAY creatives when the primary asset type is HTML_IMAGE.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this creative. This is a required field. Applicable to all creative types.',
          })
          .exactOptional(),
        allowScriptAccess: z
          .boolean()
          .meta({
            description:
              'Whether script access is allowed for this creative. This is a read-only and deprecated field which will automatically be set to true on update. Applicable to the following creative types: FLASH_INPAGE.',
          })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({
            description: 'Whether the creative is archived. Applicable to all creative types.',
          })
          .exactOptional(),
        artworkType: z
          .enum([
            'ARTWORK_TYPE_FLASH',
            'ARTWORK_TYPE_HTML5',
            'ARTWORK_TYPE_MIXED',
            'ARTWORK_TYPE_IMAGE',
          ])
          .meta({
            description:
              'Type of artwork used for the creative. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        authoringSource: z
          .enum([
            'CREATIVE_AUTHORING_SOURCE_DCM',
            'CREATIVE_AUTHORING_SOURCE_DBM',
            'CREATIVE_AUTHORING_SOURCE_STUDIO',
            'CREATIVE_AUTHORING_SOURCE_GWD',
            'CREATIVE_AUTHORING_SOURCE_ACS',
          ])
          .meta({
            description:
              'Source application where creative was authored. Presently, only DBM authored creatives will have this field set. Applicable to all creative types.',
          })
          .exactOptional(),
        authoringTool: z
          .enum(['NINJA', 'SWIFFY'])
          .meta({
            description:
              'Authoring tool for HTML5 banner creatives. This is a read-only field. Applicable to the following creative types: HTML5_BANNER.',
          })
          .exactOptional(),
        autoAdvanceImages: z
          .boolean()
          .meta({
            description:
              'Whether images are automatically advanced for image gallery creatives. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY.',
          })
          .exactOptional(),
        backgroundColor: z
          .string()
          .meta({
            description:
              'The 6-character HTML color code, beginning with #, for the background of the window area where the Flash file is displayed. Default is white. Applicable to the following creative types: FLASH_INPAGE.',
          })
          .exactOptional(),
        backupImageClickThroughUrl: CreativeClickThroughUrlSchema.exactOptional(),
        backupImageFeatures: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              "List of feature dependencies that will cause a backup image to be served if the browser that serves the ad does not support them. Feature dependencies are features that a browser must be able to support in order to render your HTML5 creative asset correctly. This field is initially auto-generated to contain all features detected by Campaign Manager for all the assets of this creative and can then be modified by the client. To reset this field, copy over all the creativeAssets' detected features. Applicable to the following creative types: HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
          })
          .exactOptional(),
        backupImageReportingLabel: z
          .string()
          .meta({
            description:
              'Reporting label used for HTML5 banner backup image. Applicable to the following creative types: DISPLAY when the primary asset type is not HTML_IMAGE.',
          })
          .exactOptional(),
        backupImageTargetWindow: TargetWindowSchema.exactOptional(),
        clickTags: z
          .array(ClickTagSchema)
          .meta({
            description:
              'Click tags of the creative. For DISPLAY, FLASH_INPAGE, and HTML5_BANNER creatives, this is a subset of detected click tags for the assets associated with this creative. After creating a flash asset, detected click tags will be returned in the creativeAssetMetadata. When inserting the creative, populate the creative clickTags field using the creativeAssetMetadata.clickTags field. For DISPLAY_IMAGE_GALLERY creatives, there should be exactly one entry in this list for each image creative asset. A click tag is matched with a corresponding creative asset by matching the clickTag.name field with the creativeAsset.assetIdentifier.name field. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, FLASH_INPAGE, HTML5_BANNER. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          })
          .exactOptional(),
        commercialId: z
          .string()
          .meta({
            description:
              'Industry standard ID assigned to creative for reach and frequency. Applicable to INSTREAM_VIDEO_REDIRECT creatives.',
          })
          .exactOptional(),
        companionCreatives: z
          .array(z.string())
          .meta({
            description:
              'List of companion creatives assigned to an in-Stream video creative. Acceptable values include IDs of existing flash and image creatives. Applicable to the following creative types: all VPAID, all INSTREAM_AUDIO and all INSTREAM_VIDEO with dynamicAssetSelection set to false.',
          })
          .exactOptional(),
        compatibility: z
          .array(
            z.enum([
              'DISPLAY',
              'DISPLAY_INTERSTITIAL',
              'APP',
              'APP_INTERSTITIAL',
              'IN_STREAM_VIDEO',
              'IN_STREAM_AUDIO',
            ]),
          )
          .meta({
            description:
              'Compatibilities associated with this creative. This is a read-only field. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering either on desktop or on mobile devices or in mobile apps for regular or interstitial ads, respectively. APP and APP_INTERSTITIAL are for rendering in mobile apps. Only pre-existing creatives may have these compatibilities since new creatives will either be assigned DISPLAY or DISPLAY_INTERSTITIAL instead. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. IN_STREAM_AUDIO refers to rendering in in-stream audio ads developed with the VAST standard. Applicable to all creative types. Acceptable values are: - "APP" - "APP_INTERSTITIAL" - "IN_STREAM_VIDEO" - "IN_STREAM_AUDIO" - "DISPLAY" - "DISPLAY_INTERSTITIAL" ',
          })
          .exactOptional(),
        convertFlashToHtml5: z
          .boolean()
          .meta({
            description:
              "Whether Flash assets associated with the creative need to be automatically converted to HTML5. This flag is enabled by default and users can choose to disable it if they don't want the system to generate and use HTML5 asset for this creative. Applicable to the following creative type: FLASH_INPAGE. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.",
          })
          .exactOptional(),
        counterCustomEvents: z
          .array(CreativeCustomEventSchema)
          .meta({
            description:
              'List of counter events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        creativeAssetSelection: CreativeAssetSelectionSchema.exactOptional(),
        creativeAssets: z
          .array(CreativeAssetSchema)
          .meta({
            description:
              'Assets associated with a creative. Applicable to all but the following creative types: INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and REDIRECT',
          })
          .exactOptional(),
        creativeFieldAssignments: z
          .array(CreativeFieldAssignmentSchema)
          .meta({
            description:
              'Creative field assignments for this creative. Applicable to all creative types.',
          })
          .exactOptional(),
        customKeyValues: z
          .array(z.string())
          .meta({
            description:
              'Custom key-values for a Rich Media creative. Key-values let you customize the creative settings of a Rich Media ad running on your site without having to contact the advertiser. You can use key-values to dynamically change the look or functionality of a creative. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        dynamicAssetSelection: z
          .boolean()
          .meta({
            description:
              'Set this to true to enable the use of rules to target individual assets in this creative. When set to true creativeAssetSelection must be set. This also controls asset-level companions. When this is true, companion creatives should be assigned to creative assets. Learn more. Applicable to INSTREAM_VIDEO creatives.',
          })
          .exactOptional(),
        exitCustomEvents: z
          .array(CreativeCustomEventSchema)
          .meta({
            description:
              'List of exit events configured for the creative. For DISPLAY and DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags, For DISPLAY, an event is also created from the backupImageReportingLabel. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          })
          .exactOptional(),
        fsCommand: FsCommandSchema.exactOptional(),
        htmlCode: z
          .string()
          .meta({
            description:
              'HTML code for the creative. This is a required field when applicable. This field is ignored if htmlCodeLocked is true. Applicable to the following creative types: all CUSTOM, FLASH_INPAGE, and HTML5_BANNER, and all RICH_MEDIA.',
          })
          .exactOptional(),
        htmlCodeLocked: z
          .boolean()
          .meta({
            description:
              'Whether HTML code is generated by Campaign Manager or manually entered. Set to true to ignore changes to htmlCode. Applicable to the following creative types: FLASH_INPAGE and HTML5_BANNER.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#creative".',
          })
          .exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        latestTraffickedCreativeId: z
          .string()
          .meta({
            description:
              'Latest Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        mediaDescription: z
          .string()
          .meta({
            description:
              'Description of the audio or video ad. Applicable to the following creative types: all INSTREAM_VIDEO, INSTREAM_AUDIO, and all VPAID.',
          })
          .exactOptional(),
        mediaDuration: z
          .float32()
          .meta({
            description:
              'Creative audio or video duration in seconds. This is a read-only field. Applicable to the following creative types: INSTREAM_VIDEO, INSTREAM_AUDIO, all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the creative. This is a required field and must be less than 256 characters long. Applicable to all creative types.',
          })
          .exactOptional(),
        obaIcon: ObaIconSchema.exactOptional(),
        overrideCss: z
          .string()
          .meta({
            description:
              'Override CSS value for rich media creatives. Applicable to the following creative types: all RICH_MEDIA.',
          })
          .exactOptional(),
        progressOffset: VideoOffsetSchema.exactOptional(),
        redirectUrl: z
          .string()
          .meta({
            description:
              'URL of hosted image or hosted video or another ad tag. For INSTREAM_VIDEO_REDIRECT creatives this is the in-stream video redirect URL. The standard for a VAST (Video Ad Serving Template) ad response allows for a redirect link to another VAST 2.0 or 3.0 call. This is a required field when applicable. Applicable to the following creative types: DISPLAY_REDIRECT, INTERNAL_REDIRECT, INTERSTITIAL_INTERNAL_REDIRECT, and INSTREAM_VIDEO_REDIRECT',
          })
          .exactOptional(),
        renderingId: z
          .string()
          .meta({
            description:
              'ID of current rendering version. This is a read-only field. Applicable to all creative types.',
          })
          .exactOptional(),
        renderingIdDimensionValue: DimensionValueSchema.exactOptional(),
        requiredFlashPluginVersion: z
          .string()
          .meta({
            description:
              'The minimum required Flash plugin version for this creative. For example, 11.2.202.235. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        requiredFlashVersion: z
          .int32()
          .meta({
            description:
              'The internal Flash version for this creative as calculated by Studio. This is a read-only field. Applicable to the following creative types: FLASH_INPAGE all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset type is not HTML_IMAGE.',
          })
          .exactOptional(),
        size: SizeSchema.exactOptional(),
        skipOffset: VideoOffsetSchema.exactOptional(),
        skippable: z
          .boolean()
          .meta({
            description:
              'Whether the user can choose to skip the creative. Applicable to the following creative types: all INSTREAM_VIDEO and all VPAID.',
          })
          .exactOptional(),
        sslCompliant: z
          .boolean()
          .meta({
            description:
              'Whether the creative is SSL-compliant. This is a read-only field. Applicable to all creative types.',
          })
          .exactOptional(),
        sslOverride: z
          .boolean()
          .meta({
            description:
              "Whether creative should be treated as SSL compliant even if the system scan shows it's not. Applicable to all creative types.",
          })
          .exactOptional(),
        studioAdvertiserId: z
          .string()
          .meta({
            description:
              'Studio advertiser ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        studioCreativeId: z
          .string()
          .meta({
            description:
              'Studio creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        studioTraffickedCreativeId: z
          .string()
          .meta({
            description:
              'Studio trafficked creative ID associated with rich media and VPAID creatives. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this creative. This field, if left unset, will be auto-generated for both insert and update operations. Applicable to all creative types.',
          })
          .exactOptional(),
        thirdPartyBackupImageImpressionsUrl: z
          .string()
          .meta({
            description:
              'Third-party URL used to record backup image impressions. Applicable to the following creative types: all RICH_MEDIA.',
          })
          .exactOptional(),
        thirdPartyRichMediaImpressionsUrl: z
          .string()
          .meta({
            description:
              'Third-party URL used to record rich media impressions. Applicable to the following creative types: all RICH_MEDIA.',
          })
          .exactOptional(),
        thirdPartyUrls: z
          .array(ThirdPartyTrackingUrlSchema)
          .meta({
            description:
              'Third-party URLs for tracking in-stream creative events. Applicable to the following creative types: all INSTREAM_VIDEO, all INSTREAM_AUDIO, and all VPAID.',
          })
          .exactOptional(),
        timerCustomEvents: z
          .array(CreativeCustomEventSchema)
          .meta({
            description:
              'List of timer events configured for the creative. For DISPLAY_IMAGE_GALLERY creatives, these are read-only and auto-generated from clickTags. Applicable to the following creative types: DISPLAY_IMAGE_GALLERY, all RICH_MEDIA, and all VPAID. Applicable to DISPLAY when the primary asset is not HTML_IMAGE.',
          })
          .exactOptional(),
        totalFileSize: z
          .string()
          .meta({
            description:
              'Combined size of all creative assets. This is a read-only field. Applicable to the following creative types: all RICH_MEDIA, and all VPAID.',
          })
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({
            description:
              'Type of this creative. This is a required field. Applicable to all creative types. *Note:* FLASH_INPAGE, HTML5_BANNER, and IMAGE are only used for existing creatives. New creatives should use DISPLAY as a replacement for these types.',
          })
          .exactOptional(),
        universalAdId: UniversalAdIdSchema.exactOptional(),
        version: z
          .int32()
          .meta({
            description:
              'The version number helps you keep track of multiple versions of your creative in your reports. The version number will always be auto-generated during insert operations to start at 1. For tracking creatives the version cannot be incremented and will always remain at 1. For all other creative types the version can be incremented only by 1 during update operations. In addition, the version will be automatically incremented by 1 when undergoing Rich Media creative merging. Applicable to all creative types.',
          })
          .exactOptional(),
      }),
    )
    .output(CreativeSchema),
  getUserprofilesProfileIdCreativesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/creatives/{id}',
      tags: ['creatives'],
      description: 'Gets one creative by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CreativeSchema),
  postUserprofilesProfileIdCustomEventsBatchinsert: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/customEvents/batchinsert',
      tags: ['customEvents'],
      description: 'Inserts custom events.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customEvents: z
          .array(CustomEventSchema)
          .meta({ description: 'The set of custom events to insert.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#customEventsBatchInsertRequest".',
          })
          .exactOptional(),
      }),
    )
    .output(CustomEventsBatchInsertResponseSchema),
  postUserprofilesProfileIdDimensionvaluesQuery: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/dimensionvalues/query',
      tags: ['dimensionValues'],
      description: 'Retrieves list of report dimension values for a list of filters.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        dimensionName: z
          .string()
          .meta({ description: 'The name of the dimension for which values should be requested.' })
          .exactOptional(),
        endDate: z.iso.date().exactOptional(),
        filters: z
          .array(DimensionFilterSchema)
          .meta({
            description: 'The list of filters by which to filter values. The filters are ANDed.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'The kind of request this is, in this case dfareporting#dimensionValueRequest .',
          })
          .exactOptional(),
        startDate: z.iso.date().exactOptional(),
      }),
    )
    .output(DimensionValueListSchema),
  getUserprofilesProfileIdDirectorySites: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/directorySites',
      tags: ['directorySites'],
      description:
        'Retrieves a list of directory sites, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        acceptsInStreamVideoPlacements: z.stringbool().exactOptional(),
        acceptsInterstitialPlacements: z.stringbool().exactOptional(),
        acceptsPublisherPaidPlacements: z.stringbool().exactOptional(),
        active: z.stringbool().exactOptional(),
        dfpNetworkCode: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(DirectorySitesListResponseSchema),
  postUserprofilesProfileIdDirectorySites: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/directorySites',
      tags: ['directorySites'],
      description: 'Inserts a new directory site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this directory site. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        inpageTagFormats: z
          .array(
            z.enum([
              'STANDARD',
              'IFRAME_JAVASCRIPT_INPAGE',
              'INTERNAL_REDIRECT_INPAGE',
              'JAVASCRIPT_INPAGE',
            ]),
          )
          .meta({
            description:
              'Tag types for regular placements. Acceptable values are: - "STANDARD" - "IFRAME_JAVASCRIPT_INPAGE" - "INTERNAL_REDIRECT_INPAGE" - "JAVASCRIPT_INPAGE" ',
          })
          .exactOptional(),
        interstitialTagFormats: z
          .array(
            z.enum([
              'IFRAME_JAVASCRIPT_INTERSTITIAL',
              'INTERNAL_REDIRECT_INTERSTITIAL',
              'JAVASCRIPT_INTERSTITIAL',
            ]),
          )
          .meta({
            description:
              'Tag types for interstitial placements. Acceptable values are: - "IFRAME_JAVASCRIPT_INTERSTITIAL" - "INTERNAL_REDIRECT_INTERSTITIAL" - "JAVASCRIPT_INTERSTITIAL" ',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#directorySite".',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this directory site.' }).exactOptional(),
        settings: DirectorySiteSettingsSchema.exactOptional(),
        url: z.string().meta({ description: 'URL of this directory site.' }).exactOptional(),
      }),
    )
    .output(DirectorySiteSchema),
  getUserprofilesProfileIdDirectorySitesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/directorySites/{id}',
      tags: ['directorySites'],
      description: 'Gets one directory site by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(DirectorySiteSchema),
  getUserprofilesProfileIdDynamicTargetingKeys: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/dynamicTargetingKeys',
      tags: ['dynamicTargetingKeys'],
      description: 'Retrieves a list of dynamic targeting keys.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        names: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        objectId: z.string().exactOptional(),
        objectType: z
          .enum(['OBJECT_ADVERTISER', 'OBJECT_AD', 'OBJECT_CREATIVE', 'OBJECT_PLACEMENT'])
          .exactOptional(),
      }),
    )
    .output(DynamicTargetingKeysListResponseSchema),
  postUserprofilesProfileIdDynamicTargetingKeys: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/dynamicTargetingKeys',
      tags: ['dynamicTargetingKeys'],
      description:
        "Inserts a new dynamic targeting key. Keys must be created at the advertiser level before being assigned to the advertiser's ads, creatives, or placements. There is a maximum of 1000 keys per advertiser, out of which a maximum of 20 keys can be assigned per ad, creative, or placement.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#dynamicTargetingKey".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this dynamic targeting key. This is a required field. Must be less than 256 characters long and cannot contain commas. All characters are converted to lowercase.',
          })
          .exactOptional(),
        objectId: z
          .string()
          .meta({
            description:
              'ID of the object of this dynamic targeting key. This is a required field.',
          })
          .exactOptional(),
        objectType: z
          .enum(['OBJECT_ADVERTISER', 'OBJECT_AD', 'OBJECT_CREATIVE', 'OBJECT_PLACEMENT'])
          .meta({
            description:
              'Type of the object of this dynamic targeting key. This is a required field.',
          })
          .exactOptional(),
      }),
    )
    .output(DynamicTargetingKeySchema),
  deleteUserprofilesProfileIdDynamicTargetingKeysObjectId: oc
    .route({
      method: 'DELETE',
      path: '/userprofiles/{profileId}/dynamicTargetingKeys/{objectId}',
      tags: ['dynamicTargetingKeys'],
      description: 'Deletes an existing dynamic targeting key.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        objectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        objectType: z.enum([
          'OBJECT_ADVERTISER',
          'OBJECT_AD',
          'OBJECT_CREATIVE',
          'OBJECT_PLACEMENT',
        ]),
      }),
    ),
  getUserprofilesProfileIdEventTags: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/eventTags',
      tags: ['eventTags'],
      description: 'Retrieves a list of event tags, possibly filtered.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        adId: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        campaignId: z.string().exactOptional(),
        definitionsOnly: z.stringbool().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        eventTagTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'IMPRESSION_IMAGE_EVENT_TAG',
                'IMPRESSION_JAVASCRIPT_EVENT_TAG',
                'CLICK_THROUGH_EVENT_TAG',
              ]),
            ),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(EventTagsListResponseSchema),
  postUserprofilesProfileIdEventTags: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/eventTags',
      tags: ['eventTags'],
      description: 'Inserts a new event tag.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this event tag. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
          })
          .exactOptional(),
        campaignIdDimensionValue: DimensionValueSchema.exactOptional(),
        enabledByDefault: z
          .boolean()
          .meta({
            description:
              "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
          })
          .exactOptional(),
        excludeFromAdxRequests: z
          .boolean()
          .meta({
            description:
              'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this event tag. This is a read-only, auto-generated field.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this event tag. This is a required field and must be less than 256 characters long.',
          })
          .exactOptional(),
        siteFilterType: z
          .enum(['WHITELIST', 'BLACKLIST'])
          .meta({
            description:
              'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
          })
          .exactOptional(),
        siteIds: z
          .array(z.string())
          .meta({
            description:
              'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
          })
          .exactOptional(),
        sslCompliant: z
          .boolean()
          .meta({
            description: 'Whether this tag is SSL-compliant or not. This is a read-only field.',
          })
          .exactOptional(),
        status: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({
            description:
              'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        type: z
          .enum([
            'IMPRESSION_IMAGE_EVENT_TAG',
            'IMPRESSION_JAVASCRIPT_EVENT_TAG',
            'CLICK_THROUGH_EVENT_TAG',
          ])
          .meta({
            description:
              'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
          })
          .exactOptional(),
        urlEscapeLevels: z
          .int32()
          .meta({
            description:
              'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
          })
          .exactOptional(),
      }),
    )
    .output(EventTagSchema),
  putUserprofilesProfileIdEventTags: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/eventTags',
      tags: ['eventTags'],
      description: 'Updates an existing event tag.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this event tag. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
          })
          .exactOptional(),
        campaignIdDimensionValue: DimensionValueSchema.exactOptional(),
        enabledByDefault: z
          .boolean()
          .meta({
            description:
              "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
          })
          .exactOptional(),
        excludeFromAdxRequests: z
          .boolean()
          .meta({
            description:
              'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this event tag. This is a read-only, auto-generated field.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this event tag. This is a required field and must be less than 256 characters long.',
          })
          .exactOptional(),
        siteFilterType: z
          .enum(['WHITELIST', 'BLACKLIST'])
          .meta({
            description:
              'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
          })
          .exactOptional(),
        siteIds: z
          .array(z.string())
          .meta({
            description:
              'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
          })
          .exactOptional(),
        sslCompliant: z
          .boolean()
          .meta({
            description: 'Whether this tag is SSL-compliant or not. This is a read-only field.',
          })
          .exactOptional(),
        status: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({
            description:
              'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        type: z
          .enum([
            'IMPRESSION_IMAGE_EVENT_TAG',
            'IMPRESSION_JAVASCRIPT_EVENT_TAG',
            'CLICK_THROUGH_EVENT_TAG',
          ])
          .meta({
            description:
              'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
          })
          .exactOptional(),
        urlEscapeLevels: z
          .int32()
          .meta({
            description:
              'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
          })
          .exactOptional(),
      }),
    )
    .output(EventTagSchema),
  patchUserprofilesProfileIdEventTags: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/eventTags',
      tags: ['eventTags'],
      description: 'Updates an existing event tag. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this event tag. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this event tag. This field or the campaignId field is required on insertion.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Campaign ID of this event tag. This field or the advertiserId field is required on insertion.',
          })
          .exactOptional(),
        campaignIdDimensionValue: DimensionValueSchema.exactOptional(),
        enabledByDefault: z
          .boolean()
          .meta({
            description:
              "Whether this event tag should be automatically enabled for all of the advertiser's campaigns and ads.",
          })
          .exactOptional(),
        excludeFromAdxRequests: z
          .boolean()
          .meta({
            description:
              'Whether to remove this event tag from ads that are trafficked through Display & Video 360 to Ad Exchange. This may be useful if the event tag uses a pixel that is unapproved for Ad Exchange bids on one or more networks, such as the Google Display Network.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#eventTag".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this event tag. This is a required field and must be less than 256 characters long.',
          })
          .exactOptional(),
        siteFilterType: z
          .enum(['WHITELIST', 'BLACKLIST'])
          .meta({
            description:
              'Site filter type for this event tag. If no type is specified then the event tag will be applied to all sites.',
          })
          .exactOptional(),
        siteIds: z
          .array(z.string())
          .meta({
            description:
              'Filter list of site IDs associated with this event tag. The siteFilterType determines whether this is a allowlist or blocklist filter.',
          })
          .exactOptional(),
        sslCompliant: z
          .boolean()
          .meta({
            description: 'Whether this tag is SSL-compliant or not. This is a read-only field.',
          })
          .exactOptional(),
        status: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({
            description:
              'Status of this event tag. Must be ENABLED for this event tag to fire. This is a required field.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this event tag. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        type: z
          .enum([
            'IMPRESSION_IMAGE_EVENT_TAG',
            'IMPRESSION_JAVASCRIPT_EVENT_TAG',
            'CLICK_THROUGH_EVENT_TAG',
          ])
          .meta({
            description:
              'Event tag type. Can be used to specify whether to use a third-party pixel, a third-party JavaScript URL, or a third-party click-through URL for either impression or click tracking. This is a required field.',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Payload URL for this event tag. The URL on a click-through event tag should have a landing page URL appended to the end of it. This field is required on insertion.',
          })
          .exactOptional(),
        urlEscapeLevels: z
          .int32()
          .meta({
            description:
              'Number of times the landing page URL should be URL-escaped before being appended to the click-through event tag URL. Only applies to click-through event tags as specified by the event tag type.',
          })
          .exactOptional(),
      }),
    )
    .output(EventTagSchema),
  getUserprofilesProfileIdEventTagsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/eventTags/{id}',
      tags: ['eventTags'],
      description: 'Gets one event tag by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EventTagSchema),
  deleteUserprofilesProfileIdEventTagsId: oc
    .route({
      method: 'DELETE',
      path: '/userprofiles/{profileId}/eventTags/{id}',
      tags: ['eventTags'],
      description: 'Deletes an existing event tag.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getUserprofilesProfileIdFiles: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/files',
      tags: ['files'],
      description: 'Lists files for a user profile.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        scope: z.enum(['ALL', 'MINE', 'SHARED_WITH_ME']).exactOptional(),
        sortField: z.enum(['ID', 'LAST_MODIFIED_TIME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(FileListSchema),
  getUserprofilesProfileIdFloodlightActivities: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/floodlightActivities',
      tags: ['floodlightActivities'],
      description:
        'Retrieves a list of floodlight activities, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        floodlightActivityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        floodlightActivityGroupName: z.string().exactOptional(),
        floodlightActivityGroupTagString: z.string().exactOptional(),
        floodlightActivityGroupType: z.enum(['COUNTER', 'SALE']).exactOptional(),
        floodlightConfigurationId: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        tagString: z.string().exactOptional(),
      }),
    )
    .output(FloodlightActivitiesListResponseSchema),
  postUserprofilesProfileIdFloodlightActivities: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/floodlightActivities',
      tags: ['floodlightActivities'],
      description: 'Inserts a new floodlight activity.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        attributionEnabled: z
          .boolean()
          .meta({ description: 'Whether the activity is enabled for attribution.' })
          .exactOptional(),
        cacheBustingType: z
          .enum(['JAVASCRIPT', 'ACTIVE_SERVER_PAGE', 'JSP', 'PHP', 'COLD_FUSION'])
          .meta({
            description:
              'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
          })
          .exactOptional(),
        countingMethod: z
          .enum([
            'STANDARD_COUNTING',
            'UNIQUE_COUNTING',
            'SESSION_COUNTING',
            'TRANSACTIONS_COUNTING',
            'ITEMS_SOLD_COUNTING',
          ])
          .meta({
            description:
              'Counting method for conversions for this floodlight activity. This is a required field.',
          })
          .exactOptional(),
        defaultTags: z
          .array(FloodlightActivityDynamicTagSchema)
          .meta({ description: 'Dynamic floodlight tags.' })
          .exactOptional(),
        expectedUrl: z
          .string()
          .meta({
            description:
              'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
          })
          .exactOptional(),
        floodlightActivityGroupId: z
          .string()
          .meta({
            description:
              'Floodlight activity group ID of this floodlight activity. This is a required field.',
          })
          .exactOptional(),
        floodlightActivityGroupName: z
          .string()
          .meta({
            description:
              'Name of the associated floodlight activity group. This is a read-only field.',
          })
          .exactOptional(),
        floodlightActivityGroupTagString: z
          .string()
          .meta({
            description:
              'Tag string of the associated floodlight activity group. This is a read-only field.',
          })
          .exactOptional(),
        floodlightActivityGroupType: z
          .enum(['COUNTER', 'SALE'])
          .meta({
            description:
              'Type of the associated floodlight activity group. This is a read-only field.',
          })
          .exactOptional(),
        floodlightConfigurationId: z
          .string()
          .meta({
            description:
              "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
          })
          .exactOptional(),
        floodlightConfigurationIdDimensionValue: DimensionValueSchema.exactOptional(),
        floodlightTagType: z
          .enum(['IFRAME', 'IMAGE', 'GLOBAL_SITE_TAG'])
          .meta({
            description:
              'The type of Floodlight tag this activity will generate. This is a required field.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this floodlight activity. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({ description: 'General notes or implementation instructions for the tag.' })
          .exactOptional(),
        publisherTags: z
          .array(FloodlightActivityPublisherDynamicTagSchema)
          .meta({ description: 'Publisher dynamic floodlight tags.' })
          .exactOptional(),
        secure: z
          .boolean()
          .meta({ description: 'Whether this tag should use SSL.' })
          .exactOptional(),
        sslCompliant: z
          .boolean()
          .meta({
            description:
              'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
          })
          .exactOptional(),
        sslRequired: z
          .boolean()
          .meta({ description: 'Whether this floodlight activity must be SSL-compliant.' })
          .exactOptional(),
        status: z
          .enum(['ACTIVE', 'ARCHIVED_AND_DISABLED', 'ARCHIVED', 'DISABLED_POLICY'])
          .meta({
            description:
              'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        tagFormat: z
          .enum(['HTML', 'XHTML'])
          .meta({
            description:
              'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
          })
          .exactOptional(),
        tagString: z
          .string()
          .meta({
            description:
              'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
          })
          .exactOptional(),
        userDefinedVariableTypes: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
          })
          .exactOptional(),
      }),
    )
    .output(FloodlightActivitySchema),
  putUserprofilesProfileIdFloodlightActivities: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/floodlightActivities',
      tags: ['floodlightActivities'],
      description: 'Updates an existing floodlight activity.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        attributionEnabled: z
          .boolean()
          .meta({ description: 'Whether the activity is enabled for attribution.' })
          .exactOptional(),
        cacheBustingType: z
          .enum(['JAVASCRIPT', 'ACTIVE_SERVER_PAGE', 'JSP', 'PHP', 'COLD_FUSION'])
          .meta({
            description:
              'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
          })
          .exactOptional(),
        countingMethod: z
          .enum([
            'STANDARD_COUNTING',
            'UNIQUE_COUNTING',
            'SESSION_COUNTING',
            'TRANSACTIONS_COUNTING',
            'ITEMS_SOLD_COUNTING',
          ])
          .meta({
            description:
              'Counting method for conversions for this floodlight activity. This is a required field.',
          })
          .exactOptional(),
        defaultTags: z
          .array(FloodlightActivityDynamicTagSchema)
          .meta({ description: 'Dynamic floodlight tags.' })
          .exactOptional(),
        expectedUrl: z
          .string()
          .meta({
            description:
              'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
          })
          .exactOptional(),
        floodlightActivityGroupId: z
          .string()
          .meta({
            description:
              'Floodlight activity group ID of this floodlight activity. This is a required field.',
          })
          .exactOptional(),
        floodlightActivityGroupName: z
          .string()
          .meta({
            description:
              'Name of the associated floodlight activity group. This is a read-only field.',
          })
          .exactOptional(),
        floodlightActivityGroupTagString: z
          .string()
          .meta({
            description:
              'Tag string of the associated floodlight activity group. This is a read-only field.',
          })
          .exactOptional(),
        floodlightActivityGroupType: z
          .enum(['COUNTER', 'SALE'])
          .meta({
            description:
              'Type of the associated floodlight activity group. This is a read-only field.',
          })
          .exactOptional(),
        floodlightConfigurationId: z
          .string()
          .meta({
            description:
              "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
          })
          .exactOptional(),
        floodlightConfigurationIdDimensionValue: DimensionValueSchema.exactOptional(),
        floodlightTagType: z
          .enum(['IFRAME', 'IMAGE', 'GLOBAL_SITE_TAG'])
          .meta({
            description:
              'The type of Floodlight tag this activity will generate. This is a required field.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this floodlight activity. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({ description: 'General notes or implementation instructions for the tag.' })
          .exactOptional(),
        publisherTags: z
          .array(FloodlightActivityPublisherDynamicTagSchema)
          .meta({ description: 'Publisher dynamic floodlight tags.' })
          .exactOptional(),
        secure: z
          .boolean()
          .meta({ description: 'Whether this tag should use SSL.' })
          .exactOptional(),
        sslCompliant: z
          .boolean()
          .meta({
            description:
              'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
          })
          .exactOptional(),
        sslRequired: z
          .boolean()
          .meta({ description: 'Whether this floodlight activity must be SSL-compliant.' })
          .exactOptional(),
        status: z
          .enum(['ACTIVE', 'ARCHIVED_AND_DISABLED', 'ARCHIVED', 'DISABLED_POLICY'])
          .meta({
            description:
              'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        tagFormat: z
          .enum(['HTML', 'XHTML'])
          .meta({
            description:
              'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
          })
          .exactOptional(),
        tagString: z
          .string()
          .meta({
            description:
              'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
          })
          .exactOptional(),
        userDefinedVariableTypes: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
          })
          .exactOptional(),
      }),
    )
    .output(FloodlightActivitySchema),
  patchUserprofilesProfileIdFloodlightActivities: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/floodlightActivities',
      tags: ['floodlightActivities'],
      description: 'Updates an existing floodlight activity. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this floodlight activity. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              "Advertiser ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's advertiser or the existing activity's advertiser.",
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        attributionEnabled: z
          .boolean()
          .meta({ description: 'Whether the activity is enabled for attribution.' })
          .exactOptional(),
        cacheBustingType: z
          .enum(['JAVASCRIPT', 'ACTIVE_SERVER_PAGE', 'JSP', 'PHP', 'COLD_FUSION'])
          .meta({
            description:
              'Code type used for cache busting in the generated tag. Applicable only when floodlightActivityGroupType is COUNTER and countingMethod is STANDARD_COUNTING or UNIQUE_COUNTING.',
          })
          .exactOptional(),
        countingMethod: z
          .enum([
            'STANDARD_COUNTING',
            'UNIQUE_COUNTING',
            'SESSION_COUNTING',
            'TRANSACTIONS_COUNTING',
            'ITEMS_SOLD_COUNTING',
          ])
          .meta({
            description:
              'Counting method for conversions for this floodlight activity. This is a required field.',
          })
          .exactOptional(),
        defaultTags: z
          .array(FloodlightActivityDynamicTagSchema)
          .meta({ description: 'Dynamic floodlight tags.' })
          .exactOptional(),
        expectedUrl: z
          .string()
          .meta({
            description:
              'URL where this tag will be deployed. If specified, must be less than 256 characters long.',
          })
          .exactOptional(),
        floodlightActivityGroupId: z
          .string()
          .meta({
            description:
              'Floodlight activity group ID of this floodlight activity. This is a required field.',
          })
          .exactOptional(),
        floodlightActivityGroupName: z
          .string()
          .meta({
            description:
              'Name of the associated floodlight activity group. This is a read-only field.',
          })
          .exactOptional(),
        floodlightActivityGroupTagString: z
          .string()
          .meta({
            description:
              'Tag string of the associated floodlight activity group. This is a read-only field.',
          })
          .exactOptional(),
        floodlightActivityGroupType: z
          .enum(['COUNTER', 'SALE'])
          .meta({
            description:
              'Type of the associated floodlight activity group. This is a read-only field.',
          })
          .exactOptional(),
        floodlightConfigurationId: z
          .string()
          .meta({
            description:
              "Floodlight configuration ID of this floodlight activity. If this field is left blank, the value will be copied over either from the activity group's floodlight configuration or from the existing activity's floodlight configuration.",
          })
          .exactOptional(),
        floodlightConfigurationIdDimensionValue: DimensionValueSchema.exactOptional(),
        floodlightTagType: z
          .enum(['IFRAME', 'IMAGE', 'GLOBAL_SITE_TAG'])
          .meta({
            description:
              'The type of Floodlight tag this activity will generate. This is a required field.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivity".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this floodlight activity. This is a required field. Must be less than 129 characters long and cannot contain quotes.',
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({ description: 'General notes or implementation instructions for the tag.' })
          .exactOptional(),
        publisherTags: z
          .array(FloodlightActivityPublisherDynamicTagSchema)
          .meta({ description: 'Publisher dynamic floodlight tags.' })
          .exactOptional(),
        secure: z
          .boolean()
          .meta({ description: 'Whether this tag should use SSL.' })
          .exactOptional(),
        sslCompliant: z
          .boolean()
          .meta({
            description:
              'Whether the floodlight activity is SSL-compliant. This is a read-only field, its value detected by the system from the floodlight tags.',
          })
          .exactOptional(),
        sslRequired: z
          .boolean()
          .meta({ description: 'Whether this floodlight activity must be SSL-compliant.' })
          .exactOptional(),
        status: z
          .enum(['ACTIVE', 'ARCHIVED_AND_DISABLED', 'ARCHIVED', 'DISABLED_POLICY'])
          .meta({
            description:
              'The status of the activity. This can only be set to ACTIVE or ARCHIVED_AND_DISABLED. The ARCHIVED status is no longer supported and cannot be set for Floodlight activities. The DISABLED_POLICY status indicates that a Floodlight activity is violating Google policy. Contact your account manager for more information.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this floodlight activity. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        tagFormat: z
          .enum(['HTML', 'XHTML'])
          .meta({
            description:
              'Tag format type for the floodlight activity. If left blank, the tag format will default to HTML.',
          })
          .exactOptional(),
        tagString: z
          .string()
          .meta({
            description:
              'Value of the cat= parameter in the floodlight tag, which the ad servers use to identify the activity. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activities of the same activity group. This field is read-only after insertion.',
          })
          .exactOptional(),
        userDefinedVariableTypes: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              'List of the user-defined variables used by this conversion tag. These map to the "u[1-100]=" in the tags. Each of these can have a user defined type. Acceptable values are U1 to U100, inclusive. ',
          })
          .exactOptional(),
      }),
    )
    .output(FloodlightActivitySchema),
  postUserprofilesProfileIdFloodlightActivitiesGeneratetag: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/floodlightActivities/generatetag',
      tags: ['floodlightActivities'],
      description: 'Generates a tag for a floodlight activity.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        floodlightActivityId: z.string().exactOptional(),
      }),
    )
    .output(FloodlightActivitiesGenerateTagResponseSchema),
  getUserprofilesProfileIdFloodlightActivitiesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/floodlightActivities/{id}',
      tags: ['floodlightActivities'],
      description: 'Gets one floodlight activity by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(FloodlightActivitySchema),
  deleteUserprofilesProfileIdFloodlightActivitiesId: oc
    .route({
      method: 'DELETE',
      path: '/userprofiles/{profileId}/floodlightActivities/{id}',
      tags: ['floodlightActivities'],
      description: 'Deletes an existing floodlight activity.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getUserprofilesProfileIdFloodlightActivityGroups: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/floodlightActivityGroups',
      tags: ['floodlightActivityGroups'],
      description:
        'Retrieves a list of floodlight activity groups, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        floodlightConfigurationId: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        type: z.enum(['COUNTER', 'SALE']).exactOptional(),
      }),
    )
    .output(FloodlightActivityGroupsListResponseSchema),
  postUserprofilesProfileIdFloodlightActivityGroups: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/floodlightActivityGroups',
      tags: ['floodlightActivityGroups'],
      description: 'Inserts a new floodlight activity group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        floodlightConfigurationId: z
          .string()
          .meta({
            description:
              'Floodlight configuration ID of this floodlight activity group. This is a required field.',
          })
          .exactOptional(),
        floodlightConfigurationIdDimensionValue: DimensionValueSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this floodlight activity group. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        tagString: z
          .string()
          .meta({
            description:
              'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
          })
          .exactOptional(),
        type: z
          .enum(['COUNTER', 'SALE'])
          .meta({
            description:
              'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
      }),
    )
    .output(FloodlightActivityGroupSchema),
  putUserprofilesProfileIdFloodlightActivityGroups: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/floodlightActivityGroups',
      tags: ['floodlightActivityGroups'],
      description: 'Updates an existing floodlight activity group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        floodlightConfigurationId: z
          .string()
          .meta({
            description:
              'Floodlight configuration ID of this floodlight activity group. This is a required field.',
          })
          .exactOptional(),
        floodlightConfigurationIdDimensionValue: DimensionValueSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this floodlight activity group. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        tagString: z
          .string()
          .meta({
            description:
              'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
          })
          .exactOptional(),
        type: z
          .enum(['COUNTER', 'SALE'])
          .meta({
            description:
              'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
      }),
    )
    .output(FloodlightActivityGroupSchema),
  patchUserprofilesProfileIdFloodlightActivityGroups: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/floodlightActivityGroups',
      tags: ['floodlightActivityGroups'],
      description:
        'Updates an existing floodlight activity group. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this floodlight activity group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              "Advertiser ID of this floodlight activity group. If this field is left blank, the value will be copied over either from the floodlight configuration's advertiser or from the existing activity group's advertiser.",
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        floodlightConfigurationId: z
          .string()
          .meta({
            description:
              'Floodlight configuration ID of this floodlight activity group. This is a required field.',
          })
          .exactOptional(),
        floodlightConfigurationIdDimensionValue: DimensionValueSchema.exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightActivityGroup".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this floodlight activity group. This is a required field. Must be less than 65 characters long and cannot contain quotes.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this floodlight activity group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        tagString: z
          .string()
          .meta({
            description:
              'Value of the type= parameter in the floodlight tag, which the ad servers use to identify the activity group that the activity belongs to. This is optional: if empty, a new tag string will be generated for you. This string must be 1 to 8 characters long, with valid characters being a-z0-9[ _ ]. This tag string must also be unique among activity groups of the same floodlight configuration. This field is read-only after insertion.',
          })
          .exactOptional(),
        type: z
          .enum(['COUNTER', 'SALE'])
          .meta({
            description:
              'Type of the floodlight activity group. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
      }),
    )
    .output(FloodlightActivityGroupSchema),
  getUserprofilesProfileIdFloodlightActivityGroupsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/floodlightActivityGroups/{id}',
      tags: ['floodlightActivityGroups'],
      description: 'Gets one floodlight activity group by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(FloodlightActivityGroupSchema),
  getUserprofilesProfileIdFloodlightConfigurations: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/floodlightConfigurations',
      tags: ['floodlightConfigurations'],
      description: 'Retrieves a list of floodlight configurations, possibly filtered.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(FloodlightConfigurationsListResponseSchema),
  putUserprofilesProfileIdFloodlightConfigurations: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/floodlightConfigurations',
      tags: ['floodlightConfigurations'],
      description: 'Updates an existing floodlight configuration.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this floodlight configuration. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description: 'Advertiser ID of the parent advertiser of this floodlight configuration.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        analyticsDataSharingEnabled: z
          .boolean()
          .meta({ description: 'Whether advertiser data is shared with Google Analytics.' })
          .exactOptional(),
        customViewabilityMetric: CustomViewabilityMetricSchema.exactOptional(),
        exposureToConversionEnabled: z
          .boolean()
          .meta({
            description:
              'Whether the exposure-to-conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
          })
          .exactOptional(),
        firstDayOfWeek: z
          .enum(['MONDAY', 'SUNDAY'])
          .meta({
            description:
              'Day that will be counted as the first day of the week in reports. This is a required field.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this floodlight configuration. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        inAppAttributionTrackingEnabled: z
          .boolean()
          .meta({ description: 'Whether in-app attribution tracking is enabled.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfiguration".',
          })
          .exactOptional(),
        lookbackConfiguration: LookbackConfigurationSchema.exactOptional(),
        naturalSearchConversionAttributionOption: z
          .enum([
            'EXCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
            'INCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
            'INCLUDE_NATURAL_SEARCH_TIERED_CONVERSION_ATTRIBUTION',
          ])
          .meta({ description: 'Types of attribution options for natural search conversions.' })
          .exactOptional(),
        omnitureSettings: OmnitureSettingsSchema.exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this floodlight configuration. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        tagSettings: TagSettingsSchema.exactOptional(),
        thirdPartyAuthenticationTokens: z
          .array(ThirdPartyAuthenticationTokenSchema)
          .meta({
            description:
              'List of third-party authentication tokens enabled for this configuration.',
          })
          .exactOptional(),
        userDefinedVariableConfigurations: z
          .array(UserDefinedVariableConfigurationSchema)
          .meta({ description: 'List of user defined variables enabled for this configuration.' })
          .exactOptional(),
      }),
    )
    .output(FloodlightConfigurationSchema),
  patchUserprofilesProfileIdFloodlightConfigurations: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/floodlightConfigurations',
      tags: ['floodlightConfigurations'],
      description:
        'Updates an existing floodlight configuration. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this floodlight configuration. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description: 'Advertiser ID of the parent advertiser of this floodlight configuration.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        analyticsDataSharingEnabled: z
          .boolean()
          .meta({ description: 'Whether advertiser data is shared with Google Analytics.' })
          .exactOptional(),
        customViewabilityMetric: CustomViewabilityMetricSchema.exactOptional(),
        exposureToConversionEnabled: z
          .boolean()
          .meta({
            description:
              'Whether the exposure-to-conversion report is enabled. This report shows detailed pathway information on up to 10 of the most recent ad exposures seen by a user before converting.',
          })
          .exactOptional(),
        firstDayOfWeek: z
          .enum(['MONDAY', 'SUNDAY'])
          .meta({
            description:
              'Day that will be counted as the first day of the week in reports. This is a required field.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        inAppAttributionTrackingEnabled: z
          .boolean()
          .meta({ description: 'Whether in-app attribution tracking is enabled.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#floodlightConfiguration".',
          })
          .exactOptional(),
        lookbackConfiguration: LookbackConfigurationSchema.exactOptional(),
        naturalSearchConversionAttributionOption: z
          .enum([
            'EXCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
            'INCLUDE_NATURAL_SEARCH_CONVERSION_ATTRIBUTION',
            'INCLUDE_NATURAL_SEARCH_TIERED_CONVERSION_ATTRIBUTION',
          ])
          .meta({ description: 'Types of attribution options for natural search conversions.' })
          .exactOptional(),
        omnitureSettings: OmnitureSettingsSchema.exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this floodlight configuration. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        tagSettings: TagSettingsSchema.exactOptional(),
        thirdPartyAuthenticationTokens: z
          .array(ThirdPartyAuthenticationTokenSchema)
          .meta({
            description:
              'List of third-party authentication tokens enabled for this configuration.',
          })
          .exactOptional(),
        userDefinedVariableConfigurations: z
          .array(UserDefinedVariableConfigurationSchema)
          .meta({ description: 'List of user defined variables enabled for this configuration.' })
          .exactOptional(),
      }),
    )
    .output(FloodlightConfigurationSchema),
  getUserprofilesProfileIdFloodlightConfigurationsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/floodlightConfigurations/{id}',
      tags: ['floodlightConfigurations'],
      description: 'Gets one floodlight configuration by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(FloodlightConfigurationSchema),
  getUserprofilesProfileIdLanguages: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/languages',
      tags: ['languages'],
      description: 'Retrieves a list of languages.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(LanguagesListResponseSchema),
  getUserprofilesProfileIdMetros: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/metros',
      tags: ['metros'],
      description: 'Retrieves a list of metros.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(MetrosListResponseSchema),
  getUserprofilesProfileIdMobileApps: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/mobileApps',
      tags: ['mobileApps'],
      description: 'Retrieves list of available mobile apps.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        directories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
      }),
    )
    .output(MobileAppsListResponseSchema),
  getUserprofilesProfileIdMobileAppsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/mobileApps/{id}',
      tags: ['mobileApps'],
      description: 'Gets one mobile app by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(MobileAppSchema),
  getUserprofilesProfileIdMobileCarriers: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/mobileCarriers',
      tags: ['mobileCarriers'],
      description: 'Retrieves a list of mobile carriers.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(MobileCarriersListResponseSchema),
  getUserprofilesProfileIdMobileCarriersId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/mobileCarriers/{id}',
      tags: ['mobileCarriers'],
      description: 'Gets one mobile carrier by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(MobileCarrierSchema),
  getUserprofilesProfileIdOperatingSystemVersions: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/operatingSystemVersions',
      tags: ['operatingSystemVersions'],
      description: 'Retrieves a list of operating system versions.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperatingSystemVersionsListResponseSchema),
  getUserprofilesProfileIdOperatingSystemVersionsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/operatingSystemVersions/{id}',
      tags: ['operatingSystemVersions'],
      description: 'Gets one operating system version by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperatingSystemVersionSchema),
  getUserprofilesProfileIdOperatingSystems: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/operatingSystems',
      tags: ['operatingSystems'],
      description: 'Retrieves a list of operating systems.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperatingSystemsListResponseSchema),
  getUserprofilesProfileIdOperatingSystemsDartId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/operatingSystems/{dartId}',
      tags: ['operatingSystems'],
      description: 'Gets one operating system by DART ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        dartId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperatingSystemSchema),
  getUserprofilesProfileIdPlacementGroups: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/placementGroups',
      tags: ['placementGroups'],
      description:
        'Retrieves a list of placement groups, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        archived: z.stringbool().exactOptional(),
        campaignIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        contentCategoryIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        directorySiteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxEndDate: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(800),
          )
          .exactOptional(),
        maxStartDate: z.string().exactOptional(),
        minEndDate: z.string().exactOptional(),
        minStartDate: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        placementGroupType: z.enum(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK']).exactOptional(),
        placementStrategyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pricingTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'PRICING_TYPE_CPM',
                'PRICING_TYPE_CPC',
                'PRICING_TYPE_CPA',
                'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
                'PRICING_TYPE_FLAT_RATE_CLICKS',
                'PRICING_TYPE_CPM_ACTIVEVIEW',
              ]),
            ),
          )
          .exactOptional(),
        searchString: z.string().exactOptional(),
        siteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(PlacementGroupsListResponseSchema),
  postUserprofilesProfileIdPlacementGroups: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/placementGroups',
      tags: ['placementGroups'],
      description: 'Inserts a new placement group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this placement group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this placement group. This is a required field on insertion.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this placement group is archived.' })
          .exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Campaign ID of this placement group. This field is required on insertion.',
          })
          .exactOptional(),
        campaignIdDimensionValue: DimensionValueSchema.exactOptional(),
        childPlacementIds: z
          .array(z.string())
          .meta({
            description:
              'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({ description: 'Comments for this placement group.' })
          .exactOptional(),
        contentCategoryId: z
          .string()
          .meta({ description: 'ID of the content category assigned to this placement group.' })
          .exactOptional(),
        createInfo: LastModifiedInfoSchema.exactOptional(),
        directorySiteId: z
          .string()
          .meta({
            description:
              'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        directorySiteIdDimensionValue: DimensionValueSchema.exactOptional(),
        externalId: z
          .string()
          .meta({ description: 'External ID for this placement.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this placement group. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
          })
          .exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this placement group. This is a required field and must be less than 256 characters long.',
          })
          .exactOptional(),
        placementGroupType: z
          .enum(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK'])
          .meta({
            description:
              'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
          })
          .exactOptional(),
        placementStrategyId: z
          .string()
          .meta({ description: 'ID of the placement strategy assigned to this placement group.' })
          .exactOptional(),
        pricingSchedule: PricingScheduleSchema.exactOptional(),
        primaryPlacementId: z
          .string()
          .meta({
            description:
              'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
          })
          .exactOptional(),
        primaryPlacementIdDimensionValue: DimensionValueSchema.exactOptional(),
        siteId: z
          .string()
          .meta({
            description:
              'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        siteIdDimensionValue: DimensionValueSchema.exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
      }),
    )
    .output(PlacementGroupSchema),
  putUserprofilesProfileIdPlacementGroups: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/placementGroups',
      tags: ['placementGroups'],
      description: 'Updates an existing placement group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this placement group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this placement group. This is a required field on insertion.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this placement group is archived.' })
          .exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Campaign ID of this placement group. This field is required on insertion.',
          })
          .exactOptional(),
        campaignIdDimensionValue: DimensionValueSchema.exactOptional(),
        childPlacementIds: z
          .array(z.string())
          .meta({
            description:
              'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({ description: 'Comments for this placement group.' })
          .exactOptional(),
        contentCategoryId: z
          .string()
          .meta({ description: 'ID of the content category assigned to this placement group.' })
          .exactOptional(),
        createInfo: LastModifiedInfoSchema.exactOptional(),
        directorySiteId: z
          .string()
          .meta({
            description:
              'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        directorySiteIdDimensionValue: DimensionValueSchema.exactOptional(),
        externalId: z
          .string()
          .meta({ description: 'External ID for this placement.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this placement group. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
          })
          .exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this placement group. This is a required field and must be less than 256 characters long.',
          })
          .exactOptional(),
        placementGroupType: z
          .enum(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK'])
          .meta({
            description:
              'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
          })
          .exactOptional(),
        placementStrategyId: z
          .string()
          .meta({ description: 'ID of the placement strategy assigned to this placement group.' })
          .exactOptional(),
        pricingSchedule: PricingScheduleSchema.exactOptional(),
        primaryPlacementId: z
          .string()
          .meta({
            description:
              'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
          })
          .exactOptional(),
        primaryPlacementIdDimensionValue: DimensionValueSchema.exactOptional(),
        siteId: z
          .string()
          .meta({
            description:
              'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        siteIdDimensionValue: DimensionValueSchema.exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
      }),
    )
    .output(PlacementGroupSchema),
  patchUserprofilesProfileIdPlacementGroups: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/placementGroups',
      tags: ['placementGroups'],
      description: 'Updates an existing placement group. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this placement group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this placement group. This is a required field on insertion.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this placement group is archived.' })
          .exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Campaign ID of this placement group. This field is required on insertion.',
          })
          .exactOptional(),
        campaignIdDimensionValue: DimensionValueSchema.exactOptional(),
        childPlacementIds: z
          .array(z.string())
          .meta({
            description:
              'IDs of placements which are assigned to this placement group. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        comment: z
          .string()
          .meta({ description: 'Comments for this placement group.' })
          .exactOptional(),
        contentCategoryId: z
          .string()
          .meta({ description: 'ID of the content category assigned to this placement group.' })
          .exactOptional(),
        createInfo: LastModifiedInfoSchema.exactOptional(),
        directorySiteId: z
          .string()
          .meta({
            description:
              'Directory site ID associated with this placement group. On insert, you must set either this field or the site_id field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        directorySiteIdDimensionValue: DimensionValueSchema.exactOptional(),
        externalId: z
          .string()
          .meta({ description: 'External ID for this placement.' })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementGroup".',
          })
          .exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this placement group. This is a required field and must be less than 256 characters long.',
          })
          .exactOptional(),
        placementGroupType: z
          .enum(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK'])
          .meta({
            description:
              'Type of this placement group. A package is a simple group of placements that acts as a single pricing point for a group of tags. A roadblock is a group of placements that not only acts as a single pricing point, but also assumes that all the tags in it will be served at the same time. A roadblock requires one of its assigned placements to be marked as primary for reporting. This field is required on insertion.',
          })
          .exactOptional(),
        placementStrategyId: z
          .string()
          .meta({ description: 'ID of the placement strategy assigned to this placement group.' })
          .exactOptional(),
        pricingSchedule: PricingScheduleSchema.exactOptional(),
        primaryPlacementId: z
          .string()
          .meta({
            description:
              'ID of the primary placement, used to calculate the media cost of a roadblock (placement group). Modifying this field will automatically modify the primary field on all affected roadblock child placements.',
          })
          .exactOptional(),
        primaryPlacementIdDimensionValue: DimensionValueSchema.exactOptional(),
        siteId: z
          .string()
          .meta({
            description:
              'Site ID associated with this placement group. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement group. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        siteIdDimensionValue: DimensionValueSchema.exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this placement group. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
      }),
    )
    .output(PlacementGroupSchema),
  getUserprofilesProfileIdPlacementGroupsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/placementGroups/{id}',
      tags: ['placementGroups'],
      description: 'Gets one placement group by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PlacementGroupSchema),
  getUserprofilesProfileIdPlacementStrategies: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/placementStrategies',
      tags: ['placementStrategies'],
      description:
        'Retrieves a list of placement strategies, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(PlacementStrategiesListResponseSchema),
  postUserprofilesProfileIdPlacementStrategies: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/placementStrategies',
      tags: ['placementStrategies'],
      description: 'Inserts a new placement strategy.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this placement strategy.This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this placement strategy. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
          })
          .exactOptional(),
      }),
    )
    .output(PlacementStrategySchema),
  putUserprofilesProfileIdPlacementStrategies: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/placementStrategies',
      tags: ['placementStrategies'],
      description: 'Updates an existing placement strategy.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this placement strategy.This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this placement strategy. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
          })
          .exactOptional(),
      }),
    )
    .output(PlacementStrategySchema),
  patchUserprofilesProfileIdPlacementStrategies: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/placementStrategies',
      tags: ['placementStrategies'],
      description: 'Updates an existing placement strategy. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this placement strategy.This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placementStrategy".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this placement strategy. This is a required field. It must be less than 256 characters long and unique among placement strategies of the same account.',
          })
          .exactOptional(),
      }),
    )
    .output(PlacementStrategySchema),
  getUserprofilesProfileIdPlacementStrategiesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/placementStrategies/{id}',
      tags: ['placementStrategies'],
      description: 'Gets one placement strategy by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PlacementStrategySchema),
  deleteUserprofilesProfileIdPlacementStrategiesId: oc
    .route({
      method: 'DELETE',
      path: '/userprofiles/{profileId}/placementStrategies/{id}',
      tags: ['placementStrategies'],
      description: 'Deletes an existing placement strategy.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getUserprofilesProfileIdPlacements: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/placements',
      tags: ['placements'],
      description:
        'Retrieves a list of placements, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        archived: z.stringbool().exactOptional(),
        campaignIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        compatibilities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'DISPLAY',
                'DISPLAY_INTERSTITIAL',
                'APP',
                'APP_INTERSTITIAL',
                'IN_STREAM_VIDEO',
                'IN_STREAM_AUDIO',
              ]),
            ),
          )
          .exactOptional(),
        contentCategoryIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        directorySiteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        groupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxEndDate: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        maxStartDate: z.string().exactOptional(),
        minEndDate: z.string().exactOptional(),
        minStartDate: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        paymentSource: z
          .enum(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID'])
          .exactOptional(),
        placementStrategyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pricingTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'PRICING_TYPE_CPM',
                'PRICING_TYPE_CPC',
                'PRICING_TYPE_CPA',
                'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
                'PRICING_TYPE_FLAT_RATE_CLICKS',
                'PRICING_TYPE_CPM_ACTIVEVIEW',
              ]),
            ),
          )
          .exactOptional(),
        searchString: z.string().exactOptional(),
        siteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sizeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(PlacementsListResponseSchema),
  postUserprofilesProfileIdPlacements: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/placements',
      tags: ['placements'],
      description: 'Inserts a new placement.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({ description: 'Account ID of this placement. This field can be left blank.' })
          .exactOptional(),
        adBlockingOptOut: z
          .boolean()
          .meta({
            description:
              'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
          })
          .exactOptional(),
        additionalSizes: z
          .array(SizeSchema)
          .meta({
            description:
              'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({ description: 'Advertiser ID of this placement. This field can be left blank.' })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this placement is archived.' })
          .exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Campaign ID of this placement. This field is a required field on insertion.',
          })
          .exactOptional(),
        campaignIdDimensionValue: DimensionValueSchema.exactOptional(),
        comment: z.string().meta({ description: 'Comments for this placement.' }).exactOptional(),
        compatibility: z
          .enum([
            'DISPLAY',
            'DISPLAY_INTERSTITIAL',
            'APP',
            'APP_INTERSTITIAL',
            'IN_STREAM_VIDEO',
            'IN_STREAM_AUDIO',
          ])
          .meta({
            description:
              'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
          })
          .exactOptional(),
        contentCategoryId: z
          .string()
          .meta({ description: 'ID of the content category assigned to this placement.' })
          .exactOptional(),
        createInfo: LastModifiedInfoSchema.exactOptional(),
        directorySiteId: z
          .string()
          .meta({
            description:
              'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        directorySiteIdDimensionValue: DimensionValueSchema.exactOptional(),
        externalId: z
          .string()
          .meta({ description: 'External ID for this placement.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this placement. This is a read-only, auto-generated field.' })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        keyName: z
          .string()
          .meta({
            description: 'Key name of this placement. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
          })
          .exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        lookbackConfiguration: LookbackConfigurationSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
          })
          .exactOptional(),
        paymentApproved: z
          .boolean()
          .meta({
            description:
              'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
          })
          .exactOptional(),
        paymentSource: z
          .enum(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID'])
          .meta({
            description:
              'Payment source for this placement. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        placementGroupId: z
          .string()
          .meta({ description: "ID of this placement's group, if applicable." })
          .exactOptional(),
        placementGroupIdDimensionValue: DimensionValueSchema.exactOptional(),
        placementStrategyId: z
          .string()
          .meta({ description: 'ID of the placement strategy assigned to this placement.' })
          .exactOptional(),
        pricingSchedule: PricingScheduleSchema.exactOptional(),
        primary: z
          .boolean()
          .meta({
            description:
              "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
          })
          .exactOptional(),
        publisherUpdateInfo: LastModifiedInfoSchema.exactOptional(),
        siteId: z
          .string()
          .meta({
            description:
              'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        siteIdDimensionValue: DimensionValueSchema.exactOptional(),
        size: SizeSchema.exactOptional(),
        sslRequired: z
          .boolean()
          .meta({
            description: 'Whether creatives assigned to this placement must be SSL-compliant.',
          })
          .exactOptional(),
        status: z
          .enum([
            'PENDING_REVIEW',
            'PAYMENT_ACCEPTED',
            'PAYMENT_REJECTED',
            'ACKNOWLEDGE_REJECTION',
            'ACKNOWLEDGE_ACCEPTANCE',
            'DRAFT',
          ])
          .meta({ description: 'Third-party placement status.' })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({ description: 'Subaccount ID of this placement. This field can be left blank.' })
          .exactOptional(),
        tagFormats: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
          })
          .exactOptional(),
        tagSetting: TagSettingSchema.exactOptional(),
        videoActiveViewOptOut: z
          .boolean()
          .meta({
            description:
              'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
          })
          .exactOptional(),
        videoSettings: VideoSettingsSchema.exactOptional(),
        vpaidAdapterChoice: z
          .enum(['DEFAULT', 'FLASH', 'HTML5', 'BOTH'])
          .meta({
            description:
              'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
          })
          .exactOptional(),
      }),
    )
    .output(PlacementSchema),
  putUserprofilesProfileIdPlacements: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/placements',
      tags: ['placements'],
      description: 'Updates an existing placement.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({ description: 'Account ID of this placement. This field can be left blank.' })
          .exactOptional(),
        adBlockingOptOut: z
          .boolean()
          .meta({
            description:
              'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
          })
          .exactOptional(),
        additionalSizes: z
          .array(SizeSchema)
          .meta({
            description:
              'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({ description: 'Advertiser ID of this placement. This field can be left blank.' })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this placement is archived.' })
          .exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Campaign ID of this placement. This field is a required field on insertion.',
          })
          .exactOptional(),
        campaignIdDimensionValue: DimensionValueSchema.exactOptional(),
        comment: z.string().meta({ description: 'Comments for this placement.' }).exactOptional(),
        compatibility: z
          .enum([
            'DISPLAY',
            'DISPLAY_INTERSTITIAL',
            'APP',
            'APP_INTERSTITIAL',
            'IN_STREAM_VIDEO',
            'IN_STREAM_AUDIO',
          ])
          .meta({
            description:
              'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
          })
          .exactOptional(),
        contentCategoryId: z
          .string()
          .meta({ description: 'ID of the content category assigned to this placement.' })
          .exactOptional(),
        createInfo: LastModifiedInfoSchema.exactOptional(),
        directorySiteId: z
          .string()
          .meta({
            description:
              'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        directorySiteIdDimensionValue: DimensionValueSchema.exactOptional(),
        externalId: z
          .string()
          .meta({ description: 'External ID for this placement.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this placement. This is a read-only, auto-generated field.' })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        keyName: z
          .string()
          .meta({
            description: 'Key name of this placement. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
          })
          .exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        lookbackConfiguration: LookbackConfigurationSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
          })
          .exactOptional(),
        paymentApproved: z
          .boolean()
          .meta({
            description:
              'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
          })
          .exactOptional(),
        paymentSource: z
          .enum(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID'])
          .meta({
            description:
              'Payment source for this placement. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        placementGroupId: z
          .string()
          .meta({ description: "ID of this placement's group, if applicable." })
          .exactOptional(),
        placementGroupIdDimensionValue: DimensionValueSchema.exactOptional(),
        placementStrategyId: z
          .string()
          .meta({ description: 'ID of the placement strategy assigned to this placement.' })
          .exactOptional(),
        pricingSchedule: PricingScheduleSchema.exactOptional(),
        primary: z
          .boolean()
          .meta({
            description:
              "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
          })
          .exactOptional(),
        publisherUpdateInfo: LastModifiedInfoSchema.exactOptional(),
        siteId: z
          .string()
          .meta({
            description:
              'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        siteIdDimensionValue: DimensionValueSchema.exactOptional(),
        size: SizeSchema.exactOptional(),
        sslRequired: z
          .boolean()
          .meta({
            description: 'Whether creatives assigned to this placement must be SSL-compliant.',
          })
          .exactOptional(),
        status: z
          .enum([
            'PENDING_REVIEW',
            'PAYMENT_ACCEPTED',
            'PAYMENT_REJECTED',
            'ACKNOWLEDGE_REJECTION',
            'ACKNOWLEDGE_ACCEPTANCE',
            'DRAFT',
          ])
          .meta({ description: 'Third-party placement status.' })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({ description: 'Subaccount ID of this placement. This field can be left blank.' })
          .exactOptional(),
        tagFormats: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
          })
          .exactOptional(),
        tagSetting: TagSettingSchema.exactOptional(),
        videoActiveViewOptOut: z
          .boolean()
          .meta({
            description:
              'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
          })
          .exactOptional(),
        videoSettings: VideoSettingsSchema.exactOptional(),
        vpaidAdapterChoice: z
          .enum(['DEFAULT', 'FLASH', 'HTML5', 'BOTH'])
          .meta({
            description:
              'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
          })
          .exactOptional(),
      }),
    )
    .output(PlacementSchema),
  patchUserprofilesProfileIdPlacements: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/placements',
      tags: ['placements'],
      description: 'Updates an existing placement. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({ description: 'Account ID of this placement. This field can be left blank.' })
          .exactOptional(),
        adBlockingOptOut: z
          .boolean()
          .meta({
            description:
              'Whether this placement opts out of ad blocking. When true, ad blocking is disabled for this placement. When false, the campaign and site settings take effect.',
          })
          .exactOptional(),
        additionalSizes: z
          .array(SizeSchema)
          .meta({
            description:
              'Additional sizes associated with this placement. When inserting or updating a placement, only the size ID field is used.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({ description: 'Advertiser ID of this placement. This field can be left blank.' })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Whether this placement is archived.' })
          .exactOptional(),
        campaignId: z
          .string()
          .meta({
            description:
              'Campaign ID of this placement. This field is a required field on insertion.',
          })
          .exactOptional(),
        campaignIdDimensionValue: DimensionValueSchema.exactOptional(),
        comment: z.string().meta({ description: 'Comments for this placement.' }).exactOptional(),
        compatibility: z
          .enum([
            'DISPLAY',
            'DISPLAY_INTERSTITIAL',
            'APP',
            'APP_INTERSTITIAL',
            'IN_STREAM_VIDEO',
            'IN_STREAM_AUDIO',
          ])
          .meta({
            description:
              'Placement compatibility. DISPLAY and DISPLAY_INTERSTITIAL refer to rendering on desktop, on mobile devices or in mobile apps for regular or interstitial ads respectively. APP and APP_INTERSTITIAL are no longer allowed for new placement insertions. Instead, use DISPLAY or DISPLAY_INTERSTITIAL. IN_STREAM_VIDEO refers to rendering in in-stream video ads developed with the VAST standard. This field is required on insertion.',
          })
          .exactOptional(),
        contentCategoryId: z
          .string()
          .meta({ description: 'ID of the content category assigned to this placement.' })
          .exactOptional(),
        createInfo: LastModifiedInfoSchema.exactOptional(),
        directorySiteId: z
          .string()
          .meta({
            description:
              'Directory site ID of this placement. On insert, you must set either this field or the siteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        directorySiteIdDimensionValue: DimensionValueSchema.exactOptional(),
        externalId: z
          .string()
          .meta({ description: 'External ID for this placement.' })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        keyName: z
          .string()
          .meta({
            description: 'Key name of this placement. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#placement".',
          })
          .exactOptional(),
        lastModifiedInfo: LastModifiedInfoSchema.exactOptional(),
        lookbackConfiguration: LookbackConfigurationSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this placement.This is a required field and must be less than or equal to 512 characters long.',
          })
          .exactOptional(),
        paymentApproved: z
          .boolean()
          .meta({
            description:
              'Whether payment was approved for this placement. This is a read-only field relevant only to publisher-paid placements.',
          })
          .exactOptional(),
        paymentSource: z
          .enum(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID'])
          .meta({
            description:
              'Payment source for this placement. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        placementGroupId: z
          .string()
          .meta({ description: "ID of this placement's group, if applicable." })
          .exactOptional(),
        placementGroupIdDimensionValue: DimensionValueSchema.exactOptional(),
        placementStrategyId: z
          .string()
          .meta({ description: 'ID of the placement strategy assigned to this placement.' })
          .exactOptional(),
        pricingSchedule: PricingScheduleSchema.exactOptional(),
        primary: z
          .boolean()
          .meta({
            description:
              "Whether this placement is the primary placement of a roadblock (placement group). You cannot change this field from true to false. Setting this field to true will automatically set the primary field on the original primary placement of the roadblock to false, and it will automatically set the roadblock's primaryPlacementId field to the ID of this placement.",
          })
          .exactOptional(),
        publisherUpdateInfo: LastModifiedInfoSchema.exactOptional(),
        siteId: z
          .string()
          .meta({
            description:
              'Site ID associated with this placement. On insert, you must set either this field or the directorySiteId field to specify the site associated with this placement. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        siteIdDimensionValue: DimensionValueSchema.exactOptional(),
        size: SizeSchema.exactOptional(),
        sslRequired: z
          .boolean()
          .meta({
            description: 'Whether creatives assigned to this placement must be SSL-compliant.',
          })
          .exactOptional(),
        status: z
          .enum([
            'PENDING_REVIEW',
            'PAYMENT_ACCEPTED',
            'PAYMENT_REJECTED',
            'ACKNOWLEDGE_REJECTION',
            'ACKNOWLEDGE_ACCEPTANCE',
            'DRAFT',
          ])
          .meta({ description: 'Third-party placement status.' })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({ description: 'Subaccount ID of this placement. This field can be left blank.' })
          .exactOptional(),
        tagFormats: z
          .array(
            z.enum([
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
          )
          .meta({
            description:
              'Tag formats to generate for this placement. This field is required on insertion. Acceptable values are: - "PLACEMENT_TAG_STANDARD" - "PLACEMENT_TAG_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_IFRAME_ILAYER" - "PLACEMENT_TAG_INTERNAL_REDIRECT" - "PLACEMENT_TAG_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT" - "PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT" - "PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT" - "PLACEMENT_TAG_CLICK_COMMANDS" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3" - "PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4" - "PLACEMENT_TAG_TRACKING" - "PLACEMENT_TAG_TRACKING_IFRAME" - "PLACEMENT_TAG_TRACKING_JAVASCRIPT" ',
          })
          .exactOptional(),
        tagSetting: TagSettingSchema.exactOptional(),
        videoActiveViewOptOut: z
          .boolean()
          .meta({
            description:
              'Whether Verification and ActiveView are disabled for in-stream video creatives for this placement. The same setting videoActiveViewOptOut exists on the site level -- the opt out occurs if either of these settings are true. These settings are distinct from DirectorySites.settings.activeViewOptOut or Sites.siteSettings.activeViewOptOut which only apply to display ads. However, Accounts.activeViewOptOut opts out both video traffic, as well as display ads, from Verification and ActiveView.',
          })
          .exactOptional(),
        videoSettings: VideoSettingsSchema.exactOptional(),
        vpaidAdapterChoice: z
          .enum(['DEFAULT', 'FLASH', 'HTML5', 'BOTH'])
          .meta({
            description:
              'VPAID adapter setting for this placement. Controls which VPAID format the measurement adapter will use for in-stream video creatives assigned to this placement. *Note:* Flash is no longer supported. This field now defaults to HTML5 when the following values are provided: FLASH, BOTH.',
          })
          .exactOptional(),
      }),
    )
    .output(PlacementSchema),
  postUserprofilesProfileIdPlacementsGeneratetags: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/placements/generatetags',
      tags: ['placements'],
      description: 'Generates tags for a placement.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        campaignId: z.string().exactOptional(),
        placementIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tagFormats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(PlacementsGenerateTagsResponseSchema),
  getUserprofilesProfileIdPlacementsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/placements/{id}',
      tags: ['placements'],
      description: 'Gets one placement by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PlacementSchema),
  getUserprofilesProfileIdPlatformTypes: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/platformTypes',
      tags: ['platformTypes'],
      description: 'Retrieves a list of platform types.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PlatformTypesListResponseSchema),
  getUserprofilesProfileIdPlatformTypesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/platformTypes/{id}',
      tags: ['platformTypes'],
      description: 'Gets one platform type by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PlatformTypeSchema),
  getUserprofilesProfileIdPostalCodes: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/postalCodes',
      tags: ['postalCodes'],
      description: 'Retrieves a list of postal codes.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PostalCodesListResponseSchema),
  getUserprofilesProfileIdPostalCodesCode: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/postalCodes/{code}',
      tags: ['postalCodes'],
      description: 'Gets one postal code by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        code: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PostalCodeSchema),
  getUserprofilesProfileIdProjects: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/projects',
      tags: ['projects'],
      description: 'Retrieves a list of projects, possibly filtered. This method supports paging .',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(ProjectsListResponseSchema),
  getUserprofilesProfileIdProjectsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/projects/{id}',
      tags: ['projects'],
      description: 'Gets one project by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ProjectSchema),
  getUserprofilesProfileIdProjectsProjectIdInventoryItems: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/projects/{projectId}/inventoryItems',
      tags: ['inventoryItems'],
      description:
        'Retrieves a list of inventory items, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        projectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        inPlan: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        orderId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        siteId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        type: z
          .enum(['PLANNING_PLACEMENT_TYPE_REGULAR', 'PLANNING_PLACEMENT_TYPE_CREDIT'])
          .exactOptional(),
      }),
    )
    .output(InventoryItemsListResponseSchema),
  getUserprofilesProfileIdProjectsProjectIdInventoryItemsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/projects/{projectId}/inventoryItems/{id}',
      tags: ['inventoryItems'],
      description: 'Gets one inventory item by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        projectId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(InventoryItemSchema),
  getUserprofilesProfileIdProjectsProjectIdOrderDocuments: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/projects/{projectId}/orderDocuments',
      tags: ['orderDocuments'],
      description:
        'Retrieves a list of order documents, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        projectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        approved: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        orderId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        siteId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(OrderDocumentsListResponseSchema),
  getUserprofilesProfileIdProjectsProjectIdOrderDocumentsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/projects/{projectId}/orderDocuments/{id}',
      tags: ['orderDocuments'],
      description: 'Gets one order document by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        projectId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OrderDocumentSchema),
  getUserprofilesProfileIdProjectsProjectIdOrders: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/projects/{projectId}/orders',
      tags: ['orders'],
      description: 'Retrieves a list of orders, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        projectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        siteId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(OrdersListResponseSchema),
  getUserprofilesProfileIdProjectsProjectIdOrdersId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/projects/{projectId}/orders/{id}',
      tags: ['orders'],
      description: 'Gets one order by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        projectId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OrderSchema),
  getUserprofilesProfileIdRegions: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/regions',
      tags: ['regions'],
      description: 'Retrieves a list of regions.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(RegionsListResponseSchema),
  putUserprofilesProfileIdRemarketingListShares: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/remarketingListShares',
      tags: ['remarketingListShares'],
      description: 'Updates an existing remarketing list share.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListShare".',
          })
          .exactOptional(),
        remarketingListId: z
          .string()
          .meta({ description: 'Remarketing list ID. This is a read-only, auto-generated field.' })
          .exactOptional(),
        sharedAccountIds: z
          .array(z.string())
          .meta({ description: 'Accounts that the remarketing list is shared with.' })
          .exactOptional(),
        sharedAdvertiserIds: z
          .array(z.string())
          .meta({ description: 'Advertisers that the remarketing list is shared with.' })
          .exactOptional(),
      }),
    )
    .output(RemarketingListShareSchema),
  patchUserprofilesProfileIdRemarketingListShares: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/remarketingListShares',
      tags: ['remarketingListShares'],
      description:
        'Updates an existing remarketing list share. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingListShare".',
          })
          .exactOptional(),
        remarketingListId: z
          .string()
          .meta({ description: 'Remarketing list ID. This is a read-only, auto-generated field.' })
          .exactOptional(),
        sharedAccountIds: z
          .array(z.string())
          .meta({ description: 'Accounts that the remarketing list is shared with.' })
          .exactOptional(),
        sharedAdvertiserIds: z
          .array(z.string())
          .meta({ description: 'Advertisers that the remarketing list is shared with.' })
          .exactOptional(),
      }),
    )
    .output(RemarketingListShareSchema),
  getUserprofilesProfileIdRemarketingListSharesRemarketingListId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/remarketingListShares/{remarketingListId}',
      tags: ['remarketingListShares'],
      description: 'Gets one remarketing list share by remarketing list ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        remarketingListId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(RemarketingListShareSchema),
  getUserprofilesProfileIdRemarketingLists: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/remarketingLists',
      tags: ['remarketingLists'],
      description:
        'Retrieves a list of remarketing lists, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        active: z.stringbool().exactOptional(),
        floodlightActivityId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(RemarketingListsListResponseSchema),
  postUserprofilesProfileIdRemarketingLists: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/remarketingLists',
      tags: ['remarketingLists'],
      description: 'Inserts a new remarketing list.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Whether this remarketing list is active.' })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'Remarketing list description.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Remarketing list ID. This is a read-only, auto-generated field.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
          })
          .exactOptional(),
        lifeSpan: z
          .string()
          .meta({
            description:
              'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
          })
          .exactOptional(),
        listPopulationRule: ListPopulationRuleSchema.exactOptional(),
        listSize: z
          .string()
          .meta({
            description: 'Number of users currently in the list. This is a read-only field.',
          })
          .exactOptional(),
        listSource: z
          .enum([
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
          ])
          .meta({ description: 'Product from which this remarketing list was originated.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
          })
          .exactOptional(),
      }),
    )
    .output(RemarketingListSchema),
  putUserprofilesProfileIdRemarketingLists: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/remarketingLists',
      tags: ['remarketingLists'],
      description: 'Updates an existing remarketing list.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Whether this remarketing list is active.' })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'Remarketing list description.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Remarketing list ID. This is a read-only, auto-generated field.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
          })
          .exactOptional(),
        lifeSpan: z
          .string()
          .meta({
            description:
              'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
          })
          .exactOptional(),
        listPopulationRule: ListPopulationRuleSchema.exactOptional(),
        listSize: z
          .string()
          .meta({
            description: 'Number of users currently in the list. This is a read-only field.',
          })
          .exactOptional(),
        listSource: z
          .enum([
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
          ])
          .meta({ description: 'Product from which this remarketing list was originated.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
          })
          .exactOptional(),
      }),
    )
    .output(RemarketingListSchema),
  patchUserprofilesProfileIdRemarketingLists: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/remarketingLists',
      tags: ['remarketingLists'],
      description: 'Updates an existing remarketing list. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Whether this remarketing list is active.' })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Dimension value for the advertiser ID that owns this remarketing list. This is a required field.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'Remarketing list description.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#remarketingList".',
          })
          .exactOptional(),
        lifeSpan: z
          .string()
          .meta({
            description:
              'Number of days that a user should remain in the remarketing list without an impression. Acceptable values are 1 to 540, inclusive.',
          })
          .exactOptional(),
        listPopulationRule: ListPopulationRuleSchema.exactOptional(),
        listSize: z
          .string()
          .meta({
            description: 'Number of users currently in the list. This is a read-only field.',
          })
          .exactOptional(),
        listSource: z
          .enum([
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
          ])
          .meta({ description: 'Product from which this remarketing list was originated.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the remarketing list. This is a required field. Must be no greater than 128 characters long.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this remarketing list. This is a read-only, auto-generated field that is only returned in GET requests.',
          })
          .exactOptional(),
      }),
    )
    .output(RemarketingListSchema),
  getUserprofilesProfileIdRemarketingListsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/remarketingLists/{id}',
      tags: ['remarketingLists'],
      description: 'Gets one remarketing list by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(RemarketingListSchema),
  getUserprofilesProfileIdReports: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/reports',
      tags: ['reports'],
      description: 'Retrieves list of reports.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        scope: z.enum(['ALL', 'MINE']).exactOptional(),
        sortField: z.enum(['ID', 'LAST_MODIFIED_TIME', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(ReportListSchema),
  postUserprofilesProfileIdReports: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/reports',
      tags: ['reports'],
      description: 'Creates a report.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({ description: 'The account ID to which this report belongs.' })
          .exactOptional(),
        criteria: z
          .object({
            activities: ActivitiesSchema.meta({ description: 'Activity group.' }).exactOptional(),
            customRichMediaEvents: CustomRichMediaEventsSchema.meta({
              description: 'Custom Rich Media Events group.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range for which this report should be run.',
            }).exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({
                description:
                  'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              })
              .exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of standard dimensions the report should include.' })
              .exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "STANDARD".' })
          .exactOptional(),
        crossDimensionReachCriteria: z
          .object({
            breakdown: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimension: z
              .enum(['ADVERTISER', 'CAMPAIGN', 'SITE_BY_ADVERTISER', 'SITE_BY_CAMPAIGN'])
              .meta({ description: 'The dimension option.' })
              .exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({ description: 'The list of filters on which dimensions are filtered.' })
              .exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            overlapMetricNames: z
              .array(z.string())
              .meta({
                description: 'The list of names of overlap metrics the report should include.',
              })
              .exactOptional(),
            pivoted: z
              .boolean()
              .meta({ description: 'Whether the report is pivoted or not. Defaults to true.' })
              .exactOptional(),
          })
          .meta({
            description: 'The report criteria for a report of type "CROSS_DIMENSION_REACH".',
          })
          .exactOptional(),
        delivery: z
          .object({
            emailOwner: z
              .boolean()
              .meta({ description: 'Whether the report should be emailed to the report owner.' })
              .exactOptional(),
            emailOwnerDeliveryType: z
              .enum(['LINK', 'ATTACHMENT'])
              .meta({ description: 'The type of delivery for the owner to receive, if enabled.' })
              .exactOptional(),
            message: z
              .string()
              .meta({ description: 'The message to be sent with each email.' })
              .exactOptional(),
            recipients: z
              .array(RecipientSchema)
              .meta({ description: 'The list of recipients to which to email the report.' })
              .exactOptional(),
          })
          .meta({ description: "The report's email delivery settings." })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'The eTag of this response for caching purposes.' })
          .exactOptional(),
        fileName: z
          .string()
          .meta({ description: 'The filename used when generating report files for this report.' })
          .exactOptional(),
        floodlightCriteria: z
          .object({
            customRichMediaEvents: z
              .array(DimensionValueSchema)
              .meta({ description: 'The list of custom rich media events to include.' })
              .exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({
                description:
                  'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              })
              .exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            reportProperties: z
              .object({
                includeAttributedIPConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions that have no cookie, but do have an exposure path.',
                  })
                  .exactOptional(),
                includeUnattributedCookieConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                  })
                  .exactOptional(),
                includeUnattributedIPConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The properties of the report.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "FLOODLIGHT".' })
          .exactOptional(),
        format: z
          .enum(['CSV', 'EXCEL'])
          .meta({
            description:
              'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The unique ID identifying this report resource.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({ description: 'The kind of resource this is, in this case dfareporting#report.' })
          .exactOptional(),
        lastModifiedTime: z
          .string()
          .meta({
            description:
              'The timestamp (in milliseconds since epoch) of when this report was last modified.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the report.' }).exactOptional(),
        ownerProfileId: z
          .string()
          .meta({ description: 'The user profile id of the owner of this report.' })
          .exactOptional(),
        pathAttributionCriteria: z
          .object({
            activityFilters: z
              .array(DimensionValueSchema)
              .meta({ description: "The list of 'dfa:activity' values to filter on." })
              .exactOptional(),
            customChannelGrouping: ChannelGroupingSchema.meta({
              description: 'Channel Grouping.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            pathFilters: z
              .array(PathFilterSchema)
              .meta({ description: 'Path Filters.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "PATH_ATTRIBUTION".' })
          .exactOptional(),
        pathCriteria: z
          .object({
            activityFilters: z
              .array(DimensionValueSchema)
              .meta({ description: "The list of 'dfa:activity' values to filter on." })
              .exactOptional(),
            customChannelGrouping: ChannelGroupingSchema.meta({
              description: 'Channel Grouping.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            pathFilters: z
              .array(PathFilterSchema)
              .meta({ description: 'Path Filters.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "PATH".' })
          .exactOptional(),
        pathToConversionCriteria: z
          .object({
            activityFilters: z
              .array(DimensionValueSchema)
              .meta({ description: "The list of 'dfa:activity' values to filter on." })
              .exactOptional(),
            conversionDimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of conversion dimensions the report should include.' })
              .exactOptional(),
            customFloodlightVariables: z
              .array(SortedDimensionSchema)
              .meta({
                description: 'The list of custom floodlight variables the report should include.',
              })
              .exactOptional(),
            customRichMediaEvents: z
              .array(DimensionValueSchema)
              .meta({ description: 'The list of custom rich media events to include.' })
              .exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            perInteractionDimensions: z
              .array(SortedDimensionSchema)
              .meta({
                description: 'The list of per interaction dimensions the report should include.',
              })
              .exactOptional(),
            reportProperties: z
              .object({
                clicksLookbackWindow: z
                  .int32()
                  .meta({
                    description:
                      'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                  })
                  .exactOptional(),
                impressionsLookbackWindow: z
                  .int32()
                  .meta({
                    description:
                      'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                  })
                  .exactOptional(),
                includeAttributedIPConversions: z
                  .boolean()
                  .meta({ description: 'Deprecated: has no effect.' })
                  .exactOptional(),
                includeUnattributedCookieConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                  })
                  .exactOptional(),
                includeUnattributedIPConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                  })
                  .exactOptional(),
                maximumClickInteractions: z
                  .int32()
                  .meta({
                    description:
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                  })
                  .exactOptional(),
                maximumImpressionInteractions: z
                  .int32()
                  .meta({
                    description:
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                  })
                  .exactOptional(),
                maximumInteractionGap: z
                  .int32()
                  .meta({
                    description:
                      'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
                  })
                  .exactOptional(),
                pivotOnInteractionPath: z
                  .boolean()
                  .meta({ description: 'Enable pivoting on interaction path.' })
                  .exactOptional(),
              })
              .meta({ description: 'The properties of the report.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "PATH_TO_CONVERSION".' })
          .exactOptional(),
        reachCriteria: z
          .object({
            activities: ActivitiesSchema.meta({ description: 'Activity group.' }).exactOptional(),
            customRichMediaEvents: CustomRichMediaEventsSchema.meta({
              description: 'Custom Rich Media Events group.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({
                description:
                  'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              })
              .exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            enableAllDimensionCombinations: z
              .boolean()
              .meta({
                description:
                  'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
              })
              .exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            reachByFrequencyMetricNames: z
              .array(z.string())
              .meta({
                description:
                  'The list of names of Reach By Frequency metrics the report should include.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "REACH".' })
          .exactOptional(),
        schedule: z
          .object({
            active: z
              .boolean()
              .meta({
                description:
                  'Whether the schedule is active or not. Must be set to either true or false.',
              })
              .exactOptional(),
            every: z
              .int32()
              .meta({
                description:
                  'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
              })
              .exactOptional(),
            expirationDate: z.iso.date().exactOptional(),
            repeats: z
              .string()
              .meta({
                description:
                  'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
              })
              .exactOptional(),
            repeatsOnWeekDays: z
              .array(
                z.enum([
                  'SUNDAY',
                  'MONDAY',
                  'TUESDAY',
                  'WEDNESDAY',
                  'THURSDAY',
                  'FRIDAY',
                  'SATURDAY',
                ]),
              )
              .meta({
                description: 'List of week days "WEEKLY" on which scheduled reports should run.',
              })
              .exactOptional(),
            runsOnDayOfMonth: z
              .enum(['DAY_OF_MONTH', 'WEEK_OF_MONTH'])
              .meta({
                description:
                  'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
              })
              .exactOptional(),
            startDate: z.iso.date().exactOptional(),
          })
          .meta({
            description:
              "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
          })
          .exactOptional(),
        subAccountId: z
          .string()
          .meta({ description: 'The subaccount ID to which this report belongs if applicable.' })
          .exactOptional(),
        type: z
          .enum([
            'STANDARD',
            'REACH',
            'PATH_TO_CONVERSION',
            'CROSS_DIMENSION_REACH',
            'FLOODLIGHT',
            'PATH',
            'PATH_ATTRIBUTION',
          ])
          .meta({ description: 'The type of the report.' })
          .exactOptional(),
      }),
    )
    .output(ReportSchema),
  postUserprofilesProfileIdReportsCompatiblefieldsQuery: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/reports/compatiblefields/query',
      tags: ['reports'],
      description:
        'Returns the fields that are compatible to be selected in the respective sections of a report criteria, given the fields already selected in the input report and user permissions.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({ description: 'The account ID to which this report belongs.' })
          .exactOptional(),
        criteria: z
          .object({
            activities: ActivitiesSchema.meta({ description: 'Activity group.' }).exactOptional(),
            customRichMediaEvents: CustomRichMediaEventsSchema.meta({
              description: 'Custom Rich Media Events group.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range for which this report should be run.',
            }).exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({
                description:
                  'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              })
              .exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of standard dimensions the report should include.' })
              .exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "STANDARD".' })
          .exactOptional(),
        crossDimensionReachCriteria: z
          .object({
            breakdown: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimension: z
              .enum(['ADVERTISER', 'CAMPAIGN', 'SITE_BY_ADVERTISER', 'SITE_BY_CAMPAIGN'])
              .meta({ description: 'The dimension option.' })
              .exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({ description: 'The list of filters on which dimensions are filtered.' })
              .exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            overlapMetricNames: z
              .array(z.string())
              .meta({
                description: 'The list of names of overlap metrics the report should include.',
              })
              .exactOptional(),
            pivoted: z
              .boolean()
              .meta({ description: 'Whether the report is pivoted or not. Defaults to true.' })
              .exactOptional(),
          })
          .meta({
            description: 'The report criteria for a report of type "CROSS_DIMENSION_REACH".',
          })
          .exactOptional(),
        delivery: z
          .object({
            emailOwner: z
              .boolean()
              .meta({ description: 'Whether the report should be emailed to the report owner.' })
              .exactOptional(),
            emailOwnerDeliveryType: z
              .enum(['LINK', 'ATTACHMENT'])
              .meta({ description: 'The type of delivery for the owner to receive, if enabled.' })
              .exactOptional(),
            message: z
              .string()
              .meta({ description: 'The message to be sent with each email.' })
              .exactOptional(),
            recipients: z
              .array(RecipientSchema)
              .meta({ description: 'The list of recipients to which to email the report.' })
              .exactOptional(),
          })
          .meta({ description: "The report's email delivery settings." })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'The eTag of this response for caching purposes.' })
          .exactOptional(),
        fileName: z
          .string()
          .meta({ description: 'The filename used when generating report files for this report.' })
          .exactOptional(),
        floodlightCriteria: z
          .object({
            customRichMediaEvents: z
              .array(DimensionValueSchema)
              .meta({ description: 'The list of custom rich media events to include.' })
              .exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({
                description:
                  'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              })
              .exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            reportProperties: z
              .object({
                includeAttributedIPConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions that have no cookie, but do have an exposure path.',
                  })
                  .exactOptional(),
                includeUnattributedCookieConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                  })
                  .exactOptional(),
                includeUnattributedIPConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The properties of the report.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "FLOODLIGHT".' })
          .exactOptional(),
        format: z
          .enum(['CSV', 'EXCEL'])
          .meta({
            description:
              'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The unique ID identifying this report resource.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({ description: 'The kind of resource this is, in this case dfareporting#report.' })
          .exactOptional(),
        lastModifiedTime: z
          .string()
          .meta({
            description:
              'The timestamp (in milliseconds since epoch) of when this report was last modified.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the report.' }).exactOptional(),
        ownerProfileId: z
          .string()
          .meta({ description: 'The user profile id of the owner of this report.' })
          .exactOptional(),
        pathAttributionCriteria: z
          .object({
            activityFilters: z
              .array(DimensionValueSchema)
              .meta({ description: "The list of 'dfa:activity' values to filter on." })
              .exactOptional(),
            customChannelGrouping: ChannelGroupingSchema.meta({
              description: 'Channel Grouping.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            pathFilters: z
              .array(PathFilterSchema)
              .meta({ description: 'Path Filters.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "PATH_ATTRIBUTION".' })
          .exactOptional(),
        pathCriteria: z
          .object({
            activityFilters: z
              .array(DimensionValueSchema)
              .meta({ description: "The list of 'dfa:activity' values to filter on." })
              .exactOptional(),
            customChannelGrouping: ChannelGroupingSchema.meta({
              description: 'Channel Grouping.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            pathFilters: z
              .array(PathFilterSchema)
              .meta({ description: 'Path Filters.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "PATH".' })
          .exactOptional(),
        pathToConversionCriteria: z
          .object({
            activityFilters: z
              .array(DimensionValueSchema)
              .meta({ description: "The list of 'dfa:activity' values to filter on." })
              .exactOptional(),
            conversionDimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of conversion dimensions the report should include.' })
              .exactOptional(),
            customFloodlightVariables: z
              .array(SortedDimensionSchema)
              .meta({
                description: 'The list of custom floodlight variables the report should include.',
              })
              .exactOptional(),
            customRichMediaEvents: z
              .array(DimensionValueSchema)
              .meta({ description: 'The list of custom rich media events to include.' })
              .exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            perInteractionDimensions: z
              .array(SortedDimensionSchema)
              .meta({
                description: 'The list of per interaction dimensions the report should include.',
              })
              .exactOptional(),
            reportProperties: z
              .object({
                clicksLookbackWindow: z
                  .int32()
                  .meta({
                    description:
                      'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                  })
                  .exactOptional(),
                impressionsLookbackWindow: z
                  .int32()
                  .meta({
                    description:
                      'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                  })
                  .exactOptional(),
                includeAttributedIPConversions: z
                  .boolean()
                  .meta({ description: 'Deprecated: has no effect.' })
                  .exactOptional(),
                includeUnattributedCookieConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                  })
                  .exactOptional(),
                includeUnattributedIPConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                  })
                  .exactOptional(),
                maximumClickInteractions: z
                  .int32()
                  .meta({
                    description:
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                  })
                  .exactOptional(),
                maximumImpressionInteractions: z
                  .int32()
                  .meta({
                    description:
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                  })
                  .exactOptional(),
                maximumInteractionGap: z
                  .int32()
                  .meta({
                    description:
                      'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
                  })
                  .exactOptional(),
                pivotOnInteractionPath: z
                  .boolean()
                  .meta({ description: 'Enable pivoting on interaction path.' })
                  .exactOptional(),
              })
              .meta({ description: 'The properties of the report.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "PATH_TO_CONVERSION".' })
          .exactOptional(),
        reachCriteria: z
          .object({
            activities: ActivitiesSchema.meta({ description: 'Activity group.' }).exactOptional(),
            customRichMediaEvents: CustomRichMediaEventsSchema.meta({
              description: 'Custom Rich Media Events group.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({
                description:
                  'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              })
              .exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            enableAllDimensionCombinations: z
              .boolean()
              .meta({
                description:
                  'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
              })
              .exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            reachByFrequencyMetricNames: z
              .array(z.string())
              .meta({
                description:
                  'The list of names of Reach By Frequency metrics the report should include.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "REACH".' })
          .exactOptional(),
        schedule: z
          .object({
            active: z
              .boolean()
              .meta({
                description:
                  'Whether the schedule is active or not. Must be set to either true or false.',
              })
              .exactOptional(),
            every: z
              .int32()
              .meta({
                description:
                  'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
              })
              .exactOptional(),
            expirationDate: z.iso.date().exactOptional(),
            repeats: z
              .string()
              .meta({
                description:
                  'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
              })
              .exactOptional(),
            repeatsOnWeekDays: z
              .array(
                z.enum([
                  'SUNDAY',
                  'MONDAY',
                  'TUESDAY',
                  'WEDNESDAY',
                  'THURSDAY',
                  'FRIDAY',
                  'SATURDAY',
                ]),
              )
              .meta({
                description: 'List of week days "WEEKLY" on which scheduled reports should run.',
              })
              .exactOptional(),
            runsOnDayOfMonth: z
              .enum(['DAY_OF_MONTH', 'WEEK_OF_MONTH'])
              .meta({
                description:
                  'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
              })
              .exactOptional(),
            startDate: z.iso.date().exactOptional(),
          })
          .meta({
            description:
              "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
          })
          .exactOptional(),
        subAccountId: z
          .string()
          .meta({ description: 'The subaccount ID to which this report belongs if applicable.' })
          .exactOptional(),
        type: z
          .enum([
            'STANDARD',
            'REACH',
            'PATH_TO_CONVERSION',
            'CROSS_DIMENSION_REACH',
            'FLOODLIGHT',
            'PATH',
            'PATH_ATTRIBUTION',
          ])
          .meta({ description: 'The type of the report.' })
          .exactOptional(),
      }),
    )
    .output(CompatibleFieldsSchema),
  getUserprofilesProfileIdReportsReportId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/reports/{reportId}',
      tags: ['reports'],
      description: 'Retrieves a report by its ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        reportId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ReportSchema),
  putUserprofilesProfileIdReportsReportId: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/reports/{reportId}',
      tags: ['reports'],
      description: 'Updates a report.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        reportId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({ description: 'The account ID to which this report belongs.' })
          .exactOptional(),
        criteria: z
          .object({
            activities: ActivitiesSchema.meta({ description: 'Activity group.' }).exactOptional(),
            customRichMediaEvents: CustomRichMediaEventsSchema.meta({
              description: 'Custom Rich Media Events group.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range for which this report should be run.',
            }).exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({
                description:
                  'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              })
              .exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of standard dimensions the report should include.' })
              .exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "STANDARD".' })
          .exactOptional(),
        crossDimensionReachCriteria: z
          .object({
            breakdown: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimension: z
              .enum(['ADVERTISER', 'CAMPAIGN', 'SITE_BY_ADVERTISER', 'SITE_BY_CAMPAIGN'])
              .meta({ description: 'The dimension option.' })
              .exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({ description: 'The list of filters on which dimensions are filtered.' })
              .exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            overlapMetricNames: z
              .array(z.string())
              .meta({
                description: 'The list of names of overlap metrics the report should include.',
              })
              .exactOptional(),
            pivoted: z
              .boolean()
              .meta({ description: 'Whether the report is pivoted or not. Defaults to true.' })
              .exactOptional(),
          })
          .meta({
            description: 'The report criteria for a report of type "CROSS_DIMENSION_REACH".',
          })
          .exactOptional(),
        delivery: z
          .object({
            emailOwner: z
              .boolean()
              .meta({ description: 'Whether the report should be emailed to the report owner.' })
              .exactOptional(),
            emailOwnerDeliveryType: z
              .enum(['LINK', 'ATTACHMENT'])
              .meta({ description: 'The type of delivery for the owner to receive, if enabled.' })
              .exactOptional(),
            message: z
              .string()
              .meta({ description: 'The message to be sent with each email.' })
              .exactOptional(),
            recipients: z
              .array(RecipientSchema)
              .meta({ description: 'The list of recipients to which to email the report.' })
              .exactOptional(),
          })
          .meta({ description: "The report's email delivery settings." })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'The eTag of this response for caching purposes.' })
          .exactOptional(),
        fileName: z
          .string()
          .meta({ description: 'The filename used when generating report files for this report.' })
          .exactOptional(),
        floodlightCriteria: z
          .object({
            customRichMediaEvents: z
              .array(DimensionValueSchema)
              .meta({ description: 'The list of custom rich media events to include.' })
              .exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({
                description:
                  'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              })
              .exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            reportProperties: z
              .object({
                includeAttributedIPConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions that have no cookie, but do have an exposure path.',
                  })
                  .exactOptional(),
                includeUnattributedCookieConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                  })
                  .exactOptional(),
                includeUnattributedIPConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The properties of the report.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "FLOODLIGHT".' })
          .exactOptional(),
        format: z
          .enum(['CSV', 'EXCEL'])
          .meta({
            description:
              'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The unique ID identifying this report resource.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({ description: 'The kind of resource this is, in this case dfareporting#report.' })
          .exactOptional(),
        lastModifiedTime: z
          .string()
          .meta({
            description:
              'The timestamp (in milliseconds since epoch) of when this report was last modified.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the report.' }).exactOptional(),
        ownerProfileId: z
          .string()
          .meta({ description: 'The user profile id of the owner of this report.' })
          .exactOptional(),
        pathAttributionCriteria: z
          .object({
            activityFilters: z
              .array(DimensionValueSchema)
              .meta({ description: "The list of 'dfa:activity' values to filter on." })
              .exactOptional(),
            customChannelGrouping: ChannelGroupingSchema.meta({
              description: 'Channel Grouping.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            pathFilters: z
              .array(PathFilterSchema)
              .meta({ description: 'Path Filters.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "PATH_ATTRIBUTION".' })
          .exactOptional(),
        pathCriteria: z
          .object({
            activityFilters: z
              .array(DimensionValueSchema)
              .meta({ description: "The list of 'dfa:activity' values to filter on." })
              .exactOptional(),
            customChannelGrouping: ChannelGroupingSchema.meta({
              description: 'Channel Grouping.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            pathFilters: z
              .array(PathFilterSchema)
              .meta({ description: 'Path Filters.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "PATH".' })
          .exactOptional(),
        pathToConversionCriteria: z
          .object({
            activityFilters: z
              .array(DimensionValueSchema)
              .meta({ description: "The list of 'dfa:activity' values to filter on." })
              .exactOptional(),
            conversionDimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of conversion dimensions the report should include.' })
              .exactOptional(),
            customFloodlightVariables: z
              .array(SortedDimensionSchema)
              .meta({
                description: 'The list of custom floodlight variables the report should include.',
              })
              .exactOptional(),
            customRichMediaEvents: z
              .array(DimensionValueSchema)
              .meta({ description: 'The list of custom rich media events to include.' })
              .exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            perInteractionDimensions: z
              .array(SortedDimensionSchema)
              .meta({
                description: 'The list of per interaction dimensions the report should include.',
              })
              .exactOptional(),
            reportProperties: z
              .object({
                clicksLookbackWindow: z
                  .int32()
                  .meta({
                    description:
                      'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                  })
                  .exactOptional(),
                impressionsLookbackWindow: z
                  .int32()
                  .meta({
                    description:
                      'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                  })
                  .exactOptional(),
                includeAttributedIPConversions: z
                  .boolean()
                  .meta({ description: 'Deprecated: has no effect.' })
                  .exactOptional(),
                includeUnattributedCookieConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                  })
                  .exactOptional(),
                includeUnattributedIPConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                  })
                  .exactOptional(),
                maximumClickInteractions: z
                  .int32()
                  .meta({
                    description:
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                  })
                  .exactOptional(),
                maximumImpressionInteractions: z
                  .int32()
                  .meta({
                    description:
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                  })
                  .exactOptional(),
                maximumInteractionGap: z
                  .int32()
                  .meta({
                    description:
                      'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
                  })
                  .exactOptional(),
                pivotOnInteractionPath: z
                  .boolean()
                  .meta({ description: 'Enable pivoting on interaction path.' })
                  .exactOptional(),
              })
              .meta({ description: 'The properties of the report.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "PATH_TO_CONVERSION".' })
          .exactOptional(),
        reachCriteria: z
          .object({
            activities: ActivitiesSchema.meta({ description: 'Activity group.' }).exactOptional(),
            customRichMediaEvents: CustomRichMediaEventsSchema.meta({
              description: 'Custom Rich Media Events group.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({
                description:
                  'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              })
              .exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            enableAllDimensionCombinations: z
              .boolean()
              .meta({
                description:
                  'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
              })
              .exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            reachByFrequencyMetricNames: z
              .array(z.string())
              .meta({
                description:
                  'The list of names of Reach By Frequency metrics the report should include.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "REACH".' })
          .exactOptional(),
        schedule: z
          .object({
            active: z
              .boolean()
              .meta({
                description:
                  'Whether the schedule is active or not. Must be set to either true or false.',
              })
              .exactOptional(),
            every: z
              .int32()
              .meta({
                description:
                  'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
              })
              .exactOptional(),
            expirationDate: z.iso.date().exactOptional(),
            repeats: z
              .string()
              .meta({
                description:
                  'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
              })
              .exactOptional(),
            repeatsOnWeekDays: z
              .array(
                z.enum([
                  'SUNDAY',
                  'MONDAY',
                  'TUESDAY',
                  'WEDNESDAY',
                  'THURSDAY',
                  'FRIDAY',
                  'SATURDAY',
                ]),
              )
              .meta({
                description: 'List of week days "WEEKLY" on which scheduled reports should run.',
              })
              .exactOptional(),
            runsOnDayOfMonth: z
              .enum(['DAY_OF_MONTH', 'WEEK_OF_MONTH'])
              .meta({
                description:
                  'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
              })
              .exactOptional(),
            startDate: z.iso.date().exactOptional(),
          })
          .meta({
            description:
              "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
          })
          .exactOptional(),
        subAccountId: z
          .string()
          .meta({ description: 'The subaccount ID to which this report belongs if applicable.' })
          .exactOptional(),
        type: z
          .enum([
            'STANDARD',
            'REACH',
            'PATH_TO_CONVERSION',
            'CROSS_DIMENSION_REACH',
            'FLOODLIGHT',
            'PATH',
            'PATH_ATTRIBUTION',
          ])
          .meta({ description: 'The type of the report.' })
          .exactOptional(),
      }),
    )
    .output(ReportSchema),
  deleteUserprofilesProfileIdReportsReportId: oc
    .route({
      method: 'DELETE',
      path: '/userprofiles/{profileId}/reports/{reportId}',
      tags: ['reports'],
      description: 'Deletes a report by its ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        reportId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  patchUserprofilesProfileIdReportsReportId: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/reports/{reportId}',
      tags: ['reports'],
      description: 'Updates an existing report. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        reportId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({ description: 'The account ID to which this report belongs.' })
          .exactOptional(),
        criteria: z
          .object({
            activities: ActivitiesSchema.meta({ description: 'Activity group.' }).exactOptional(),
            customRichMediaEvents: CustomRichMediaEventsSchema.meta({
              description: 'Custom Rich Media Events group.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range for which this report should be run.',
            }).exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({
                description:
                  'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              })
              .exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of standard dimensions the report should include.' })
              .exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "STANDARD".' })
          .exactOptional(),
        crossDimensionReachCriteria: z
          .object({
            breakdown: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimension: z
              .enum(['ADVERTISER', 'CAMPAIGN', 'SITE_BY_ADVERTISER', 'SITE_BY_CAMPAIGN'])
              .meta({ description: 'The dimension option.' })
              .exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({ description: 'The list of filters on which dimensions are filtered.' })
              .exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            overlapMetricNames: z
              .array(z.string())
              .meta({
                description: 'The list of names of overlap metrics the report should include.',
              })
              .exactOptional(),
            pivoted: z
              .boolean()
              .meta({ description: 'Whether the report is pivoted or not. Defaults to true.' })
              .exactOptional(),
          })
          .meta({
            description: 'The report criteria for a report of type "CROSS_DIMENSION_REACH".',
          })
          .exactOptional(),
        delivery: z
          .object({
            emailOwner: z
              .boolean()
              .meta({ description: 'Whether the report should be emailed to the report owner.' })
              .exactOptional(),
            emailOwnerDeliveryType: z
              .enum(['LINK', 'ATTACHMENT'])
              .meta({ description: 'The type of delivery for the owner to receive, if enabled.' })
              .exactOptional(),
            message: z
              .string()
              .meta({ description: 'The message to be sent with each email.' })
              .exactOptional(),
            recipients: z
              .array(RecipientSchema)
              .meta({ description: 'The list of recipients to which to email the report.' })
              .exactOptional(),
          })
          .meta({ description: "The report's email delivery settings." })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'The eTag of this response for caching purposes.' })
          .exactOptional(),
        fileName: z
          .string()
          .meta({ description: 'The filename used when generating report files for this report.' })
          .exactOptional(),
        floodlightCriteria: z
          .object({
            customRichMediaEvents: z
              .array(DimensionValueSchema)
              .meta({ description: 'The list of custom rich media events to include.' })
              .exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({
                description:
                  'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              })
              .exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            reportProperties: z
              .object({
                includeAttributedIPConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions that have no cookie, but do have an exposure path.',
                  })
                  .exactOptional(),
                includeUnattributedCookieConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                  })
                  .exactOptional(),
                includeUnattributedIPConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The properties of the report.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "FLOODLIGHT".' })
          .exactOptional(),
        format: z
          .enum(['CSV', 'EXCEL'])
          .meta({
            description:
              'The output format of the report. If not specified, default format is "CSV". Note that the actual format in the completed report file might differ if for instance the report\'s size exceeds the format\'s capabilities. "CSV" will then be the fallback format.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The unique ID identifying this report resource.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({ description: 'The kind of resource this is, in this case dfareporting#report.' })
          .exactOptional(),
        lastModifiedTime: z
          .string()
          .meta({
            description:
              'The timestamp (in milliseconds since epoch) of when this report was last modified.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the report.' }).exactOptional(),
        ownerProfileId: z
          .string()
          .meta({ description: 'The user profile id of the owner of this report.' })
          .exactOptional(),
        pathAttributionCriteria: z
          .object({
            activityFilters: z
              .array(DimensionValueSchema)
              .meta({ description: "The list of 'dfa:activity' values to filter on." })
              .exactOptional(),
            customChannelGrouping: ChannelGroupingSchema.meta({
              description: 'Channel Grouping.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            pathFilters: z
              .array(PathFilterSchema)
              .meta({ description: 'Path Filters.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "PATH_ATTRIBUTION".' })
          .exactOptional(),
        pathCriteria: z
          .object({
            activityFilters: z
              .array(DimensionValueSchema)
              .meta({ description: "The list of 'dfa:activity' values to filter on." })
              .exactOptional(),
            customChannelGrouping: ChannelGroupingSchema.meta({
              description: 'Channel Grouping.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            pathFilters: z
              .array(PathFilterSchema)
              .meta({ description: 'Path Filters.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "PATH".' })
          .exactOptional(),
        pathToConversionCriteria: z
          .object({
            activityFilters: z
              .array(DimensionValueSchema)
              .meta({ description: "The list of 'dfa:activity' values to filter on." })
              .exactOptional(),
            conversionDimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of conversion dimensions the report should include.' })
              .exactOptional(),
            customFloodlightVariables: z
              .array(SortedDimensionSchema)
              .meta({
                description: 'The list of custom floodlight variables the report should include.',
              })
              .exactOptional(),
            customRichMediaEvents: z
              .array(DimensionValueSchema)
              .meta({ description: 'The list of custom rich media events to include.' })
              .exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            floodlightConfigId: DimensionValueSchema.meta({
              description:
                "The floodlight ID for which to show data in this report. All advertisers associated with that ID will automatically be added. The dimension of the value needs to be 'dfa:floodlightConfigId'.",
            }).exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            perInteractionDimensions: z
              .array(SortedDimensionSchema)
              .meta({
                description: 'The list of per interaction dimensions the report should include.',
              })
              .exactOptional(),
            reportProperties: z
              .object({
                clicksLookbackWindow: z
                  .int32()
                  .meta({
                    description:
                      'CM360 checks to see if a click interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                  })
                  .exactOptional(),
                impressionsLookbackWindow: z
                  .int32()
                  .meta({
                    description:
                      'CM360 checks to see if an impression interaction occurred within the specified period of time before a conversion. By default the value is pulled from Floodlight or you can manually enter a custom value. Valid values: 1-90.',
                  })
                  .exactOptional(),
                includeAttributedIPConversions: z
                  .boolean()
                  .meta({ description: 'Deprecated: has no effect.' })
                  .exactOptional(),
                includeUnattributedCookieConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions of users with a DoubleClick cookie but without an exposure. That means the user did not click or see an ad from the advertiser within the Floodlight group, or that the interaction happened outside the lookback window.',
                  })
                  .exactOptional(),
                includeUnattributedIPConversions: z
                  .boolean()
                  .meta({
                    description:
                      'Include conversions that have no associated cookies and no exposures. It’s therefore impossible to know how the user was exposed to your ads during the lookback window prior to a conversion.',
                  })
                  .exactOptional(),
                maximumClickInteractions: z
                  .int32()
                  .meta({
                    description:
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                  })
                  .exactOptional(),
                maximumImpressionInteractions: z
                  .int32()
                  .meta({
                    description:
                      'The maximum number of click interactions to include in the report. Advertisers currently paying for E2C reports get up to 200 (100 clicks, 100 impressions). If another advertiser in your network is paying for E2C, you can have up to 5 total exposures per report.',
                  })
                  .exactOptional(),
                maximumInteractionGap: z
                  .int32()
                  .meta({
                    description:
                      'The maximum amount of time that can take place between interactions (clicks or impressions) by the same user. Valid values: 1-90.',
                  })
                  .exactOptional(),
                pivotOnInteractionPath: z
                  .boolean()
                  .meta({ description: 'Enable pivoting on interaction path.' })
                  .exactOptional(),
              })
              .meta({ description: 'The properties of the report.' })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "PATH_TO_CONVERSION".' })
          .exactOptional(),
        reachCriteria: z
          .object({
            activities: ActivitiesSchema.meta({ description: 'Activity group.' }).exactOptional(),
            customRichMediaEvents: CustomRichMediaEventsSchema.meta({
              description: 'Custom Rich Media Events group.',
            }).exactOptional(),
            dateRange: DateRangeSchema.meta({
              description: 'The date range this report should be run for.',
            }).exactOptional(),
            dimensionFilters: z
              .array(DimensionValueSchema)
              .meta({
                description:
                  'The list of filters on which dimensions are filtered. Filters for different dimensions are ANDed, filters for the same dimension are grouped together and ORed.',
              })
              .exactOptional(),
            dimensions: z
              .array(SortedDimensionSchema)
              .meta({ description: 'The list of dimensions the report should include.' })
              .exactOptional(),
            enableAllDimensionCombinations: z
              .boolean()
              .meta({
                description:
                  'Whether to enable all reach dimension combinations in the report. Defaults to false. If enabled, the date range of the report should be within the last 42 days.',
              })
              .exactOptional(),
            metricNames: z
              .array(z.string())
              .meta({ description: 'The list of names of metrics the report should include.' })
              .exactOptional(),
            reachByFrequencyMetricNames: z
              .array(z.string())
              .meta({
                description:
                  'The list of names of Reach By Frequency metrics the report should include.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The report criteria for a report of type "REACH".' })
          .exactOptional(),
        schedule: z
          .object({
            active: z
              .boolean()
              .meta({
                description:
                  'Whether the schedule is active or not. Must be set to either true or false.',
              })
              .exactOptional(),
            every: z
              .int32()
              .meta({
                description:
                  'Defines every how many days, weeks or months the report should be run. Needs to be set when "repeats" is either "DAILY", "WEEKLY" or "MONTHLY".',
              })
              .exactOptional(),
            expirationDate: z.iso.date().exactOptional(),
            repeats: z
              .string()
              .meta({
                description:
                  'The interval for which the report is repeated. Note: - "DAILY" also requires field "every" to be set. - "WEEKLY" also requires fields "every" and "repeatsOnWeekDays" to be set. - "MONTHLY" also requires fields "every" and "runsOnDayOfMonth" to be set. ',
              })
              .exactOptional(),
            repeatsOnWeekDays: z
              .array(
                z.enum([
                  'SUNDAY',
                  'MONDAY',
                  'TUESDAY',
                  'WEDNESDAY',
                  'THURSDAY',
                  'FRIDAY',
                  'SATURDAY',
                ]),
              )
              .meta({
                description: 'List of week days "WEEKLY" on which scheduled reports should run.',
              })
              .exactOptional(),
            runsOnDayOfMonth: z
              .enum(['DAY_OF_MONTH', 'WEEK_OF_MONTH'])
              .meta({
                description:
                  'Enum to define for "MONTHLY" scheduled reports whether reports should be repeated on the same day of the month as "startDate" or the same day of the week of the month. Example: If \'startDate\' is Monday, April 2nd 2012 (2012-04-02), "DAY_OF_MONTH" would run subsequent reports on the 2nd of every Month, and "WEEK_OF_MONTH" would run subsequent reports on the first Monday of the month.',
              })
              .exactOptional(),
            startDate: z.iso.date().exactOptional(),
          })
          .meta({
            description:
              "The report's schedule. Can only be set if the report's 'dateRange' is a relative date range and the relative date range is not \"TODAY\".",
          })
          .exactOptional(),
        subAccountId: z
          .string()
          .meta({ description: 'The subaccount ID to which this report belongs if applicable.' })
          .exactOptional(),
        type: z
          .enum([
            'STANDARD',
            'REACH',
            'PATH_TO_CONVERSION',
            'CROSS_DIMENSION_REACH',
            'FLOODLIGHT',
            'PATH',
            'PATH_ATTRIBUTION',
          ])
          .meta({ description: 'The type of the report.' })
          .exactOptional(),
      }),
    )
    .output(ReportSchema),
  getUserprofilesProfileIdReportsReportIdFiles: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/reports/{reportId}/files',
      tags: ['reports'],
      description: 'Lists files for a report.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        reportId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        sortField: z.enum(['ID', 'LAST_MODIFIED_TIME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(FileListSchema),
  getUserprofilesProfileIdReportsReportIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/reports/{reportId}/files/{fileId}',
      tags: ['reports'],
      description:
        'Retrieves a report file by its report ID and file ID. This method supports media download.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        reportId: z.string(),
        fileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(FileSchema),
  postUserprofilesProfileIdReportsReportIdRun: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/reports/{reportId}/run',
      tags: ['reports'],
      description: 'Runs a report.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        reportId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        synchronous: z.stringbool().exactOptional(),
      }),
    )
    .output(FileSchema),
  getUserprofilesProfileIdSites: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/sites',
      tags: ['sites'],
      description: 'Retrieves a list of sites, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        acceptsInStreamVideoPlacements: z.stringbool().exactOptional(),
        acceptsInterstitialPlacements: z.stringbool().exactOptional(),
        acceptsPublisherPaidPlacements: z.stringbool().exactOptional(),
        adWordsSite: z.stringbool().exactOptional(),
        approved: z.stringbool().exactOptional(),
        campaignIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        directorySiteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        subaccountId: z.string().exactOptional(),
        unmappedSite: z.stringbool().exactOptional(),
      }),
    )
    .output(SitesListResponseSchema),
  postUserprofilesProfileIdSites: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/sites',
      tags: ['sites'],
      description: 'Inserts a new site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this site. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        approved: z
          .boolean()
          .meta({ description: 'Whether this site is approved.' })
          .exactOptional(),
        directorySiteId: z
          .string()
          .meta({
            description:
              'Directory site associated with this site. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        directorySiteIdDimensionValue: DimensionValueSchema.exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this site. This is a read-only, auto-generated field.' })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        keyName: z
          .string()
          .meta({
            description: 'Key name of this site. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
          })
          .exactOptional(),
        siteContacts: z
          .array(SiteContactSchema)
          .meta({ description: 'Site contacts.' })
          .exactOptional(),
        siteSettings: SiteSettingsSchema.exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this site. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        videoSettings: SiteVideoSettingsSchema.exactOptional(),
      }),
    )
    .output(SiteSchema),
  putUserprofilesProfileIdSites: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/sites',
      tags: ['sites'],
      description: 'Updates an existing site.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this site. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        approved: z
          .boolean()
          .meta({ description: 'Whether this site is approved.' })
          .exactOptional(),
        directorySiteId: z
          .string()
          .meta({
            description:
              'Directory site associated with this site. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        directorySiteIdDimensionValue: DimensionValueSchema.exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this site. This is a read-only, auto-generated field.' })
          .exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        keyName: z
          .string()
          .meta({
            description: 'Key name of this site. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
          })
          .exactOptional(),
        siteContacts: z
          .array(SiteContactSchema)
          .meta({ description: 'Site contacts.' })
          .exactOptional(),
        siteSettings: SiteSettingsSchema.exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this site. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        videoSettings: SiteVideoSettingsSchema.exactOptional(),
      }),
    )
    .output(SiteSchema),
  patchUserprofilesProfileIdSites: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/sites',
      tags: ['sites'],
      description: 'Updates an existing site. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this site. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        approved: z
          .boolean()
          .meta({ description: 'Whether this site is approved.' })
          .exactOptional(),
        directorySiteId: z
          .string()
          .meta({
            description:
              'Directory site associated with this site. This is a required field that is read-only after insertion.',
          })
          .exactOptional(),
        directorySiteIdDimensionValue: DimensionValueSchema.exactOptional(),
        idDimensionValue: DimensionValueSchema.exactOptional(),
        keyName: z
          .string()
          .meta({
            description: 'Key name of this site. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#site".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this site.This is a required field. Must be less than 128 characters long. If this site is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this site is a top-level site, and the name must be unique among top-level sites of the same account.',
          })
          .exactOptional(),
        siteContacts: z
          .array(SiteContactSchema)
          .meta({ description: 'Site contacts.' })
          .exactOptional(),
        siteSettings: SiteSettingsSchema.exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this site. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        videoSettings: SiteVideoSettingsSchema.exactOptional(),
      }),
    )
    .output(SiteSchema),
  getUserprofilesProfileIdSitesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/sites/{id}',
      tags: ['sites'],
      description: 'Gets one site by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SiteSchema),
  getUserprofilesProfileIdSizes: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/sizes',
      tags: ['sizes'],
      description:
        'Retrieves a list of sizes, possibly filtered. Retrieved sizes are globally unique and may include values not currently in use by your account. Due to this, the list of sizes returned by this method may differ from the list seen in the Trafficking UI.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(32767),
          )
          .exactOptional(),
        iabStandard: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(32767),
          )
          .exactOptional(),
      }),
    )
    .output(SizesListResponseSchema),
  postUserprofilesProfileIdSizes: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/sizes',
      tags: ['sizes'],
      description: 'Inserts a new size.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        height: z
          .int32()
          .meta({
            description: 'Height of this size. Acceptable values are 0 to 32767, inclusive.',
          })
          .exactOptional(),
        iab: z
          .boolean()
          .meta({ description: 'IAB standard size. This is a read-only, auto-generated field.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this size. This is a read-only, auto-generated field.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#size".',
          })
          .exactOptional(),
        width: z
          .int32()
          .meta({ description: 'Width of this size. Acceptable values are 0 to 32767, inclusive.' })
          .exactOptional(),
      }),
    )
    .output(SizeSchema),
  getUserprofilesProfileIdSizesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/sizes/{id}',
      tags: ['sizes'],
      description: 'Gets one size by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SizeSchema),
  getUserprofilesProfileIdSubaccounts: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/subaccounts',
      tags: ['subaccounts'],
      description: 'Gets a list of subaccounts, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(SubaccountsListResponseSchema),
  postUserprofilesProfileIdSubaccounts: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/subaccounts',
      tags: ['subaccounts'],
      description: 'Inserts a new subaccount.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        availablePermissionIds: z
          .array(z.string())
          .meta({ description: 'IDs of the available user role permissions for this subaccount.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this subaccount. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
          })
          .exactOptional(),
      }),
    )
    .output(SubaccountSchema),
  putUserprofilesProfileIdSubaccounts: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/subaccounts',
      tags: ['subaccounts'],
      description: 'Updates an existing subaccount.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        availablePermissionIds: z
          .array(z.string())
          .meta({ description: 'IDs of the available user role permissions for this subaccount.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'ID of this subaccount. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
          })
          .exactOptional(),
      }),
    )
    .output(SubaccountSchema),
  patchUserprofilesProfileIdSubaccounts: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/subaccounts',
      tags: ['subaccounts'],
      description: 'Updates an existing subaccount. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'ID of the account that contains this subaccount. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        availablePermissionIds: z
          .array(z.string())
          .meta({ description: 'IDs of the available user role permissions for this subaccount.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#subaccount".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this subaccount. This is a required field. Must be less than 128 characters long and be unique among subaccounts of the same account.',
          })
          .exactOptional(),
      }),
    )
    .output(SubaccountSchema),
  getUserprofilesProfileIdSubaccountsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/subaccounts/{id}',
      tags: ['subaccounts'],
      description: 'Gets one subaccount by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SubaccountSchema),
  getUserprofilesProfileIdTargetableRemarketingLists: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/targetableRemarketingLists',
      tags: ['targetableRemarketingLists'],
      description:
        'Retrieves a list of targetable remarketing lists, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        active: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(TargetableRemarketingListsListResponseSchema),
  getUserprofilesProfileIdTargetableRemarketingListsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/targetableRemarketingLists/{id}',
      tags: ['targetableRemarketingLists'],
      description: 'Gets one remarketing list by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TargetableRemarketingListSchema),
  getUserprofilesProfileIdTargetingTemplates: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/targetingTemplates',
      tags: ['targetingTemplates'],
      description:
        'Retrieves a list of targeting templates, optionally filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
    )
    .output(TargetingTemplatesListResponseSchema),
  postUserprofilesProfileIdTargetingTemplates: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/targetingTemplates',
      tags: ['targetingTemplates'],
      description: 'Inserts a new targeting template.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        dayPartTargeting: DayPartTargetingSchema.exactOptional(),
        geoTargeting: GeoTargetingSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this targeting template. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        keyValueTargetingExpression: KeyValueTargetingExpressionSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
          })
          .exactOptional(),
        languageTargeting: LanguageTargetingSchema.exactOptional(),
        listTargetingExpression: ListTargetingExpressionSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
          })
          .exactOptional(),
        technologyTargeting: TechnologyTargetingSchema.exactOptional(),
      }),
    )
    .output(TargetingTemplateSchema),
  putUserprofilesProfileIdTargetingTemplates: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/targetingTemplates',
      tags: ['targetingTemplates'],
      description: 'Updates an existing targeting template.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        dayPartTargeting: DayPartTargetingSchema.exactOptional(),
        geoTargeting: GeoTargetingSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'ID of this targeting template. This is a read-only, auto-generated field.',
          })
          .exactOptional(),
        keyValueTargetingExpression: KeyValueTargetingExpressionSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
          })
          .exactOptional(),
        languageTargeting: LanguageTargetingSchema.exactOptional(),
        listTargetingExpression: ListTargetingExpressionSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
          })
          .exactOptional(),
        technologyTargeting: TechnologyTargetingSchema.exactOptional(),
      }),
    )
    .output(TargetingTemplateSchema),
  patchUserprofilesProfileIdTargetingTemplates: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/targetingTemplates',
      tags: ['targetingTemplates'],
      description: 'Updates an existing targeting template. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
          })
          .exactOptional(),
        advertiserId: z
          .string()
          .meta({
            description:
              'Advertiser ID of this targeting template. This is a required field on insert and is read-only after insert.',
          })
          .exactOptional(),
        advertiserIdDimensionValue: DimensionValueSchema.exactOptional(),
        dayPartTargeting: DayPartTargetingSchema.exactOptional(),
        geoTargeting: GeoTargetingSchema.exactOptional(),
        keyValueTargetingExpression: KeyValueTargetingExpressionSchema.exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#targetingTemplate".',
          })
          .exactOptional(),
        languageTargeting: LanguageTargetingSchema.exactOptional(),
        listTargetingExpression: ListTargetingExpressionSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this targeting template. This field is required. It must be less than 256 characters long and unique within an advertiser.',
          })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this targeting template. This field, if left unset, will be auto-generated on insert and is read-only after insert.',
          })
          .exactOptional(),
        technologyTargeting: TechnologyTargetingSchema.exactOptional(),
      }),
    )
    .output(TargetingTemplateSchema),
  getUserprofilesProfileIdTargetingTemplatesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/targetingTemplates/{id}',
      tags: ['targetingTemplates'],
      description: 'Gets one targeting template by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TargetingTemplateSchema),
  getUserprofilesProfileIdUserRolePermissionGroups: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/userRolePermissionGroups',
      tags: ['userRolePermissionGroups'],
      description: 'Gets a list of all supported user role permission groups.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UserRolePermissionGroupsListResponseSchema),
  getUserprofilesProfileIdUserRolePermissionGroupsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/userRolePermissionGroups/{id}',
      tags: ['userRolePermissionGroups'],
      description: 'Gets one user role permission group by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UserRolePermissionGroupSchema),
  getUserprofilesProfileIdUserRolePermissions: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/userRolePermissions',
      tags: ['userRolePermissions'],
      description: 'Gets a list of user role permissions, possibly filtered.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(UserRolePermissionsListResponseSchema),
  getUserprofilesProfileIdUserRolePermissionsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/userRolePermissions/{id}',
      tags: ['userRolePermissions'],
      description: 'Gets one user role permission by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UserRolePermissionSchema),
  getUserprofilesProfileIdUserRoles: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/userRoles',
      tags: ['userRoles'],
      description:
        'Retrieves a list of user roles, possibly filtered. This method supports paging.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountUserRoleOnly: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        subaccountId: z.string().exactOptional(),
      }),
    )
    .output(UserRolesListResponseSchema),
  postUserprofilesProfileIdUserRoles: oc
    .route({
      method: 'POST',
      path: '/userprofiles/{profileId}/userRoles',
      tags: ['userRoles'],
      description: 'Inserts a new user role.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this user role. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        defaultUserRole: z
          .boolean()
          .meta({
            description:
              'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this user role. This is a read-only, auto-generated field.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
          })
          .exactOptional(),
        parentUserRoleId: z
          .string()
          .meta({
            description:
              'ID of the user role that this user role is based on or copied from. This is a required field.',
          })
          .exactOptional(),
        permissions: z
          .array(UserRolePermissionSchema)
          .meta({ description: 'List of permissions associated with this user role.' })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this user role. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
      }),
    )
    .output(UserRoleSchema),
  putUserprofilesProfileIdUserRoles: oc
    .route({
      method: 'PUT',
      path: '/userprofiles/{profileId}/userRoles',
      tags: ['userRoles'],
      description: 'Updates an existing user role.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this user role. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        defaultUserRole: z
          .boolean()
          .meta({
            description:
              'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'ID of this user role. This is a read-only, auto-generated field.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
          })
          .exactOptional(),
        parentUserRoleId: z
          .string()
          .meta({
            description:
              'ID of the user role that this user role is based on or copied from. This is a required field.',
          })
          .exactOptional(),
        permissions: z
          .array(UserRolePermissionSchema)
          .meta({ description: 'List of permissions associated with this user role.' })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this user role. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
      }),
    )
    .output(UserRoleSchema),
  patchUserprofilesProfileIdUserRoles: oc
    .route({
      method: 'PATCH',
      path: '/userprofiles/{profileId}/userRoles',
      tags: ['userRoles'],
      description: 'Updates an existing user role. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'Account ID of this user role. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
        defaultUserRole: z
          .boolean()
          .meta({
            description:
              'Whether this is a default user role. Default user roles are created by the system for the account/subaccount and cannot be modified or deleted. Each default user role comes with a basic set of preassigned permissions.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "dfareporting#userRole".',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of this user role. This is a required field. Must be less than 256 characters long. If this user role is under a subaccount, the name must be unique among sites of the same subaccount. Otherwise, this user role is a top-level user role, and the name must be unique among top-level user roles of the same account.',
          })
          .exactOptional(),
        parentUserRoleId: z
          .string()
          .meta({
            description:
              'ID of the user role that this user role is based on or copied from. This is a required field.',
          })
          .exactOptional(),
        permissions: z
          .array(UserRolePermissionSchema)
          .meta({ description: 'List of permissions associated with this user role.' })
          .exactOptional(),
        subaccountId: z
          .string()
          .meta({
            description:
              'Subaccount ID of this user role. This is a read-only field that can be left blank.',
          })
          .exactOptional(),
      }),
    )
    .output(UserRoleSchema),
  getUserprofilesProfileIdUserRolesId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/userRoles/{id}',
      tags: ['userRoles'],
      description: 'Gets one user role by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UserRoleSchema),
  deleteUserprofilesProfileIdUserRolesId: oc
    .route({
      method: 'DELETE',
      path: '/userprofiles/{profileId}/userRoles/{id}',
      tags: ['userRoles'],
      description: 'Deletes an existing user role.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  getUserprofilesProfileIdVideoFormats: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/videoFormats',
      tags: ['videoFormats'],
      description: 'Lists available video formats.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(VideoFormatsListResponseSchema),
  getUserprofilesProfileIdVideoFormatsId: oc
    .route({
      method: 'GET',
      path: '/userprofiles/{profileId}/videoFormats/{id}',
      tags: ['videoFormats'],
      description: 'Gets one video format by ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        profileId: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(VideoFormatSchema),
}
