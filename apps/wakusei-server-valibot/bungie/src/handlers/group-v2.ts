import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConfigGroupThemeSchema,
  EntitiesEntityActionResultSchema,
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
  SearchResultOfGroupBanSchema,
  SearchResultOfGroupEditHistorySchema,
  SearchResultOfGroupMemberApplicationSchema,
  SearchResultOfGroupMemberSchema,
  UserUserMembershipSchema,
} from '../components'

export const getGroupV2GetAvailableAvatars = os
  .route({
    method: 'GET',
    path: '/GroupV2/GetAvailableAvatars/',
    tags: ['GroupV2'],
    description: 'Returns a list of all available group avatars for the signed-in user.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    v.partial(
      v.object({
        Response: v.record(v.string(), v.string()),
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

export const getGroupV2GetAvailableThemes = os
  .route({
    method: 'GET',
    path: '/GroupV2/GetAvailableThemes/',
    tags: ['GroupV2'],
    description: 'Returns a list of all available group themes.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .output(
    v.partial(
      v.object({
        Response: v.array(ConfigGroupThemeSchema),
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

export const getGroupV2GetUserClanInviteSettingMType = os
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
    v.object({
      mType: v.pipe(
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
        Response: v.boolean(),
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

export const postGroupV2RecommendedGroupTypeCreateDateRange = os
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
    v.object({
      createDateRange: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      groupType: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.array(GroupsV2GroupV2CardSchema),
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

export const postGroupV2Search = os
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
    v.partial(
      v.object({
        Response: GroupsV2GroupSearchResponseSchema,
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

export const getGroupV2GroupId = os
  .route({
    method: 'GET',
    path: '/GroupV2/{groupId}/',
    tags: ['GroupV2'],
    description: 'Get information about a specific group of the given ID.',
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
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: GroupsV2GroupResponseSchema,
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

export const getGroupV2NameGroupNameGroupType = os
  .route({
    method: 'GET',
    path: '/GroupV2/Name/{groupName}/{groupType}/',
    tags: ['GroupV2'],
    description: 'Get information about a specific group with the given name and type.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    v.object({
      groupName: v.string(),
      groupType: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: GroupsV2GroupResponseSchema,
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

export const postGroupV2NameV2 = os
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
    v.partial(
      v.object({
        Response: GroupsV2GroupResponseSchema,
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

export const getGroupV2GroupIdOptionalConversations = os
  .route({
    method: 'GET',
    path: '/GroupV2/{groupId}/OptionalConversations/',
    tags: ['GroupV2'],
    description: 'Gets a list of available optional conversation channels and their settings.',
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
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.array(GroupsV2GroupOptionalConversationSchema),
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

export const postGroupV2GroupIdEdit = os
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
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.optional(v.string()),
      about: v.optional(v.string()),
      motto: v.optional(v.string()),
      theme: v.optional(v.string()),
      avatarImageIndex: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      tags: v.optional(v.string()),
      isPublic: v.optional(v.nullable(v.boolean())),
      membershipOption: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      isPublicTopicAdminOnly: v.optional(v.nullable(v.boolean())),
      allowChat: v.optional(v.nullable(v.boolean())),
      chatSecurity: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      callsign: v.optional(v.string()),
      locale: v.optional(v.string()),
      homepage: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
      enableInvitationMessagingForAdmins: v.optional(v.nullable(v.boolean())),
      defaultPublicity: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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

export const postGroupV2GroupIdEditClanBanner = os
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
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      decalId: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
      decalColorId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      ),
      decalBackgroundColorId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      ),
      gonfalonId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      ),
      gonfalonColorId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      ),
      gonfalonDetailId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      ),
      gonfalonDetailColorId: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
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

export const postGroupV2GroupIdEditFounderOptions = os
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
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      InvitePermissionOverride: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            "Minimum Member Level allowed to invite new members to group\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
          ),
        ),
      ),
      UpdateCulturePermissionOverride: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            "Minimum Member Level allowed to update group culture\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
          ),
        ),
      ),
      HostGuidedGamePermissionOverride: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Minimum Member Level allowed to host guided games\r\nAlways Allowed: Founder, Acting Founder, Admin\r\nAllowed Overrides: None, Member, Beginner\r\nDefault is Member for clans, None for groups, although this means nothing for groups.',
          ),
        ),
      ),
      UpdateBannerPermissionOverride: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            "Minimum Member Level allowed to update banner\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
          ),
        ),
      ),
      JoinLevel: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Level to join a member at when accepting an invite, application, or joining an open clan\r\nDefault is Beginner.',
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

export const postGroupV2GroupIdOptionalConversationsAdd = os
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
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      chatName: v.optional(v.string()),
      chatSecurity: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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

export const postGroupV2GroupIdOptionalConversationsEditConversationId = os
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
    v.object({
      conversationId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      chatEnabled: v.optional(v.nullable(v.boolean())),
      chatName: v.optional(v.string()),
      chatSecurity: v.optional(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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

export const getGroupV2GroupIdMembers = os
  .route({
    method: 'GET',
    path: '/GroupV2/{groupId}/Members/',
    tags: ['GroupV2'],
    description: 'Get the list of members in a given group.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    v.object({
      currentpage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      memberType: v.optional(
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
            'The member levels used by all V2 Groups API. Individual group types use their own mappings in their native storage (general uses BnetDbGroupMemberType and D2 clans use ClanMemberLevel), but they are all translated to this in the runtime api. These runtime values should NEVER be stored anywhere, so the values can be changed as necessary.',
          ),
        ),
      ),
      nameSearch: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: SearchResultOfGroupMemberSchema,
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

export const getGroupV2GroupIdAdminsAndFounder = os
  .route({
    method: 'GET',
    path: '/GroupV2/{groupId}/AdminsAndFounder/',
    tags: ['GroupV2'],
    description: 'Get the list of members in a given group who are of admin level or higher.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    v.object({
      currentpage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
        Response: SearchResultOfGroupMemberSchema,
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

export const postGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberType = os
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
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
      memberType: v.pipe(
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
          'The member levels used by all V2 Groups API. Individual group types use their own mappings in their native storage (general uses BnetDbGroupMemberType and D2 clans use ClanMemberLevel), but they are all translated to this in the runtime api. These runtime values should NEVER be stored anywhere, so the values can be changed as necessary.',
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

export const postGroupV2GroupIdMembersMembershipTypeMembershipIdKick = os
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
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: GroupsV2GroupMemberLeaveResultSchema,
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

export const postGroupV2GroupIdMembersMembershipTypeMembershipIdBan = os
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
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
      comment: v.optional(v.string()),
      length: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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

export const postGroupV2GroupIdMembersMembershipTypeMembershipIdUnban = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/{membershipType}/{membershipId}/Unban/',
    tags: ['GroupV2'],
    description: 'Unbans the requested member, allowing them to re-apply for membership.',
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

export const getGroupV2GroupIdBanned = os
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
    v.object({
      currentpage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
        Response: SearchResultOfGroupBanSchema,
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

export const getGroupV2GroupIdEditHistory = os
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
    v.object({
      currentpage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
        Response: SearchResultOfGroupEditHistorySchema,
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

export const postGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNew = os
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
    v.object({
      founderIdNew: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      groupId: v.pipe(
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
        Response: v.boolean(),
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

export const getGroupV2GroupIdMembersPending = os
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
    v.object({
      currentpage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
        Response: SearchResultOfGroupMemberApplicationSchema,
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

export const getGroupV2GroupIdMembersInvitedIndividuals = os
  .route({
    method: 'GET',
    path: '/GroupV2/{groupId}/Members/InvitedIndividuals/',
    tags: ['GroupV2'],
    description: 'Get the list of users who have been invited into the group.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    v.object({
      currentpage: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
        Response: SearchResultOfGroupMemberApplicationSchema,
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

export const postGroupV2GroupIdMembersApproveAll = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/ApproveAll/',
    tags: ['GroupV2'],
    description: 'Approve all of the pending users for the given group.',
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
      message: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.array(EntitiesEntityActionResultSchema),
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

export const postGroupV2GroupIdMembersDenyAll = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/DenyAll/',
    tags: ['GroupV2'],
    description: 'Deny all of the pending users for the given group.',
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
      message: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.array(EntitiesEntityActionResultSchema),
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

export const postGroupV2GroupIdMembersApproveList = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/ApproveList/',
    tags: ['GroupV2'],
    description: 'Approve all of the pending users for the given group.',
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
      memberships: v.optional(v.array(UserUserMembershipSchema)),
      message: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.array(EntitiesEntityActionResultSchema),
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

export const postGroupV2GroupIdMembersApproveMembershipTypeMembershipId = os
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
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
      message: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.boolean(),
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

export const postGroupV2GroupIdMembersDenyList = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/DenyList/',
    tags: ['GroupV2'],
    description: 'Deny all of the pending users for the given group that match the passed-in .',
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
      memberships: v.optional(v.array(UserUserMembershipSchema)),
      message: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: v.array(EntitiesEntityActionResultSchema),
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

export const getGroupV2UserMembershipTypeMembershipIdFilterGroupType = os
  .route({
    method: 'GET',
    path: '/GroupV2/User/{membershipType}/{membershipId}/{filter}/{groupType}/',
    tags: ['GroupV2'],
    description: 'Get information about the groups that a given member has joined.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    v.object({
      filter: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      groupType: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: GroupsV2GetGroupsForMemberResponseSchema,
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

export const getGroupV2RecoverMembershipTypeMembershipIdGroupType = os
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
    v.object({
      groupType: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: GroupsV2GroupMembershipSearchResponseSchema,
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

export const getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupType = os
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
    v.object({
      filter: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      groupType: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: GroupsV2GroupPotentialMembershipSearchResponseSchema,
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

export const postGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipId = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/IndividualInvite/{membershipType}/{membershipId}/',
    tags: ['GroupV2'],
    description: 'Invite a user to join this group.',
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
      message: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: GroupsV2GroupApplicationResponseSchema,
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

export const postGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipId = os
  .route({
    method: 'POST',
    path: '/GroupV2/{groupId}/Members/IndividualInviteCancel/{membershipType}/{membershipId}/',
    tags: ['GroupV2'],
    description: 'Cancels a pending invitation to join a group.',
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
    }),
  )
  .output(
    v.partial(
      v.object({
        Response: GroupsV2GroupApplicationResponseSchema,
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
