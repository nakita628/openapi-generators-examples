import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ApplicationsApiUsageSchema,
  ApplicationsApplicationSchema,
  CommonModelsCoreSettingsConfigurationSchema,
  CommonModelsCoreSystemSchema,
  ConfigClanBannerClanBannerSourceSchema,
  ConfigGroupThemeSchema,
  ConfigUserThemeSchema,
  ContentContentItemPublicContractSchema,
  ContentModelsContentTypeDescriptionSchema,
  ContentNewsArticleRssResponseSchema,
  DestinyAdvancedAwaAuthorizationResultSchema,
  DestinyAdvancedAwaInitializeResponseSchema,
  DestinyAdvancedAwaPermissionRequestedSchema,
  DestinyAdvancedAwaUserResponseSchema,
  DestinyConfigDestinyManifestSchema,
  DestinyDefinitionsDestinyDefinitionSchema,
  DestinyDefinitionsDestinyEntitySearchResultSchema,
  DestinyDestinyEquipItemResultsSchema,
  DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema,
  DestinyHistoricalStatsDestinyActivityHistoryResultsSchema,
  DestinyHistoricalStatsDestinyAggregateActivityResultsSchema,
  DestinyHistoricalStatsDestinyClanAggregateStatSchema,
  DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema,
  DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema,
  DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema,
  DestinyHistoricalStatsDestinyLeaderboardSchema,
  DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema,
  DestinyMilestonesDestinyMilestoneContentSchema,
  DestinyMilestonesDestinyMilestoneSchema,
  DestinyMilestonesDestinyPublicMilestoneSchema,
  DestinyRequestsActionsDestinyInsertPlugsActionRequestSchema,
  DestinyRequestsActionsDestinyInsertPlugsFreeActionRequestSchema,
  DestinyRequestsActionsDestinyItemActionRequestSchema,
  DestinyRequestsActionsDestinyItemSetActionRequestSchema,
  DestinyRequestsActionsDestinyItemStateRequestSchema,
  DestinyRequestsActionsDestinyLoadoutActionRequestSchema,
  DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema,
  DestinyRequestsActionsDestinyPostmasterTransferRequestSchema,
  DestinyRequestsDestinyItemTransferRequestSchema,
  DestinyResponsesDestinyCharacterResponseSchema,
  DestinyResponsesDestinyCollectibleNodeDetailResponseSchema,
  DestinyResponsesDestinyItemChangeResponseSchema,
  DestinyResponsesDestinyItemResponseSchema,
  DestinyResponsesDestinyLinkedProfilesResponseSchema,
  DestinyResponsesDestinyProfileResponseSchema,
  DestinyResponsesDestinyPublicVendorsResponseSchema,
  DestinyResponsesDestinyVendorResponseSchema,
  DestinyResponsesDestinyVendorsResponseSchema,
  EntitiesEntityActionResultSchema,
  FireteamFireteamResponseSchema,
  ForumForumRecruitmentDetailSchema,
  ForumPostSearchResponseSchema,
  GlobalAlertSchema,
  GroupsV2GetGroupsForMemberResponseSchema,
  GroupsV2GroupApplicationResponseSchema,
  GroupsV2GroupMemberLeaveResultSchema,
  GroupsV2GroupMembershipSearchResponseSchema,
  GroupsV2GroupNameSearchRequestSchema,
  GroupsV2GroupOptionalConversationSchema,
  GroupsV2GroupPotentialMembershipSearchResponseSchema,
  GroupsV2GroupQuerySchema,
  GroupsV2GroupResponseSchema,
  GroupsV2GroupSearchResponseSchema,
  GroupsV2GroupV2CardSchema,
  SearchResultOfContentItemPublicContractSchema,
  SearchResultOfFireteamResponseSchema,
  SearchResultOfFireteamSummarySchema,
  SearchResultOfGroupBanSchema,
  SearchResultOfGroupEditHistorySchema,
  SearchResultOfGroupMemberApplicationSchema,
  SearchResultOfGroupMemberSchema,
  SearchResultOfTrendingEntrySchema,
  SocialFriendsBungieFriendListResponseSchema,
  SocialFriendsBungieFriendRequestListResponseSchema,
  SocialFriendsPlatformFriendResponseSchema,
  TagsModelsContractsTagResponseSchema,
  TokensBungieRewardDisplaySchema,
  TokensPartnerOfferClaimRequestSchema,
  TokensPartnerOfferSkuHistoryResponseSchema,
  TokensPartnerRewardHistoryResponseSchema,
  TrendingTrendingCategoriesSchema,
  TrendingTrendingDetailSchema,
  UserGeneralUserSchema,
  UserHardLinkedUserMembershipSchema,
  UserModelsGetCredentialTypesForAccountResponseSchema,
  UserUserInfoCardSchema,
  UserUserMembershipDataSchema,
  UserUserMembershipSchema,
  UserUserSearchResponseSchema,
} from './components'

export const contract = {
  getAppApiUsageApplicationId: oc
    .route({
      method: 'GET',
      path: '/App/ApiUsage/{applicationId}/',
      tags: ['App'],
      description:
        'Get API usage by application for time frame specified. You can go as far back as 30 days ago, and can ask for up to a 48 hour window of time in a single request. You must be authenticated with at least the ReadUserData permission to access this endpoint.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        applicationId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type({
        'Response?': ApplicationsApiUsageSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getAppFirstParty: oc
    .route({
      method: 'GET',
      path: '/App/FirstParty/',
      tags: ['App'],
      description: 'Get list of applications created by Bungie.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': type(ApplicationsApplicationSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getUserGetBungieNetUserByIdId: oc
    .route({
      method: 'GET',
      path: '/User/GetBungieNetUserById/{id}/',
      tags: ['User'],
      description: 'Loads a bungienet user by membership id.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': UserGeneralUserSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getUserGetSanitizedPlatformDisplayNamesMembershipId: oc
    .route({
      method: 'GET',
      path: '/User/GetSanitizedPlatformDisplayNames/{membershipId}/',
      tags: ['User'],
      description:
        'Gets a list of all display names linked to this membership id but sanitized (profanity filtered). Obeys all visibility rules of calling user and is heavily cached.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': type({ '[string]': 'string' }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getUserGetCredentialTypesForTargetAccountMembershipId: oc
    .route({
      method: 'GET',
      path: '/User/GetCredentialTypesForTargetAccount/{membershipId}/',
      tags: ['User'],
      description: 'Returns a list of credential types attached to the requested account',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': type(UserModelsGetCredentialTypesForAccountResponseSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getUserGetAvailableThemes: oc
    .route({
      method: 'GET',
      path: '/User/GetAvailableThemes/',
      tags: ['User'],
      description: 'Returns a list of all available user themes.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': type(ConfigUserThemeSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getUserGetMembershipsByIdMembershipIdMembershipType: oc
    .route({
      method: 'GET',
      path: '/User/GetMembershipsById/{membershipId}/{membershipType}/',
      tags: ['User'],
      description:
        'Returns a list of accounts associated with the supplied membership ID and membership type. This will include all linked accounts (even when hidden) if supplied credentials permit it.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
      }),
    )
    .output(
      type({
        'Response?': UserUserMembershipDataSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getUserGetMembershipsForCurrentUser: oc
    .route({
      method: 'GET',
      path: '/User/GetMembershipsForCurrentUser/',
      tags: ['User'],
      description:
        'Returns a list of accounts associated with signed in user. This is useful for OAuth implementations that do not give you access to the token response.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': UserUserMembershipDataSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getUserGetMembershipFromHardLinkedCredentialCrTypeCredential: oc
    .route({
      method: 'GET',
      path: '/User/GetMembershipFromHardLinkedCredential/{crType}/{credential}/',
      tags: ['User'],
      description:
        'Gets any hard linked membership given a credential. Only works for credentials that are public (just SteamID64 right now). Cross Save aware.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        credential: type('string'),
        crType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The types of credentials the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.CredentialType.',
          ),
      }),
    )
    .output(
      type({
        'Response?': UserHardLinkedUserMembershipSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getUserSearchPrefixDisplayNamePrefixPage: oc
    .route({
      method: 'GET',
      path: '/User/Search/Prefix/{displayNamePrefix}/{page}/',
      tags: ['User'],
      description:
        '[OBSOLETE] Do not use this to search users, use SearchByGlobalNamePost instead.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        displayNamePrefix: type('string'),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'Response?': UserUserSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postUserSearchGlobalNamePage: oc
    .route({
      method: 'POST',
      path: '/User/Search/GlobalName/{page}/',
      tags: ['User'],
      description:
        'Given the prefix of a global display name, returns all users who share that name.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'displayNamePrefix?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': UserUserSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getContentGetContentTypeType: oc
    .route({
      method: 'GET',
      path: '/Content/GetContentType/{type}/',
      tags: ['Content'],
      description: 'Gets an object describing a particular variant of content.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(type({ type: type('string') }))
    .output(
      type({
        'Response?': ContentModelsContentTypeDescriptionSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getContentGetContentByIdIdLocale: oc
    .route({
      method: 'GET',
      path: '/Content/GetContentById/{id}/{locale}/',
      tags: ['Content'],
      description: 'Returns a content item referenced by id',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        locale: type('string'),
        'head?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'Response?': ContentContentItemPublicContractSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getContentGetContentByTagAndTypeTagTypeLocale: oc
    .route({
      method: 'GET',
      path: '/Content/GetContentByTagAndType/{tag}/{type}/{locale}/',
      tags: ['Content'],
      description: 'Returns the newest item that matches a given tag and Content Type.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        locale: type('string'),
        tag: type('string'),
        type: type('string'),
        'head?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'Response?': ContentContentItemPublicContractSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getContentSearchLocale: oc
    .route({
      method: 'GET',
      path: '/Content/Search/{locale}/',
      tags: ['Content'],
      description:
        'Gets content based on querystring information passed in. Provides basic search and text search capabilities.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        locale: type('string'),
        'ctype?': type('string'),
        'currentpage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'head?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'searchtext?': type('string'),
        'source?': type('string'),
        'tag?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfContentItemPublicContractSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getContentSearchContentByTagAndTypeTagTypeLocale: oc
    .route({
      method: 'GET',
      path: '/Content/SearchContentByTagAndType/{tag}/{type}/{locale}/',
      tags: ['Content'],
      description: 'Searches for Content Items that match the given Tag and Content Type.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        locale: type('string'),
        tag: type('string'),
        type: type('string'),
        'currentpage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'head?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'itemsperpage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfContentItemPublicContractSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getContentSearchHelpArticlesSearchtextSize: oc
    .route({
      method: 'GET',
      path: '/Content/SearchHelpArticles/{searchtext}/{size}/',
      tags: ['Content'],
      description: 'Search for Help Articles.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(type({ searchtext: type('string'), size: type('string') }))
    .output(
      type({
        'Response?': type({}),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getContentRssNewsArticlesPageToken: oc
    .route({
      method: 'GET',
      path: '/Content/Rss/NewsArticles/{pageToken}/',
      tags: ['Content'],
      description: 'Returns a JSON string response that is the RSS feed for news articles.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        pageToken: type('string'),
        'categoryfilter?': type('string'),
        'includebody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'Response?': ContentNewsArticleRssResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilter: oc
    .route({
      method: 'GET',
      path: '/Forum/GetTopicsPaged/{page}/{pageSize}/{group}/{sort}/{quickDate}/{categoryFilter}/',
      tags: ['Forum'],
      description: 'Get topics from any forum.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        categoryFilter: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        group: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        pageSize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        quickDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        sort: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'locales?': type('string'),
        'tagstring?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilter: oc
    .route({
      method: 'GET',
      path: '/Forum/GetCoreTopicsPaged/{page}/{sort}/{quickDate}/{categoryFilter}/',
      tags: ['Forum'],
      description: 'Gets a listing of all topics marked as part of the core group.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        categoryFilter: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        quickDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        sort: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'locales?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortMode:
    oc
      .route({
        method: 'GET',
        path: '/Forum/GetPostsThreadedPaged/{parentPostId}/{page}/{pageSize}/{replySize}/{getParentPost}/{rootThreadMode}/{sortMode}/',
        tags: ['Forum'],
        description:
          'Returns a thread of posts at the given parent, optionally returning replies to those posts as well as the original parent.',
        successDescription:
          'Look at the Response property for more information about the nature of this response',
      })
      .input(
        type({
          getParentPost: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          page: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          pageSize: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          parentPostId: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          replySize: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          rootThreadMode: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          sortMode: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'showbanned?': type('string'),
        }),
      )
      .output(
        type({
          'Response?': ForumPostSearchResponseSchema,
          'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'ErrorStatus?': 'string',
          'Message?': 'string',
          'MessageData?': type({ '[string]': 'string' }),
          'DetailedErrorTrace?': 'string',
        }),
      ),
  getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortMode: oc
    .route({
      method: 'GET',
      path: '/Forum/GetPostsThreadedPagedFromChild/{childPostId}/{page}/{pageSize}/{replySize}/{rootThreadMode}/{sortMode}/',
      tags: ['Forum'],
      description:
        'Returns a thread of posts starting at the topicId of the input childPostId, optionally returning replies to those posts as well as the original parent.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        childPostId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        pageSize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        replySize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        rootThreadMode: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        sortMode: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'showbanned?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getForumGetPostAndParentChildPostId: oc
    .route({
      method: 'GET',
      path: '/Forum/GetPostAndParent/{childPostId}/',
      tags: ['Forum'],
      description: 'Returns the post specified and its immediate parent.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        childPostId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'showbanned?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getForumGetPostAndParentAwaitingApprovalChildPostId: oc
    .route({
      method: 'GET',
      path: '/Forum/GetPostAndParentAwaitingApproval/{childPostId}/',
      tags: ['Forum'],
      description:
        'Returns the post specified and its immediate parent of posts that are awaiting approval.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        childPostId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'showbanned?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getForumGetTopicForContentContentId: oc
    .route({
      method: 'GET',
      path: '/Forum/GetTopicForContent/{contentId}/',
      tags: ['Forum'],
      description: "Gets the post Id for the given content item's comments, if it exists.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        contentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getForumGetForumTagSuggestions: oc
    .route({
      method: 'GET',
      path: '/Forum/GetForumTagSuggestions/',
      tags: ['Forum'],
      description:
        'Gets tag suggestions based on partial text entry, matching them with other tags previously used in the forums.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(type({ 'partialtag?': type('string') }))
    .output(
      type({
        'Response?': type(TagsModelsContractsTagResponseSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getForumPollTopicId: oc
    .route({
      method: 'GET',
      path: '/Forum/Poll/{topicId}/',
      tags: ['Forum'],
      description: 'Gets the specified forum poll.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        topicId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postForumRecruitSummaries: oc
    .route({
      method: 'POST',
      path: '/Forum/Recruit/Summaries/',
      tags: ['Forum'],
      description:
        'Allows the caller to get a list of to 25 recruitment thread summary information objects.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).array(),
    )
    .output(
      type({
        'Response?': type(ForumForumRecruitmentDetailSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2GetAvailableAvatars: oc
    .route({
      method: 'GET',
      path: '/GroupV2/GetAvailableAvatars/',
      tags: ['GroupV2'],
      description: 'Returns a list of all available group avatars for the signed-in user.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': type({ '[string]': 'string' }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2GetAvailableThemes: oc
    .route({
      method: 'GET',
      path: '/GroupV2/GetAvailableThemes/',
      tags: ['GroupV2'],
      description: 'Returns a list of all available group themes.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': type(ConfigGroupThemeSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2GetUserClanInviteSettingMType: oc
    .route({
      method: 'GET',
      path: '/GroupV2/GetUserClanInviteSetting/{mType}/',
      tags: ['GroupV2'],
      description:
        "Gets the state of the user's clan invite preferences for a particular membership type - true if they wish to be invited to clans, false otherwise.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        mType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
      }),
    )
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2RecommendedGroupTypeCreateDateRange: oc
    .route({
      method: 'POST',
      path: '/GroupV2/Recommended/{groupType}/{createDateRange}/',
      tags: ['GroupV2'],
      description:
        'Gets groups recommended for you based on the groups to whom those you follow belong.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        createDateRange: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        groupType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'Response?': type(GroupsV2GroupV2CardSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2Search: oc
    .route({
      method: 'POST',
      path: '/GroupV2/Search/',
      tags: ['GroupV2'],
      description: 'Search for Groups.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(GroupsV2GroupQuerySchema)
    .output(
      type({
        'Response?': GroupsV2GroupSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2GroupId: oc
    .route({
      method: 'GET',
      path: '/GroupV2/{groupId}/',
      tags: ['GroupV2'],
      description: 'Get information about a specific group of the given ID.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': GroupsV2GroupResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2NameGroupNameGroupType: oc
    .route({
      method: 'GET',
      path: '/GroupV2/Name/{groupName}/{groupType}/',
      tags: ['GroupV2'],
      description: 'Get information about a specific group with the given name and type.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupName: type('string'),
        groupType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'Response?': GroupsV2GroupResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2NameV2: oc
    .route({
      method: 'POST',
      path: '/GroupV2/NameV2/',
      tags: ['GroupV2'],
      description:
        'Get information about a specific group with the given name and type. The POST version.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(GroupsV2GroupNameSearchRequestSchema)
    .output(
      type({
        'Response?': GroupsV2GroupResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2GroupIdOptionalConversations: oc
    .route({
      method: 'GET',
      path: '/GroupV2/{groupId}/OptionalConversations/',
      tags: ['GroupV2'],
      description: 'Gets a list of available optional conversation channels and their settings.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': type(GroupsV2GroupOptionalConversationSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdEdit: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Edit/',
      tags: ['GroupV2'],
      description:
        'Edit an existing group. You must have suitable permissions in the group to perform this operation. This latest revision will only edit the fields you pass in - pass null for properties you want to leave unaltered.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string'),
        'about?': type('string'),
        'motto?': type('string'),
        'theme?': type('string'),
        'avatarImageIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'tags?': type('string'),
        'isPublic?': type('boolean | null'),
        'membershipOption?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'isPublicTopicAdminOnly?': type('boolean | null'),
        'allowChat?': type('boolean | null'),
        'chatSecurity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'callsign?': type('string'),
        'locale?': type('string'),
        'homepage?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'enableInvitationMessagingForAdmins?': type('boolean | null'),
        'defaultPublicity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
      }),
    )
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdEditClanBanner: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/EditClanBanner/',
      tags: ['GroupV2'],
      description:
        "Edit an existing group's clan banner. You must have suitable permissions in the group to perform this operation. All fields are required.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'decalId?': type('number.integer >= 0 & number.integer <= 4294967295'),
        'decalColorId?': type('number.integer >= 0 & number.integer <= 4294967295'),
        'decalBackgroundColorId?': type('number.integer >= 0 & number.integer <= 4294967295'),
        'gonfalonId?': type('number.integer >= 0 & number.integer <= 4294967295'),
        'gonfalonColorId?': type('number.integer >= 0 & number.integer <= 4294967295'),
        'gonfalonDetailId?': type('number.integer >= 0 & number.integer <= 4294967295'),
        'gonfalonDetailColorId?': type('number.integer >= 0 & number.integer <= 4294967295'),
      }),
    )
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdEditFounderOptions: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/EditFounderOptions/',
      tags: ['GroupV2'],
      description:
        'Edit group options only available to a founder. You must have suitable permissions in the group to perform this operation.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'InvitePermissionOverride?': type('boolean | null').describe(
          "Minimum Member Level allowed to invite new members to group\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
        ),
        'UpdateCulturePermissionOverride?': type('boolean | null').describe(
          "Minimum Member Level allowed to update group culture\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
        ),
        'HostGuidedGamePermissionOverride?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Minimum Member Level allowed to host guided games\r\nAlways Allowed: Founder, Acting Founder, Admin\r\nAllowed Overrides: None, Member, Beginner\r\nDefault is Member for clans, None for groups, although this means nothing for groups.',
        ),
        'UpdateBannerPermissionOverride?': type('boolean | null').describe(
          "Minimum Member Level allowed to update banner\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
        ),
        'JoinLevel?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Level to join a member at when accepting an invite, application, or joining an open clan\r\nDefault is Beginner.',
        ),
      }),
    )
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdOptionalConversationsAdd: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/OptionalConversations/Add/',
      tags: ['GroupV2'],
      description:
        'Add a new optional conversation/chat channel. Requires admin permissions to the group.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'chatName?': type('string'),
        'chatSecurity?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'Response?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdOptionalConversationsEditConversationId: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/OptionalConversations/Edit/{conversationId}/',
      tags: ['GroupV2'],
      description:
        'Edit the settings of an optional conversation/chat channel. Requires admin permissions to the group.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        conversationId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'chatEnabled?': type('boolean | null'),
        'chatName?': type('string'),
        'chatSecurity?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
      }),
    )
    .output(
      type({
        'Response?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2GroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/GroupV2/{groupId}/Members/',
      tags: ['GroupV2'],
      description: 'Get the list of members in a given group.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        currentpage: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'memberType?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The member levels used by all V2 Groups API. Individual group types use their own mappings in their native storage (general uses BnetDbGroupMemberType and D2 clans use ClanMemberLevel), but they are all translated to this in the runtime api. These runtime values should NEVER be stored anywhere, so the values can be changed as necessary.',
          ),
        'nameSearch?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfGroupMemberSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2GroupIdAdminsAndFounder: oc
    .route({
      method: 'GET',
      path: '/GroupV2/{groupId}/AdminsAndFounder/',
      tags: ['GroupV2'],
      description: 'Get the list of members in a given group who are of admin level or higher.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        currentpage: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfGroupMemberSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberType: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/SetMembershipType/{memberType}/',
      tags: ['GroupV2'],
      description:
        'Edit the membership type of a given member. You must have suitable permissions in the group to perform this operation.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        memberType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The member levels used by all V2 Groups API. Individual group types use their own mappings in their native storage (general uses BnetDbGroupMemberType and D2 clans use ClanMemberLevel), but they are all translated to this in the runtime api. These runtime values should NEVER be stored anywhere, so the values can be changed as necessary.',
          ),
      }),
    )
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdMembersMembershipTypeMembershipIdKick: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Kick/',
      tags: ['GroupV2'],
      description:
        'Kick a member from the given group, forcing them to reapply if they wish to re-join the group. You must have suitable permissions in the group to perform this operation.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
      }),
    )
    .output(
      type({
        'Response?': GroupsV2GroupMemberLeaveResultSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdMembersMembershipTypeMembershipIdBan: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Ban/',
      tags: ['GroupV2'],
      description:
        'Bans the requested member from the requested group for the specified period of time.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'comment?': type('string'),
        'length?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdMembersMembershipTypeMembershipIdUnban: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Unban/',
      tags: ['GroupV2'],
      description: 'Unbans the requested member, allowing them to re-apply for membership.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
      }),
    )
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2GroupIdBanned: oc
    .route({
      method: 'GET',
      path: '/GroupV2/{groupId}/Banned/',
      tags: ['GroupV2'],
      description:
        'Get the list of banned members in a given group. Only accessible to group Admins and above. Not applicable to all groups. Check group features.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        currentpage: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfGroupBanSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2GroupIdEditHistory: oc
    .route({
      method: 'GET',
      path: '/GroupV2/{groupId}/EditHistory/',
      tags: ['GroupV2'],
      description:
        'Get the list of edits made to a given group. Only accessible to group Admins and above.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        currentpage: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfGroupEditHistorySchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNew: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Admin/AbdicateFoundership/{membershipType}/{founderIdNew}/',
      tags: ['GroupV2'],
      description:
        'An administrative method to allow the founder of a group or clan to give up their position to another admin permanently.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        founderIdNew: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
      }),
    )
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2GroupIdMembersPending: oc
    .route({
      method: 'GET',
      path: '/GroupV2/{groupId}/Members/Pending/',
      tags: ['GroupV2'],
      description:
        'Get the list of users who are awaiting a decision on their application to join a given group. Modified to include application info.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        currentpage: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfGroupMemberApplicationSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2GroupIdMembersInvitedIndividuals: oc
    .route({
      method: 'GET',
      path: '/GroupV2/{groupId}/Members/InvitedIndividuals/',
      tags: ['GroupV2'],
      description: 'Get the list of users who have been invited into the group.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        currentpage: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfGroupMemberApplicationSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdMembersApproveAll: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Members/ApproveAll/',
      tags: ['GroupV2'],
      description: 'Approve all of the pending users for the given group.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'message?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': type(EntitiesEntityActionResultSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdMembersDenyAll: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Members/DenyAll/',
      tags: ['GroupV2'],
      description: 'Deny all of the pending users for the given group.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'message?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': type(EntitiesEntityActionResultSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdMembersApproveList: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Members/ApproveList/',
      tags: ['GroupV2'],
      description: 'Approve all of the pending users for the given group.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'memberships?': type(UserUserMembershipSchema).array(),
        'message?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': type(EntitiesEntityActionResultSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdMembersApproveMembershipTypeMembershipId: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Members/Approve/{membershipType}/{membershipId}/',
      tags: ['GroupV2'],
      description:
        'Approve the given membershipId to join the group/clan as long as they have applied.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'message?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdMembersDenyList: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Members/DenyList/',
      tags: ['GroupV2'],
      description: 'Deny all of the pending users for the given group that match the passed-in .',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'memberships?': type(UserUserMembershipSchema).array(),
        'message?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': type(EntitiesEntityActionResultSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2UserMembershipTypeMembershipIdFilterGroupType: oc
    .route({
      method: 'GET',
      path: '/GroupV2/User/{membershipType}/{membershipId}/{filter}/{groupType}/',
      tags: ['GroupV2'],
      description: 'Get information about the groups that a given member has joined.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        filter: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        groupType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
      }),
    )
    .output(
      type({
        'Response?': GroupsV2GetGroupsForMemberResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2RecoverMembershipTypeMembershipIdGroupType: oc
    .route({
      method: 'GET',
      path: '/GroupV2/Recover/{membershipType}/{membershipId}/{groupType}/',
      tags: ['GroupV2'],
      description:
        'Allows a founder to manually recover a group they can see in game but not on bungie.net',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
      }),
    )
    .output(
      type({
        'Response?': GroupsV2GroupMembershipSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupType: oc
    .route({
      method: 'GET',
      path: '/GroupV2/User/Potential/{membershipType}/{membershipId}/{filter}/{groupType}/',
      tags: ['GroupV2'],
      description:
        'Get information about the groups that a given member has applied to or been invited to.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        filter: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        groupType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
      }),
    )
    .output(
      type({
        'Response?': GroupsV2GroupPotentialMembershipSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipId: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Members/IndividualInvite/{membershipType}/{membershipId}/',
      tags: ['GroupV2'],
      description: 'Invite a user to join this group.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'message?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': GroupsV2GroupApplicationResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipId: oc
    .route({
      method: 'POST',
      path: '/GroupV2/{groupId}/Members/IndividualInviteCancel/{membershipType}/{membershipId}/',
      tags: ['GroupV2'],
      description: 'Cancels a pending invitation to join a group.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
      }),
    )
    .output(
      type({
        'Response?': GroupsV2GroupApplicationResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postTokensPartnerForceDropsRepair: oc
    .route({
      method: 'POST',
      path: '/Tokens/Partner/ForceDropsRepair/',
      tags: ['Tokens'],
      description:
        'Twitch Drops self-repair function - scans twitch for drops not marked as fulfilled and resyncs them.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postTokensPartnerClaimOffer: oc
    .route({
      method: 'POST',
      path: '/Tokens/Partner/ClaimOffer/',
      tags: ['Tokens'],
      description: 'Claim a partner offer as the authenticated user.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(TokensPartnerOfferClaimRequestSchema)
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipId: oc
    .route({
      method: 'POST',
      path: '/Tokens/Partner/ApplyMissingOffers/{partnerApplicationId}/{targetBnetMembershipId}/',
      tags: ['Tokens'],
      description:
        'Apply a partner offer to the targeted user. This endpoint does not claim a new offer, but any already claimed offers will be applied to the game if not already.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        partnerApplicationId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        targetBnetMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipId: oc
    .route({
      method: 'GET',
      path: '/Tokens/Partner/History/{partnerApplicationId}/{targetBnetMembershipId}/',
      tags: ['Tokens'],
      description:
        'Returns the partner sku and offer history of the targeted user. Elevated permissions are required to see users that are not yourself.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        partnerApplicationId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        targetBnetMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': type(TokensPartnerOfferSkuHistoryResponseSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationId: oc
    .route({
      method: 'GET',
      path: '/Tokens/Partner/History/{targetBnetMembershipId}/Application/{partnerApplicationId}/',
      tags: ['Tokens'],
      description:
        'Returns the partner rewards history of the targeted user, both partner offers and Twitch drops.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        partnerApplicationId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        targetBnetMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': TokensPartnerRewardHistoryResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getTokensRewardsGetRewardsForUserMembershipId: oc
    .route({
      method: 'GET',
      path: '/Tokens/Rewards/GetRewardsForUser/{membershipId}/',
      tags: ['Tokens'],
      description: 'Returns the bungie rewards for the targeted user.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': type({ '[string]': TokensBungieRewardDisplaySchema }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipType: oc
    .route({
      method: 'GET',
      path: '/Tokens/Rewards/GetRewardsForPlatformUser/{membershipId}/{membershipType}/',
      tags: ['Tokens'],
      description:
        'Returns the bungie rewards for the targeted user when a platform membership Id and Type are used.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
      }),
    )
    .output(
      type({
        'Response?': type({ '[string]': TokensBungieRewardDisplaySchema }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getTokensRewardsBungieRewards: oc
    .route({
      method: 'GET',
      path: '/Tokens/Rewards/BungieRewards/',
      tags: ['Tokens'],
      description: 'Returns a list of the current bungie rewards',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': type({ '[string]': TokensBungieRewardDisplaySchema }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2Manifest: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Manifest/',
      tags: ['Destiny2'],
      description: 'Returns the current version of the manifest as a json object.',
      successDescription:
        'DestinyManifest is the external-facing contract for just the properties needed by those calling the Destiny Platform.',
    })
    .output(
      type({
        'Response?': DestinyConfigDestinyManifestSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2ManifestEntityTypeHashIdentifier: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Manifest/{entityType}/{hashIdentifier}/',
      tags: ['Destiny2'],
      description:
        "Returns the static definition of an entity of the given Type and hash identifier. Examine the API Documentation for the Type Names of entities that have their own definitions. Note that the return type will always *inherit from* DestinyDefinition, but the specific type returned will be the requested entity type if it can be found. Please don't use this as a chatty alternative to the Manifest database if you require large sets of data, but for simple and one-off accesses this should be handy.",
      successDescription: 'Provides common properties for destiny definitions.',
    })
    .input(
      type({
        entityType: type('string'),
        hashIdentifier: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 4294967295'),
      }),
    )
    .output(
      type({
        'Response?': DestinyDefinitionsDestinyDefinitionSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2SearchDestinyPlayerByBungieNameMembershipType: oc
    .route({
      method: 'POST',
      path: '/Destiny2/SearchDestinyPlayerByBungieName/{membershipType}/',
      tags: ['Destiny2'],
      description:
        'Returns a list of Destiny memberships given a global Bungie Display Name. This method will hide overridden memberships due to cross save.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'displayName?': type('string'),
        'displayNameCode?': type('number.integer'),
      }),
    )
    .output(
      type({
        'Response?': type(UserUserInfoCardSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeProfileMembershipIdLinkedProfiles: oc
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Profile/{membershipId}/LinkedProfiles/',
      tags: ['Destiny2'],
      description:
        'Returns a summary information about all profiles linked to the requesting membership type/membership ID that have valid Destiny information. The passed-in Membership Type/Membership ID may be a Bungie.Net membership or a Destiny membership. It only returns the minimal amount of data to begin making more substantive requests, but will hopefully serve as a useful alternative to UserServices for people who just care about Destiny data. Note that it will only return linked accounts whose linkages you are allowed to view.',
      successDescription:
        'I know what you seek. You seek linked accounts. Found them, you have.\r\nThis contract returns a minimal amount of data about Destiny Accounts that are linked through your Bungie.Net account. We will not return accounts in this response whose',
    })
    .input(
      type({
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'getAllMemberships?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'Response?': DestinyResponsesDestinyLinkedProfilesResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeProfileDestinyMembershipId: oc
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/',
      tags: ['Destiny2'],
      description: 'Returns Destiny Profile information for the supplied membership.',
      successDescription:
        'The response for GetDestinyProfile, with components for character and item-level data.',
    })
    .input(
      type({
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
      }),
    )
    .output(
      type({
        'Response?': DestinyResponsesDestinyProfileResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterId: oc
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Character/{characterId}/',
      tags: ['Destiny2'],
      description: 'Returns character information for the supplied character.',
      successDescription:
        'The response contract for GetDestinyCharacter, with components that can be returned for character and item-level data.',
    })
    .input(
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
      }),
    )
    .output(
      type({
        'Response?': DestinyResponsesDestinyCharacterResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2ClanGroupIdWeeklyRewardState: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Clan/{groupId}/WeeklyRewardState/',
      tags: ['Destiny2'],
      description:
        'Returns information on the weekly clan rewards and if the clan has earned them or not. Note that this will always report rewards as not redeemed.',
      successDescription:
        'Represents a runtime instance of a user\'s milestone status. Live Milestone data should be combined with DestinyMilestoneDefinition data to show the user a picture of what is available for them to do in the game, and their status in regards to said "things to do." Consider it a big, wonky to-do list, or Advisors 3.0 for those who remember the Destiny 1 API.',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': DestinyMilestonesDestinyMilestoneSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2ClanClanBannerDictionary: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Clan/ClanBannerDictionary/',
      tags: ['Destiny2'],
      description: 'Returns the dictionary of values for the Clan Banner',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': ConfigClanBannerClanBannerSourceSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceId: oc
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Item/{itemInstanceId}/',
      tags: ['Destiny2'],
      description:
        'Retrieve the details of an instanced Destiny Item. An instanced Destiny item is one with an ItemInstanceId. Non-instanced items, such as materials, have no useful instance-specific details and thus are not queryable here.',
      successDescription:
        'The response object for retrieving an individual instanced item. None of these components are relevant for an item that doesn\'t have an "itemInstanceId": for those, get your information from the DestinyInventoryDefinition.',
    })
    .input(
      type({
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        itemInstanceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
      }),
    )
    .output(
      type({
        'Response?': DestinyResponsesDestinyItemResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendors: oc
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Character/{characterId}/Vendors/',
      tags: ['Destiny2'],
      description:
        'Get currently available vendors from the list of vendors that can possibly have rotating inventory. Note that this does not include things like preview vendors and vendors-as-kiosks, neither of whom have rotating/dynamic inventories. Use their definitions as-is for those.',
      successDescription: 'A response containing all of the components for all requested vendors.',
    })
    .input(
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
        'filter?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Indicates the type of filter to apply to Vendor results.'),
      }),
    )
    .output(
      type({
        'Response?': DestinyResponsesDestinyVendorsResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHash: oc
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Character/{characterId}/Vendors/{vendorHash}/',
      tags: ['Destiny2'],
      description: 'Get the details of a specific Vendor.',
      successDescription: 'A response containing all of the components for a vendor.',
    })
    .input(
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        vendorHash: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 4294967295'),
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
      }),
    )
    .output(
      type({
        'Response?': DestinyResponsesDestinyVendorResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2Vendors: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Vendors/',
      tags: ['Destiny2', 'Preview'],
      description:
        "Get items available from vendors where the vendors have items for sale that are common for everyone. If any portion of the Vendor's available inventory is character or account specific, we will be unable to return their data from this endpoint due to the way that available inventory is computed. As I am often guilty of saying: 'It's a long story...'",
      successDescription:
        "A response containing all valid components for the public Vendors endpoint.\r\n It is a decisively smaller subset of data compared to what we can get when we know the specific user making the request.\r\n If you want any of the other data - item details, whether or not you can buy it, etc... you'll have to call in the context of a character. I know, sad but true.",
    })
    .input(
      type({
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
      }),
    )
    .output(
      type({
        'Response?': DestinyResponsesDestinyPublicVendorsResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHash:
    oc
      .route({
        method: 'GET',
        path: '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Character/{characterId}/Collectibles/{collectiblePresentationNodeHash}/',
        tags: ['Destiny2'],
        description:
          'Given a Presentation Node that has Collectibles as direct descendants, this will return item details about those descendants in the context of the requesting character.',
        successDescription:
          'Returns the detailed information about a Collectible Presentation Node and any Collectibles that are direct descendants.',
      })
      .input(
        type({
          characterId: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          collectiblePresentationNodeHash: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 4294967295'),
          destinyMembershipId: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          membershipType: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe(
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            ),
          'components?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                .describe(
                  'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                ),
            ).array(),
          ),
        }),
      )
      .output(
        type({
          'Response?': DestinyResponsesDestinyCollectibleNodeDetailResponseSchema,
          'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'ErrorStatus?': 'string',
          'Message?': 'string',
          'MessageData?': type({ '[string]': 'string' }),
          'DetailedErrorTrace?': 'string',
        }),
      ),
  postDestiny2ActionsItemsTransferItem: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Actions/Items/TransferItem/',
      tags: ['Destiny2'],
      description:
        "Transfer an item to/from your vault. You must have a valid Destiny account. You must also pass BOTH a reference AND an instance ID if it's an instanced item. itshappening.gif",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyRequestsDestinyItemTransferRequestSchema)
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2ActionsItemsPullFromPostmaster: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Actions/Items/PullFromPostmaster/',
      tags: ['Destiny2'],
      description:
        "Extract an item from the Postmaster, with whatever implications that may entail. You must have a valid Destiny account. You must also pass BOTH a reference AND an instance ID if it's an instanced item.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyRequestsActionsDestinyPostmasterTransferRequestSchema)
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2ActionsItemsEquipItem: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Actions/Items/EquipItem/',
      tags: ['Destiny2'],
      description:
        'Equip an item. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyRequestsActionsDestinyItemActionRequestSchema)
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2ActionsItemsEquipItems: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Actions/Items/EquipItems/',
      tags: ['Destiny2'],
      description:
        'Equip a list of items by itemInstanceIds. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline. Any items not found on your character will be ignored.',
      successDescription:
        'The results of a bulk Equipping operation performed through the Destiny API.',
    })
    .input(DestinyRequestsActionsDestinyItemSetActionRequestSchema)
    .output(
      type({
        'Response?': DestinyDestinyEquipItemResultsSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2ActionsLoadoutsEquipLoadout: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Actions/Loadouts/EquipLoadout/',
      tags: ['Destiny2'],
      description:
        'Equip a loadout. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyRequestsActionsDestinyLoadoutActionRequestSchema)
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2ActionsLoadoutsSnapshotLoadout: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Actions/Loadouts/SnapshotLoadout/',
      tags: ['Destiny2'],
      description: 'Snapshot a loadout with the currently equipped items.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema)
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2ActionsLoadoutsUpdateLoadoutIdentifiers: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Actions/Loadouts/UpdateLoadoutIdentifiers/',
      tags: ['Destiny2'],
      description: 'Update the color, icon, and name of a loadout.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema)
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2ActionsLoadoutsClearLoadout: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Actions/Loadouts/ClearLoadout/',
      tags: ['Destiny2'],
      description: 'Clear the identifiers and items of a loadout.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyRequestsActionsDestinyLoadoutActionRequestSchema)
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2ActionsItemsSetLockState: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Actions/Items/SetLockState/',
      tags: ['Destiny2'],
      description:
        'Set the Lock State for an instanced item. You must have a valid Destiny Account.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyRequestsActionsDestinyItemStateRequestSchema)
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2ActionsItemsSetTrackedState: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Actions/Items/SetTrackedState/',
      tags: ['Destiny2'],
      description:
        "Set the Tracking State for an instanced item, if that item is a Quest or Bounty. You must have a valid Destiny Account. Yeah, it's an item.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyRequestsActionsDestinyItemStateRequestSchema)
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2ActionsItemsInsertSocketPlug: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Actions/Items/InsertSocketPlug/',
      tags: ['Destiny2', 'Preview'],
      description:
        "Insert a plug into a socketed item. I know how it sounds, but I assure you it's much more G-rated than you might be guessing. We haven't decided yet whether this will be able to insert plugs that have side effects, but if we do it will require special scope permission for an application attempting to do so. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline. Request must include proof of permission for 'InsertPlugs' from the account owner.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyRequestsActionsDestinyInsertPlugsActionRequestSchema)
    .output(
      type({
        'Response?': DestinyResponsesDestinyItemChangeResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2ActionsItemsInsertSocketPlugFree: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Actions/Items/InsertSocketPlugFree/',
      tags: ['Destiny2', 'Preview'],
      description:
        "Insert a 'free' plug into an item's socket. This does not require 'Advanced Write Action' authorization and is available to 3rd-party apps, but will only work on 'free and reversible' socket actions (Perks, Armor Mods, Shaders, Ornaments, etc.). You must have a valid Destiny Account, and the character must either be in a social space, in orbit, or offline.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyRequestsActionsDestinyInsertPlugsFreeActionRequestSchema)
    .output(
      type({
        'Response?': DestinyResponsesDestinyItemChangeResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2StatsPostGameCarnageReportActivityId: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Stats/PostGameCarnageReport/{activityId}/',
      tags: ['Destiny2'],
      description: 'Gets the available post game carnage report for the activity ID.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        activityId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2StatsPostGameCarnageReportActivityIdReport: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Stats/PostGameCarnageReport/{activityId}/Report/',
      tags: ['Destiny2'],
      description:
        'Report a player that you met in an activity that was engaging in ToS-violating activities. Both you and the offending player must have played in the activityId passed in. Please use this judiciously and only when you have strong suspicions of violation, pretty please.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        activityId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'reasonCategoryHashes?': type('number.integer >= 0 & number.integer <= 4294967295')
          .array()
          .describe(
            "So you've decided to report someone instead of cursing them and their descendants. Well, okay then. This is the category or categorie(s) of infractions for which you are reporting the user. These are hash identifiers that map to DestinyReportReasonCategoryDefinition entries.",
          ),
        'reasonHashes?': type('number.integer >= 0 & number.integer <= 4294967295')
          .array()
          .describe(
            'If applicable, provide a more specific reason(s) within the general category of problems provided by the reasonHash. This is also an identifier for a reason. All reasonHashes provided must be children of at least one the reasonCategoryHashes provided.',
          ),
        'offendingCharacterId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Within the PGCR provided when calling the Reporting endpoint, this should be the character ID of the user that you thought was violating terms of use. They must exist in the PGCR provided.',
          ),
      }),
    )
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2StatsDefinition: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Stats/Definition/',
      tags: ['Destiny2'],
      description: 'Gets historical stats definitions.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': type({
          '[string]': DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema,
        }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2StatsLeaderboardsClansGroupId: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Stats/Leaderboards/Clans/{groupId}/',
      tags: ['Destiny2', 'Preview'],
      description:
        "Gets leaderboards with the signed in user's friends and the supplied destinyMembershipId as the focus. PREVIEW: This endpoint is still in beta, and may experience rough edges. The schema is in final form, but there may be bugs that prevent desirable operation.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxtop?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'modes?': type('string'),
        'statid?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': type({
          '[string]': type({ '[string]': DestinyHistoricalStatsDestinyLeaderboardSchema }),
        }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2StatsAggregateClanStatsGroupId: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Stats/AggregateClanStats/{groupId}/',
      tags: ['Destiny2', 'Preview'],
      description:
        'Gets aggregated stats for a clan using the same categories as the clan leaderboards. PREVIEW: This endpoint is still in beta, and may experience rough edges. The schema is in final form, but there may be bugs that prevent desirable operation.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'modes?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': type(DestinyHistoricalStatsDestinyClanAggregateStatSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboards: oc
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Stats/Leaderboards/',
      tags: ['Destiny2', 'Preview'],
      description:
        "Gets leaderboards with the signed in user's friends and the supplied destinyMembershipId as the focus. PREVIEW: This endpoint has not yet been implemented. It is being returned for a preview of future functionality, and for public comment/suggestion/preparation.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'maxtop?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'modes?': type('string'),
        'statid?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': type({
          '[string]': type({ '[string]': DestinyHistoricalStatsDestinyLeaderboardSchema }),
        }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterId: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Stats/Leaderboards/{membershipType}/{destinyMembershipId}/{characterId}/',
      tags: ['Destiny2', 'Preview'],
      description:
        "Gets leaderboards with the signed in user's friends and the supplied destinyMembershipId as the focus. PREVIEW: This endpoint is still in beta, and may experience rough edges. The schema is in final form, but there may be bugs that prevent desirable operation.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'maxtop?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'modes?': type('string'),
        'statid?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': type({
          '[string]': type({ '[string]': DestinyHistoricalStatsDestinyLeaderboardSchema }),
        }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2ArmorySearchTypeSearchTerm: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Armory/Search/{type}/{searchTerm}/',
      tags: ['Destiny2'],
      description: 'Gets a page list of Destiny items.',
      successDescription:
        "The results of a search for Destiny content. This will be improved on over time, I've been doing some experimenting to see what might be useful.",
    })
    .input(
      type({
        searchTerm: type('string'),
        type: type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'Response?': DestinyDefinitionsDestinyEntitySearchResultSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStats: oc
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/',
      tags: ['Destiny2'],
      description: 'Gets historical stats for indicated character.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'dayend?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'daystart?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'groups?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
              ),
          ).array(),
        ),
        'modes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
              ),
          ).array(),
        ),
        'periodType?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'Response?': type({
          '[string]': DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema,
        }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeAccountDestinyMembershipIdStats: oc
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Stats/',
      tags: ['Destiny2'],
      description:
        'Gets aggregate historical stats organized around each character for a given account.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'groups?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
              ),
          ).array(),
        ),
      }),
    )
    .output(
      type({
        'Response?': DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivities: oc
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/Activities/',
      tags: ['Destiny2'],
      description: 'Gets activity history stats for indicated character.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'mode?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'Response?': DestinyHistoricalStatsDestinyActivityHistoryResultsSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeapons: oc
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/UniqueWeapons/',
      tags: ['Destiny2'],
      description: 'Gets details about unique weapon usage, including all exotic weapons.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
      }),
    )
    .output(
      type({
        'Response?': DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStats:
    oc
      .route({
        method: 'GET',
        path: '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/AggregateActivityStats/',
        tags: ['Destiny2'],
        description:
          'Gets all activities the character has participated in together with aggregate statistics for those activities.',
        successDescription:
          'Look at the Response property for more information about the nature of this response',
      })
      .input(
        type({
          characterId: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          destinyMembershipId: type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          membershipType: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe(
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            ),
        }),
      )
      .output(
        type({
          'Response?': DestinyHistoricalStatsDestinyAggregateActivityResultsSchema,
          'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'ErrorStatus?': 'string',
          'Message?': 'string',
          'MessageData?': type({ '[string]': 'string' }),
          'DetailedErrorTrace?': 'string',
        }),
      ),
  getDestiny2MilestonesMilestoneHashContent: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Milestones/{milestoneHash}/Content/',
      tags: ['Destiny2'],
      description:
        'Gets custom localized content for the milestone of the given hash, if it exists.',
      successDescription:
        'Represents localized, extended content related to Milestones. This is intentionally returned by a separate endpoint and not with Character-level Milestone data because we do not put localized data into standard Destiny responses, both for brevity of response and for caching purposes. If you really need this data, hit the Milestone Content endpoint.',
    })
    .input(
      type({
        milestoneHash: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 4294967295'),
      }),
    )
    .output(
      type({
        'Response?': DestinyMilestonesDestinyMilestoneContentSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2Milestones: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Milestones/',
      tags: ['Destiny2'],
      description: 'Gets public information about currently available Milestones.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': type({ '[string]': DestinyMilestonesDestinyPublicMilestoneSchema }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2AwaInitialize: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Awa/Initialize/',
      tags: ['Destiny2'],
      description: 'Initialize a request to perform an advanced write action.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyAdvancedAwaPermissionRequestedSchema)
    .output(
      type({
        'Response?': DestinyAdvancedAwaInitializeResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postDestiny2AwaAwaProvideAuthorizationResult: oc
    .route({
      method: 'POST',
      path: '/Destiny2/Awa/AwaProvideAuthorizationResult/',
      tags: ['Destiny2'],
      description:
        'Provide the result of the user interaction. Called by the Bungie Destiny App to approve or reject a request.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(DestinyAdvancedAwaUserResponseSchema)
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getDestiny2AwaGetActionTokenCorrelationId: oc
    .route({
      method: 'GET',
      path: '/Destiny2/Awa/GetActionToken/{correlationId}/',
      tags: ['Destiny2'],
      description: 'Returns the action token if user approves the request.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(type({ correlationId: type('string') }))
    .output(
      type({
        'Response?': DestinyAdvancedAwaAuthorizationResultSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getCommunityContentGetSortMediaFilterPage: oc
    .route({
      method: 'GET',
      path: '/CommunityContent/Get/{sort}/{mediaFilter}/{page}/',
      tags: ['CommunityContent'],
      description: 'Returns community content.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        mediaFilter: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        sort: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'Response?': ForumPostSearchResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getTrendingCategories: oc
    .route({
      method: 'GET',
      path: '/Trending/Categories/',
      tags: ['Trending'],
      description:
        'Returns trending items for Bungie.net, collapsed into the first page of items per category. For pagination within a category, call GetTrendingCategory.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': TrendingTrendingCategoriesSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getTrendingCategoriesCategoryIdPageNumber: oc
    .route({
      method: 'GET',
      path: '/Trending/Categories/{categoryId}/{pageNumber}/',
      tags: ['Trending'],
      description: 'Returns paginated lists of trending items for a category.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        categoryId: type('string'),
        pageNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfTrendingEntrySchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getTrendingDetailsTrendingEntryTypeIdentifier: oc
    .route({
      method: 'GET',
      path: '/Trending/Details/{trendingEntryType}/{identifier}/',
      tags: ['Trending'],
      description:
        'Returns the detailed results for a specific trending entry. Note that trending entries are uniquely identified by a combination of *both* the TrendingEntryType *and* the identifier: the identifier alone is not guaranteed to be globally unique.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        identifier: type('string'),
        trendingEntryType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The known entity types that you can have returned from Trending.'),
      }),
    )
    .output(
      type({
        'Response?': TrendingTrendingDetailSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getFireteamClanGroupIdActiveCount: oc
    .route({
      method: 'GET',
      path: '/Fireteam/Clan/{groupId}/ActiveCount/',
      tags: ['Fireteam'],
      description:
        'Gets a count of all active non-public fireteams for the specified clan. Maximum value returned is 25.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPage: oc
    .route({
      method: 'GET',
      path: '/Fireteam/Clan/{groupId}/Available/{platform}/{activityType}/{dateRange}/{slotFilter}/{publicOnly}/{page}/',
      tags: ['Fireteam'],
      description:
        "Gets a listing of all of this clan's fireteams that are have available slots. Caller is not checked for join criteria so caching is maximized.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        activityType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateRange: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        platform: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        publicOnly: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        slotFilter: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'excludeImmediate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'langFilter?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfFireteamSummarySchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPage: oc
    .route({
      method: 'GET',
      path: '/Fireteam/Search/Available/{platform}/{activityType}/{dateRange}/{slotFilter}/{page}/',
      tags: ['Fireteam'],
      description:
        'Gets a listing of all public fireteams starting now with open slots. Caller is not checked for join criteria so caching is maximized.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        activityType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateRange: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        platform: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        slotFilter: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'excludeImmediate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'langFilter?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfFireteamSummarySchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getFireteamClanGroupIdMyPlatformIncludeClosedPage: oc
    .route({
      method: 'GET',
      path: '/Fireteam/Clan/{groupId}/My/{platform}/{includeClosed}/{page}/',
      tags: ['Fireteam'],
      description:
        'Gets a listing of all fireteams that caller is an applicant, a member, or an alternate of.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        includeClosed: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        platform: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'groupFilter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'langFilter?': type('string'),
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfFireteamResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getFireteamClanGroupIdSummaryFireteamId: oc
    .route({
      method: 'GET',
      path: '/Fireteam/Clan/{groupId}/Summary/{fireteamId}/',
      tags: ['Fireteam'],
      description: 'Gets a specific fireteam.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        fireteamId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'Response?': FireteamFireteamResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getSocialFriends: oc
    .route({
      method: 'GET',
      path: '/Social/Friends/',
      tags: ['Social'],
      description: 'Returns your Bungie Friend list',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': SocialFriendsBungieFriendListResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getSocialFriendsRequests: oc
    .route({
      method: 'GET',
      path: '/Social/Friends/Requests/',
      tags: ['Social'],
      description: 'Returns your friend request queue.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': SocialFriendsBungieFriendRequestListResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postSocialFriendsAddMembershipId: oc
    .route({
      method: 'POST',
      path: '/Social/Friends/Add/{membershipId}/',
      tags: ['Social'],
      description:
        "Requests a friend relationship with the target user. Any of the target user's linked membership ids are valid inputs.",
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(type({ membershipId: type('string') }))
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postSocialFriendsRequestsAcceptMembershipId: oc
    .route({
      method: 'POST',
      path: '/Social/Friends/Requests/Accept/{membershipId}/',
      tags: ['Social'],
      description:
        'Accepts a friend relationship with the target user. The user must be on your incoming friend request list, though no error will occur if they are not.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(type({ membershipId: type('string') }))
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postSocialFriendsRequestsDeclineMembershipId: oc
    .route({
      method: 'POST',
      path: '/Social/Friends/Requests/Decline/{membershipId}/',
      tags: ['Social'],
      description:
        'Declines a friend relationship with the target user. The user must be on your incoming friend request list, though no error will occur if they are not.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(type({ membershipId: type('string') }))
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postSocialFriendsRemoveMembershipId: oc
    .route({
      method: 'POST',
      path: '/Social/Friends/Remove/{membershipId}/',
      tags: ['Social'],
      description:
        'Remove a friend relationship with the target user. The user must be on your friend list, though no error will occur if they are not.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(type({ membershipId: type('string') }))
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  postSocialFriendsRequestsRemoveMembershipId: oc
    .route({
      method: 'POST',
      path: '/Social/Friends/Requests/Remove/{membershipId}/',
      tags: ['Social'],
      description:
        'Remove a friend relationship with the target user. The user must be on your outgoing request friend list, though no error will occur if they are not.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(type({ membershipId: type('string') }))
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getSocialPlatformFriendsFriendPlatformPage: oc
    .route({
      method: 'GET',
      path: '/Social/PlatformFriends/{friendPlatform}/{page}/',
      tags: ['Social'],
      description:
        'Gets the platform friend of the requested type, with additional information if they have Bungie accounts. Must have a recent login session with said platform.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        friendPlatform: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        page: type('string'),
      }),
    )
    .output(
      type({
        'Response?': SocialFriendsPlatformFriendResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGetAvailableLocales: oc
    .route({
      method: 'GET',
      path: '/GetAvailableLocales/',
      tags: [''],
      description: 'List of available localization cultures',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': type({ '[string]': 'string' }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/Settings/',
      tags: [''],
      description: 'Get the common settings used by the Bungie.Net environment.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': CommonModelsCoreSettingsConfigurationSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getUserSystemOverrides: oc
    .route({
      method: 'GET',
      path: '/UserSystemOverrides/',
      tags: [''],
      description:
        'Get the user-specific system overrides that should be respected alongside common systems.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .output(
      type({
        'Response?': type({ '[string]': CommonModelsCoreSystemSchema }),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
  getGlobalAlerts: oc
    .route({
      method: 'GET',
      path: '/GlobalAlerts/',
      tags: [''],
      description:
        'Gets any active global alert for display in the forum banners, help pages, etc. Usually used for DOC alerts.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      type({
        'includestreaming?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'Response?': type(GlobalAlertSchema).array(),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    ),
}
