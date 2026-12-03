import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AllMemberResponseSchema,
  AuditLogQueryResponseSchema,
  BanListResultSchema,
  CategorySchema,
  ChannelSchema,
  CreateServerLegacyResponseSchema,
  DataCreateServerSchema,
  DiscoverRequestSchema,
  EmojiSchema,
  FetchServerResponseSchema,
  FieldsMemberSchema,
  FieldsRoleSchema,
  FieldsServerSchema,
  ISO8601TimestampSchema,
  IdSchema,
  InviteSchema,
  LegacyServerChannelTypeSchema,
  MemberQueryResponseSchema,
  MemberResponseSchema,
  MemberSchema,
  NewRoleResponseSchema,
  OverrideSchema,
  RoleSchema,
  ServerBanSchema,
  ServerSchema,
  SystemMessageChannelsSchema,
  VoiceInformationSchema,
} from '../components'

export const postServersCreate = os
  .route({
    method: 'POST',
    path: '/servers/create',
    tags: ['Server Information'],
    summary: 'Create Server',
    description: 'Create a new server.',
  })
  .input(DataCreateServerSchema)
  .output(CreateServerLegacyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersTarget = os
  .route({
    method: 'GET',
    path: '/servers/{target}',
    tags: ['Server Information'],
    summary: 'Fetch Server',
    description: 'Fetch a server by its id.',
  })
  .input(
    z.object({
      target: IdSchema,
      include_channels: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Whether to include channels' }),
        )
        .exactOptional(),
    }),
  )
  .output(FetchServerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServersTarget = os
  .route({
    method: 'DELETE',
    path: '/servers/{target}',
    tags: ['Server Information'],
    summary: 'Delete / Leave Server',
    description: 'Deletes a server if owner otherwise leaves.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      target: IdSchema,
      leave_silently: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Whether to not send a leave message' }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServersTarget = os
  .route({
    method: 'PATCH',
    path: '/servers/{target}',
    tags: ['Server Information'],
    summary: 'Edit Server',
    description: 'Edit a server by its id.',
  })
  .input(
    z.object({
      target: IdSchema,
      name: z
        .string()
        .min(1)
        .max(32)
        .nullable()
        .meta({ description: 'Server name' })
        .exactOptional(),
      description: z
        .string()
        .min(0)
        .max(1024)
        .nullable()
        .meta({ description: 'Server description' })
        .exactOptional(),
      icon: z.string().nullable().meta({ description: 'Attachment Id for icon' }).exactOptional(),
      banner: z
        .string()
        .nullable()
        .meta({ description: 'Attachment Id for banner' })
        .exactOptional(),
      categories: z
        .array(CategorySchema)
        .nullable()
        .meta({ description: 'Category structure for server' })
        .exactOptional(),
      system_messages: SystemMessageChannelsSchema.nullable()
        .meta({ description: 'System message configuration' })
        .exactOptional(),
      flags: z.int32().nullable().meta({ description: 'Bitfield of server flags' }).exactOptional(),
      discoverable: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
        })
        .exactOptional(),
      analytics: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
        })
        .exactOptional(),
      owner: z
        .string()
        .nullable()
        .meta({ description: 'User id of the new owner' })
        .exactOptional(),
      remove: z
        .array(FieldsServerSchema)
        .default([])
        .meta({ description: 'Fields to remove from server object' })
        .exactOptional(),
    }),
  )
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServersTargetAck = os
  .route({
    method: 'PUT',
    path: '/servers/{target}/ack',
    tags: ['Server Information'],
    summary: 'Mark Server As Read',
    description: 'Mark all channels in a server as read.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ target: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersServerChannels = os
  .route({
    method: 'POST',
    path: '/servers/{server}/channels',
    tags: ['Server Information'],
    summary: 'Create Channel',
    description: 'Create a new Text or Voice channel.',
  })
  .input(
    z.object({
      server: IdSchema,
      type: LegacyServerChannelTypeSchema.default('Text')
        .meta({ description: 'Channel type' })
        .exactOptional(),
      name: z.string().min(1).max(32).meta({ description: 'Channel name' }),
      description: z
        .string()
        .min(0)
        .max(1024)
        .nullable()
        .meta({ description: 'Channel description' })
        .exactOptional(),
      nsfw: z
        .boolean()
        .nullable()
        .meta({ description: 'Whether this channel is age restricted' })
        .exactOptional(),
      voice: VoiceInformationSchema.nullable()
        .meta({ description: 'Voice Information for when this channel is also a voice channel' })
        .exactOptional(),
    }),
  )
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersTargetMembers = os
  .route({
    method: 'GET',
    path: '/servers/{target}/members',
    tags: ['Server Members'],
    summary: 'Fetch Members',
    description: 'Fetch all server members.',
  })
  .input(
    z.object({
      target: IdSchema,
      exclude_offline: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Whether to exclude offline users' }),
        )
        .exactOptional(),
    }),
  )
  .output(AllMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersServerIdMembersMemberId = os
  .route({
    method: 'GET',
    path: '/servers/{server_id}/members/{member_id}',
    tags: ['Server Members'],
    summary: 'Fetch Member',
    description: 'Retrieve a member.',
  })
  .input(
    z.object({
      server_id: IdSchema,
      member_id: IdSchema,
      roles: z
        .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
        .exactOptional(),
    }),
  )
  .output(MemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServersServerIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/servers/{server_id}/members/{member_id}',
    tags: ['Server Members'],
    summary: 'Kick Member',
    description: 'Removes a member from the server.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ server_id: IdSchema, member_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServersServerIdMembersMemberId = os
  .route({
    method: 'PATCH',
    path: '/servers/{server_id}/members/{member_id}',
    tags: ['Server Members'],
    summary: 'Edit Member',
    description: 'Edit a member by their id.',
  })
  .input(
    z.object({
      server_id: IdSchema,
      member_id: IdSchema,
      nickname: z
        .string()
        .min(1)
        .max(32)
        .nullable()
        .meta({ description: 'Member nickname' })
        .exactOptional(),
      pronouns: z
        .string()
        .min(1)
        .max(24)
        .nullable()
        .meta({ description: 'Member pronouns' })
        .exactOptional(),
      avatar: z
        .string()
        .nullable()
        .meta({ description: 'Attachment Id to set for avatar' })
        .exactOptional(),
      roles: z
        .array(z.string())
        .nullable()
        .meta({ description: 'Array of role ids' })
        .exactOptional(),
      timeout: ISO8601TimestampSchema.nullable()
        .meta({ description: 'Timestamp this member is timed out until' })
        .exactOptional(),
      can_publish: z
        .boolean()
        .nullable()
        .meta({ description: 'server-wide voice muted' })
        .exactOptional(),
      can_receive: z
        .boolean()
        .nullable()
        .meta({ description: 'server-wide voice deafened' })
        .exactOptional(),
      voice_channel: z
        .string()
        .nullable()
        .meta({ description: 'voice channel to move to if already in a voice channel' })
        .exactOptional(),
      remove: z
        .array(FieldsMemberSchema)
        .default([])
        .meta({ description: 'Fields to remove from channel object' })
        .exactOptional(),
    }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersTargetMembersExperimentalQuery = os
  .route({
    method: 'GET',
    path: '/servers/{target}/members_experimental_query',
    tags: ['Server Members'],
    summary: 'Query members by name',
    description:
      'Query members by a given name, this API is not stable and will be removed in the future.',
  })
  .input(
    z.object({
      target: IdSchema,
      query: z.string().meta({ description: 'String to search for' }),
      experimental_api: z.stringbool().meta({ description: 'Discourage use of this API' }),
    }),
  )
  .output(MemberQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServersServerBansTarget = os
  .route({
    method: 'PUT',
    path: '/servers/{server}/bans/{target}',
    tags: ['Server Members'],
    summary: 'Ban User',
    description: 'Ban a user by their id.',
  })
  .input(
    z.object({
      server: IdSchema,
      target: IdSchema,
      reason: z
        .string()
        .min(0)
        .max(1024)
        .nullable()
        .meta({ description: 'Ban reason' })
        .exactOptional(),
      delete_message_seconds: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(604800n))
        .nullable()
        .meta({ description: 'Messages to delete in seconds' })
        .exactOptional(),
    }),
  )
  .output(ServerBanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServersServerBansTarget = os
  .route({
    method: 'DELETE',
    path: '/servers/{server}/bans/{target}',
    tags: ['Server Members'],
    summary: 'Unban user',
    description: "Remove a user's ban.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ server: IdSchema, target: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersTargetBans = os
  .route({
    method: 'GET',
    path: '/servers/{target}/bans',
    tags: ['Server Members'],
    summary: 'Fetch Bans',
    description: 'Fetch all bans on a server.',
  })
  .input(z.object({ target: IdSchema }))
  .output(BanListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersTargetInvites = os
  .route({
    method: 'GET',
    path: '/servers/{target}/invites',
    tags: ['Server Members'],
    summary: 'Fetch Invites',
    description: 'Fetch all server invites.',
  })
  .input(z.object({ target: IdSchema }))
  .output(z.array(InviteSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersTargetRoles = os
  .route({
    method: 'POST',
    path: '/servers/{target}/roles',
    tags: ['Server Permissions'],
    summary: 'Create Role',
    description: 'Creates a new server role.',
  })
  .input(
    z.object({
      target: IdSchema,
      name: z.string().min(1).max(32).meta({ description: 'Role name' }),
      rank: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({
          description:
            'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
        })
        .exactOptional(),
    }),
  )
  .output(NewRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersTargetRolesRoleId = os
  .route({
    method: 'GET',
    path: '/servers/{target}/roles/{role_id}',
    tags: ['Server Permissions'],
    summary: 'Fetch Role',
    description: 'Fetch a role by its id.',
  })
  .input(z.object({ target: IdSchema, role_id: z.string() }))
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServersTargetRolesRoleId = os
  .route({
    method: 'DELETE',
    path: '/servers/{target}/roles/{role_id}',
    tags: ['Server Permissions'],
    summary: 'Delete Role',
    description: 'Delete a server role by its id.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ target: IdSchema, role_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServersTargetRolesRoleId = os
  .route({
    method: 'PATCH',
    path: '/servers/{target}/roles/{role_id}',
    tags: ['Server Permissions'],
    summary: 'Edit Role',
    description: 'Edit a role by its id.',
  })
  .input(
    z.object({
      target: IdSchema,
      role_id: z.string(),
      name: z.string().min(1).max(32).nullable().meta({ description: 'Role name' }).exactOptional(),
      colour: z
        .string()
        .regex(
          /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
        )
        .min(1)
        .max(128)
        .nullable()
        .meta({ description: 'Role colour' })
        .exactOptional(),
      hoist: z
        .boolean()
        .nullable()
        .meta({ description: 'Whether this role should be displayed separately' })
        .exactOptional(),
      rank: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({
          description:
            'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
        })
        .exactOptional(),
      icon: z
        .string()
        .min(1)
        .max(128)
        .nullable()
        .meta({ description: 'Role icon\n\nProvide an Autumn attachment Id.' })
        .exactOptional(),
      remove: z
        .array(FieldsRoleSchema)
        .default([])
        .meta({ description: 'Fields to remove from role object' })
        .exactOptional(),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServersTargetPermissionsRoleId = os
  .route({
    method: 'PUT',
    path: '/servers/{target}/permissions/{role_id}',
    tags: ['Server Permissions'],
    summary: 'Set Role Permission',
    description: 'Sets permissions for the specified role in the server.',
  })
  .input(
    z.object({
      target: IdSchema,
      role_id: z.string(),
      permissions: OverrideSchema.meta({
        description: 'Allow / deny values for the role in this server.',
      }),
    }),
  )
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServersTargetPermissionsDefault = os
  .route({
    method: 'PUT',
    path: '/servers/{target}/permissions/default',
    tags: ['Server Permissions'],
    summary: 'Set Default Permission',
    description: 'Sets permissions for the default role in this server.',
  })
  .input(
    z.object({
      target: IdSchema,
      permissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.uint64().min(0n)),
    }),
  )
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersTargetEmojis = os
  .route({
    method: 'GET',
    path: '/servers/{target}/emojis',
    tags: ['Server Customisation'],
    summary: 'Fetch Server Emoji',
    description: 'Fetch all emoji on a server.',
  })
  .input(z.object({ target: IdSchema }))
  .output(z.array(EmojiSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServersTargetRolesRanks = os
  .route({
    method: 'PATCH',
    path: '/servers/{target}/roles/ranks',
    tags: ['Server Permissions'],
    summary: 'Edits server roles ranks',
    description: "Edit's server role's ranks.",
  })
  .input(z.object({ target: IdSchema, ranks: z.array(z.string()) }))
  .output(ServerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersTargetAuditLogs = os
  .route({
    method: 'GET',
    path: '/servers/{target}/audit_logs',
    tags: ['Audit Logs'],
    summary: 'Audit Log Query',
    description: "Queries a server's audit logs.",
  })
  .input(
    z.object({
      target: IdSchema,
      user: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: 'Filter by who ran the action' })
        .exactOptional(),
      type: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({ description: 'Filter by the action type' }),
        )
        .exactOptional(),
      before: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: 'Entries before a certain entry id' })
        .exactOptional(),
      after: z
        .string()
        .length(26)
        .nullable()
        .meta({ description: 'Entries after a certain entry id' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce
            .bigint()
            .pipe(z.int64().min(1n).max(100n))
            .nullable()
            .meta({ description: 'Maximum number of entries to fetch' }),
        )
        .exactOptional(),
    }),
  )
  .output(AuditLogQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersServerDiscover = os
  .route({
    method: 'GET',
    path: '/servers/{server}/discover',
    tags: ['Discover'],
    summary: 'Get Discover request status',
    description:
      'Fetches the status of your Discover request. If it has been approved or denied, the reason will be provided (if applicable). This endpoint is ONLY USEFUL in production on stoat.chat/app .',
  })
  .input(z.object({ server: IdSchema }))
  .output(DiscoverRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServersServerDiscover = os
  .route({
    method: 'PUT',
    path: '/servers/{server}/discover',
    tags: ['Discover'],
    summary: 'Add server to Discover',
    description:
      'This puts your server into the Discover request queue. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ server: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServersServerDiscover = os
  .route({
    method: 'DELETE',
    path: '/servers/{server}/discover',
    tags: ['Discover'],
    summary: 'Delete Discover request',
    description:
      'This cannot be used if your request is no longer in the queue (ie approved or rejected). If you wish to reapply after a rejection, submit another POST. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ server: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
