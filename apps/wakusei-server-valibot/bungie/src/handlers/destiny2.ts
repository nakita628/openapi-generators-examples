import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConfigClanBannerClanBannerSourceSchema,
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
  UserUserInfoCardSchema,
} from '../components'

export const getDestiny2Manifest = os
  .route({
    method: 'GET',
    path: '/Destiny2/Manifest/',
    tags: ['Destiny2'],
    description: 'Returns the current version of the manifest as a json object.',
    successDescription:
      'DestinyManifest is the external-facing contract for just the properties needed by those calling the Destiny Platform.',
  })
  .output(
    v.partial(
      v.object({
        Response: DestinyConfigDestinyManifestSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2ManifestEntityTypeHashIdentifier = os
  .route({
    method: 'GET',
    path: '/Destiny2/Manifest/{entityType}/{hashIdentifier}/',
    tags: ['Destiny2'],
    description:
      "Returns the static definition of an entity of the given Type and hash identifier. Examine the API Documentation for the Type Names of entities that have their own definitions. Note that the return type will always *inherit from* DestinyDefinition, but the specific type returned will be the requested entity type if it can be found. Please don't use this as a chatty alternative to the Manifest database if you require large sets of data, but for simple and one-off accesses this should be handy.",
    successDescription: 'Provides common properties for destiny definitions.',
  })
  .input(
    v.object({
      entityType: v.string(),
      hashIdentifier: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 4294967295 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(4294967295),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: DestinyDefinitionsDestinyDefinitionSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2SearchDestinyPlayerByBungieNameMembershipType = os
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
    v.object({
      membershipType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        ),
      ),
      displayName: v.optional(v.string()),
      displayNameCode: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.array(UserUserInfoCardSchema),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeProfileMembershipIdLinkedProfiles = os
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
    v.object({
      membershipId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      membershipType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        ),
      ),
      getAllMemberships: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: DestinyResponsesDestinyLinkedProfilesResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeProfileDestinyMembershipId = os
  .route({
    method: 'GET',
    path: '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/',
    tags: ['Destiny2'],
    description: 'Returns Destiny Profile information for the supplied membership.',
    successDescription:
      'The response for GetDestinyProfile, with components for character and item-level data.',
  })
  .input(
    v.object({
      destinyMembershipId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      membershipType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        ),
      ),
      components: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
            ),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: DestinyResponsesDestinyProfileResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterId = os
  .route({
    method: 'GET',
    path: '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Character/{characterId}/',
    tags: ['Destiny2'],
    description: 'Returns character information for the supplied character.',
    successDescription:
      'The response contract for GetDestinyCharacter, with components that can be returned for character and item-level data.',
  })
  .input(
    v.object({
      characterId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      destinyMembershipId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      membershipType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        ),
      ),
      components: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
            ),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: DestinyResponsesDestinyCharacterResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2ClanGroupIdWeeklyRewardState = os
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
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: DestinyMilestonesDestinyMilestoneSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2ClanClanBannerDictionary = os
  .route({
    method: 'GET',
    path: '/Destiny2/Clan/ClanBannerDictionary/',
    tags: ['Destiny2'],
    description: 'Returns the dictionary of values for the Clan Banner',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    v.partial(
      v.object({
        Response: ConfigClanBannerClanBannerSourceSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceId = os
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
    v.object({
      destinyMembershipId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      itemInstanceId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      membershipType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        ),
      ),
      components: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
            ),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: DestinyResponsesDestinyItemResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendors = os
  .route({
    method: 'GET',
    path: '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Character/{characterId}/Vendors/',
    tags: ['Destiny2'],
    description:
      'Get currently available vendors from the list of vendors that can possibly have rotating inventory. Note that this does not include things like preview vendors and vendors-as-kiosks, neither of whom have rotating/dynamic inventories. Use their definitions as-is for those.',
    successDescription: 'A response containing all of the components for all requested vendors.',
  })
  .input(
    v.object({
      characterId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      destinyMembershipId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      membershipType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        ),
      ),
      components: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
            ),
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('Indicates the type of filter to apply to Vendor results.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: DestinyResponsesDestinyVendorsResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHash =
  os
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Profile/{destinyMembershipId}/Character/{characterId}/Vendors/{vendorHash}/',
      tags: ['Destiny2'],
      description: 'Get the details of a specific Vendor.',
      successDescription: 'A response containing all of the components for a vendor.',
    })
    .input(
      v.object({
        characterId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        destinyMembershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        ),
        vendorHash: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 4294967295 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(4294967295),
        ),
        components: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description(
                  'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                ),
              ),
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: DestinyResponsesDestinyVendorResponseSchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2Vendors = os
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
    v.object({
      components: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
            ),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: DestinyResponsesDestinyPublicVendorsResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHash =
  os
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
      v.object({
        characterId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        collectiblePresentationNodeHash: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 4294967295 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(4294967295),
        ),
        destinyMembershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        ),
        components: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description(
                  'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                ),
              ),
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: DestinyResponsesDestinyCollectibleNodeDetailResponseSchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2ActionsItemsTransferItem = os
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
    v.partial(
      v.object({
        Response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2ActionsItemsPullFromPostmaster = os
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
    v.partial(
      v.object({
        Response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2ActionsItemsEquipItem = os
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
    v.partial(
      v.object({
        Response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2ActionsItemsEquipItems = os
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
    v.partial(
      v.object({
        Response: DestinyDestinyEquipItemResultsSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2ActionsLoadoutsEquipLoadout = os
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
    v.partial(
      v.object({
        Response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2ActionsLoadoutsSnapshotLoadout = os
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
    v.partial(
      v.object({
        Response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2ActionsLoadoutsUpdateLoadoutIdentifiers = os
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
    v.partial(
      v.object({
        Response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2ActionsLoadoutsClearLoadout = os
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
    v.partial(
      v.object({
        Response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2ActionsItemsSetLockState = os
  .route({
    method: 'POST',
    path: '/Destiny2/Actions/Items/SetLockState/',
    tags: ['Destiny2'],
    description: 'Set the Lock State for an instanced item. You must have a valid Destiny Account.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(DestinyRequestsActionsDestinyItemStateRequestSchema)
  .output(
    v.partial(
      v.object({
        Response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2ActionsItemsSetTrackedState = os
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
    v.partial(
      v.object({
        Response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2ActionsItemsInsertSocketPlug = os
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
    v.partial(
      v.object({
        Response: DestinyResponsesDestinyItemChangeResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2ActionsItemsInsertSocketPlugFree = os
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
    v.partial(
      v.object({
        Response: DestinyResponsesDestinyItemChangeResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2StatsPostGameCarnageReportActivityId = os
  .route({
    method: 'GET',
    path: '/Destiny2/Stats/PostGameCarnageReport/{activityId}/',
    tags: ['Destiny2'],
    description: 'Gets the available post game carnage report for the activity ID.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    v.object({
      activityId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2StatsPostGameCarnageReportActivityIdReport = os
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
    v.object({
      activityId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      reasonCategoryHashes: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
          v.description(
            "So you've decided to report someone instead of cursing them and their descendants. Well, okay then. This is the category or categorie(s) of infractions for which you are reporting the user. These are hash identifiers that map to DestinyReportReasonCategoryDefinition entries.",
          ),
        ),
      ),
      reasonHashes: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
          v.description(
            'If applicable, provide a more specific reason(s) within the general category of problems provided by the reasonHash. This is also an identifier for a reason. All reasonHashes provided must be children of at least one the reasonCategoryHashes provided.',
          ),
        ),
      ),
      offendingCharacterId: v.optional(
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
            'Within the PGCR provided when calling the Reporting endpoint, this should be the character ID of the user that you thought was violating terms of use. They must exist in the PGCR provided.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2StatsDefinition = os
  .route({
    method: 'GET',
    path: '/Destiny2/Stats/Definition/',
    tags: ['Destiny2'],
    description: 'Gets historical stats definitions.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    v.partial(
      v.object({
        Response: v.record(
          v.string(),
          DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema,
        ),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2StatsLeaderboardsClansGroupId = os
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
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxtop: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      modes: v.optional(v.string()),
      statid: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.record(
          v.string(),
          v.record(v.string(), DestinyHistoricalStatsDestinyLeaderboardSchema),
        ),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2StatsAggregateClanStatsGroupId = os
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
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      modes: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.array(DestinyHistoricalStatsDestinyClanAggregateStatSchema),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboards = os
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
    v.object({
      destinyMembershipId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      membershipType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        ),
      ),
      maxtop: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      modes: v.optional(v.string()),
      statid: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.record(
          v.string(),
          v.record(v.string(), DestinyHistoricalStatsDestinyLeaderboardSchema),
        ),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterId = os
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
    v.object({
      characterId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      destinyMembershipId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      membershipType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        ),
      ),
      maxtop: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      modes: v.optional(v.string()),
      statid: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.record(
          v.string(),
          v.record(v.string(), DestinyHistoricalStatsDestinyLeaderboardSchema),
        ),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2ArmorySearchTypeSearchTerm = os
  .route({
    method: 'GET',
    path: '/Destiny2/Armory/Search/{type}/{searchTerm}/',
    tags: ['Destiny2'],
    description: 'Gets a page list of Destiny items.',
    successDescription:
      "The results of a search for Destiny content. This will be improved on over time, I've been doing some experimenting to see what might be useful.",
  })
  .input(
    v.object({
      searchTerm: v.string(),
      type: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: DestinyDefinitionsDestinyEntitySearchResultSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStats = os
  .route({
    method: 'GET',
    path: '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/',
    tags: ['Destiny2'],
    description: 'Gets historical stats for indicated character.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    v.object({
      characterId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      destinyMembershipId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      membershipType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        ),
      ),
      dayend: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      daystart: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      groups: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
              ),
            ),
          ),
        ),
      ),
      modes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
              ),
            ),
          ),
        ),
      ),
      periodType: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.record(v.string(), DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeAccountDestinyMembershipIdStats = os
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
    v.object({
      destinyMembershipId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      membershipType: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        ),
      ),
      groups: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
              ),
            ),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivities =
  os
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/Activities/',
      tags: ['Destiny2'],
      description: 'Gets activity history stats for indicated character.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      v.object({
        characterId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        destinyMembershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        mode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
            ),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: DestinyHistoricalStatsDestinyActivityHistoryResultsSchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeapons =
  os
    .route({
      method: 'GET',
      path: '/Destiny2/{membershipType}/Account/{destinyMembershipId}/Character/{characterId}/Stats/UniqueWeapons/',
      tags: ['Destiny2'],
      description: 'Gets details about unique weapon usage, including all exotic weapons.',
      successDescription:
        'Look at the Response property for more information about the nature of this response',
    })
    .input(
      v.object({
        characterId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        destinyMembershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStats =
  os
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
      v.object({
        characterId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        destinyMembershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: DestinyHistoricalStatsDestinyAggregateActivityResultsSchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2MilestonesMilestoneHashContent = os
  .route({
    method: 'GET',
    path: '/Destiny2/Milestones/{milestoneHash}/Content/',
    tags: ['Destiny2'],
    description: 'Gets custom localized content for the milestone of the given hash, if it exists.',
    successDescription:
      'Represents localized, extended content related to Milestones. This is intentionally returned by a separate endpoint and not with Character-level Milestone data because we do not put localized data into standard Destiny responses, both for brevity of response and for caching purposes. If you really need this data, hit the Milestone Content endpoint.',
  })
  .input(
    v.object({
      milestoneHash: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 4294967295 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(4294967295),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: DestinyMilestonesDestinyMilestoneContentSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2Milestones = os
  .route({
    method: 'GET',
    path: '/Destiny2/Milestones/',
    tags: ['Destiny2'],
    description: 'Gets public information about currently available Milestones.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    v.partial(
      v.object({
        Response: v.record(v.string(), DestinyMilestonesDestinyPublicMilestoneSchema),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2AwaInitialize = os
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
    v.partial(
      v.object({
        Response: DestinyAdvancedAwaInitializeResponseSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestiny2AwaAwaProvideAuthorizationResult = os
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
    v.partial(
      v.object({
        Response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestiny2AwaGetActionTokenCorrelationId = os
  .route({
    method: 'GET',
    path: '/Destiny2/Awa/GetActionToken/{correlationId}/',
    tags: ['Destiny2'],
    description: 'Returns the action token if user approves the request.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(v.object({ correlationId: v.string() }))
  .output(
    v.partial(
      v.object({
        Response: DestinyAdvancedAwaAuthorizationResultSchema,
        ErrorCode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ThrottleSeconds: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        ErrorStatus: v.string(),
        Message: v.string(),
        MessageData: v.record(v.string(), v.string()),
        DetailedErrorTrace: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
