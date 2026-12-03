import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Response: z.record(z.string(), z.string()).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      Response: z.array(ConfigGroupThemeSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      mType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    }),
  )
  .output(
    z.object({
      Response: z.boolean().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      createDateRange: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      groupType: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(
    z.object({
      Response: z.array(GroupsV2GroupV2CardSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      Response: GroupsV2GroupSearchResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
  .input(z.object({ groupId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      Response: GroupsV2GroupResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupName: z.string(),
      groupType: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(
    z.object({
      Response: GroupsV2GroupResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      Response: GroupsV2GroupResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
  .input(z.object({ groupId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      Response: z.array(GroupsV2GroupOptionalConversationSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      name: z.string().exactOptional(),
      about: z.string().exactOptional(),
      motto: z.string().exactOptional(),
      theme: z.string().exactOptional(),
      avatarImageIndex: z.int32().nullable().exactOptional(),
      tags: z.string().exactOptional(),
      isPublic: z.boolean().nullable().exactOptional(),
      membershipOption: z.int32().nullable().exactOptional(),
      isPublicTopicAdminOnly: z.boolean().nullable().exactOptional(),
      allowChat: z.boolean().nullable().exactOptional(),
      chatSecurity: z.int32().nullable().exactOptional(),
      callsign: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      homepage: z.int32().nullable().exactOptional(),
      enableInvitationMessagingForAdmins: z.boolean().nullable().exactOptional(),
      defaultPublicity: z.int32().nullable().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: z.int32().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      decalId: z.uint32().exactOptional(),
      decalColorId: z.uint32().exactOptional(),
      decalBackgroundColorId: z.uint32().exactOptional(),
      gonfalonId: z.uint32().exactOptional(),
      gonfalonColorId: z.uint32().exactOptional(),
      gonfalonDetailId: z.uint32().exactOptional(),
      gonfalonDetailColorId: z.uint32().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: z.int32().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      InvitePermissionOverride: z
        .boolean()
        .nullable()
        .meta({
          description:
            "Minimum Member Level allowed to invite new members to group\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
        })
        .exactOptional(),
      UpdateCulturePermissionOverride: z
        .boolean()
        .nullable()
        .meta({
          description:
            "Minimum Member Level allowed to update group culture\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
        })
        .exactOptional(),
      HostGuidedGamePermissionOverride: z
        .int32()
        .nullable()
        .meta({
          description:
            'Minimum Member Level allowed to host guided games\r\nAlways Allowed: Founder, Acting Founder, Admin\r\nAllowed Overrides: None, Member, Beginner\r\nDefault is Member for clans, None for groups, although this means nothing for groups.',
        })
        .exactOptional(),
      UpdateBannerPermissionOverride: z
        .boolean()
        .nullable()
        .meta({
          description:
            "Minimum Member Level allowed to update banner\r\nAlways Allowed: Founder, Acting Founder\r\nTrue means admins have this power, false means they don't\r\nDefault is false for clans, true for groups.",
        })
        .exactOptional(),
      JoinLevel: z
        .int32()
        .nullable()
        .meta({
          description:
            'Level to join a member at when accepting an invite, application, or joining an open clan\r\nDefault is Beginner.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: z.int32().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      chatName: z.string().exactOptional(),
      chatSecurity: z.int32().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      conversationId: z.coerce.bigint().pipe(z.int64()),
      groupId: z.coerce.bigint().pipe(z.int64()),
      chatEnabled: z.boolean().nullable().exactOptional(),
      chatName: z.string().exactOptional(),
      chatSecurity: z.int32().nullable().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      currentpage: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      groupId: z.coerce.bigint().pipe(z.int64()),
      memberType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The member levels used by all V2 Groups API. Individual group types use their own mappings in their native storage (general uses BnetDbGroupMemberType and D2 clans use ClanMemberLevel), but they are all translated to this in the runtime api. These runtime values should NEVER be stored anywhere, so the values can be changed as necessary.',
        })
        .exactOptional(),
      nameSearch: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: SearchResultOfGroupMemberSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      currentpage: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      groupId: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(
    z.object({
      Response: SearchResultOfGroupMemberSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      membershipId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
      memberType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The member levels used by all V2 Groups API. Individual group types use their own mappings in their native storage (general uses BnetDbGroupMemberType and D2 clans use ClanMemberLevel), but they are all translated to this in the runtime api. These runtime values should NEVER be stored anywhere, so the values can be changed as necessary.',
        }),
    }),
  )
  .output(
    z.object({
      Response: z.int32().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      membershipId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    }),
  )
  .output(
    z.object({
      Response: GroupsV2GroupMemberLeaveResultSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      membershipId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
      comment: z.string().exactOptional(),
      length: z.int32().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: z.int32().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      membershipId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    }),
  )
  .output(
    z.object({
      Response: z.int32().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      currentpage: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      groupId: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(
    z.object({
      Response: SearchResultOfGroupBanSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      currentpage: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      groupId: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(
    z.object({
      Response: SearchResultOfGroupEditHistorySchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      founderIdNew: z.coerce.bigint().pipe(z.int64()),
      groupId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    }),
  )
  .output(
    z.object({
      Response: z.boolean().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      currentpage: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      groupId: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(
    z.object({
      Response: SearchResultOfGroupMemberApplicationSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      currentpage: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      groupId: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(
    z.object({
      Response: SearchResultOfGroupMemberApplicationSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({ groupId: z.coerce.bigint().pipe(z.int64()), message: z.string().exactOptional() }),
  )
  .output(
    z.object({
      Response: z.array(EntitiesEntityActionResultSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({ groupId: z.coerce.bigint().pipe(z.int64()), message: z.string().exactOptional() }),
  )
  .output(
    z.object({
      Response: z.array(EntitiesEntityActionResultSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      memberships: z.array(UserUserMembershipSchema).exactOptional(),
      message: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: z.array(EntitiesEntityActionResultSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      membershipId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
      message: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: z.boolean().exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      memberships: z.array(UserUserMembershipSchema).exactOptional(),
      message: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: z.array(EntitiesEntityActionResultSchema).exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      filter: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      groupType: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      membershipId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    }),
  )
  .output(
    z.object({
      Response: GroupsV2GetGroupsForMemberResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupType: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      membershipId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    }),
  )
  .output(
    z.object({
      Response: GroupsV2GroupMembershipSearchResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      filter: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      groupType: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      membershipId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    }),
  )
  .output(
    z.object({
      Response: GroupsV2GroupPotentialMembershipSearchResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      membershipId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
      message: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      Response: GroupsV2GroupApplicationResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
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
    z.object({
      groupId: z.coerce.bigint().pipe(z.int64()),
      membershipId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        }),
    }),
  )
  .output(
    z.object({
      Response: GroupsV2GroupApplicationResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
