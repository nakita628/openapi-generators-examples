import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      target: IdSchema,
      'include_channels?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to include channels'),
      ),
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
    type({
      target: IdSchema,
      'leave_silently?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to not send a leave message'),
      ),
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
    type({
      target: IdSchema,
      'name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      )
        .or('null')
        .describe('Server name'),
      'description?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      )
        .or('null')
        .describe('Server description'),
      'icon?': type('string | null').describe('Attachment Id for icon'),
      'banner?': type('string | null').describe('Attachment Id for banner'),
      'categories?': type(type(CategorySchema).array())
        .or('null')
        .describe('Category structure for server'),
      'system_messages?': type(SystemMessageChannelsSchema)
        .or('null')
        .describe('System message configuration'),
      'flags?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Bitfield of server flags'),
      'discoverable?': type('boolean | null').describe(
        'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
      ),
      'analytics?': type('boolean | null').describe(
        'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
      ),
      'owner?': type('string | null').describe('User id of the new owner'),
      'remove?': type(FieldsServerSchema).array().describe('Fields to remove from server object'),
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
  .input(type({ target: IdSchema }))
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
    type({
      server: IdSchema,
      'type?': LegacyServerChannelTypeSchema.describe('Channel type'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('Channel name'),
      'description?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      )
        .or('null')
        .describe('Channel description'),
      'nsfw?': type('boolean | null').describe('Whether this channel is age restricted'),
      'voice?': type(VoiceInformationSchema)
        .or('null')
        .describe('Voice Information for when this channel is also a voice channel'),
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
    type({
      target: IdSchema,
      'exclude_offline?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to exclude offline users'),
      ),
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
    type({
      server_id: IdSchema,
      member_id: IdSchema,
      'roles?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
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
  .input(type({ server_id: IdSchema, member_id: IdSchema }))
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
    type({
      server_id: IdSchema,
      member_id: IdSchema,
      'nickname?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      )
        .or('null')
        .describe('Member nickname'),
      'pronouns?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters')),
      )
        .or('null')
        .describe('Member pronouns'),
      'avatar?': type('string | null').describe('Attachment Id to set for avatar'),
      'roles?': type('string[] | null').describe('Array of role ids'),
      'timeout?': type(ISO8601TimestampSchema)
        .or('null')
        .describe('Timestamp this member is timed out until'),
      'can_publish?': type('boolean | null').describe('server-wide voice muted'),
      'can_receive?': type('boolean | null').describe('server-wide voice deafened'),
      'voice_channel?': type('string | null').describe(
        'voice channel to move to if already in a voice channel',
      ),
      'remove?': type(FieldsMemberSchema).array().describe('Fields to remove from channel object'),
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
    type({
      target: IdSchema,
      query: type('string').describe('String to search for'),
      experimental_api: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Discourage use of this API'),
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
    type({
      server: IdSchema,
      target: IdSchema,
      'reason?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      )
        .or('null')
        .describe('Ban reason'),
      'delete_message_seconds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 604800n || ctx.mustBe('at most 604800')),
      )
        .or('null')
        .describe('Messages to delete in seconds'),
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
  .input(type({ server: IdSchema, target: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersTargetBans = os
  .route({
    method: 'GET',
    path: '/servers/{target}/bans',
    tags: ['Server Members'],
    summary: 'Fetch Bans',
    description: 'Fetch all bans on a server.',
  })
  .input(type({ target: IdSchema }))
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
  .input(type({ target: IdSchema }))
  .output(type(InviteSchema).array())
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
    type({
      target: IdSchema,
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('Role name'),
      'rank?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe(
          'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
        ),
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
  .input(type({ target: IdSchema, role_id: type('string') }))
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
  .input(type({ target: IdSchema, role_id: type('string') }))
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
    type({
      target: IdSchema,
      role_id: type('string'),
      'name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      )
        .or('null')
        .describe('Role name'),
      'colour?': type(
        type('string')
          .and(
            /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Role colour'),
      'hoist?': type('boolean | null').describe('Whether this role should be displayed separately'),
      'rank?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe(
          'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
        ),
      'icon?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Role icon\n\nProvide an Autumn attachment Id.'),
      'remove?': type(FieldsRoleSchema).array().describe('Fields to remove from role object'),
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
    type({
      target: IdSchema,
      role_id: type('string'),
      permissions: OverrideSchema.describe('Allow / deny values for the role in this server.'),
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
    type({
      target: IdSchema,
      permissions: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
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
  .input(type({ target: IdSchema }))
  .output(type(EmojiSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServersTargetRolesRanks = os
  .route({
    method: 'PATCH',
    path: '/servers/{target}/roles/ranks',
    tags: ['Server Permissions'],
    summary: 'Edits server roles ranks',
    description: "Edit's server role's ranks.",
  })
  .input(type({ target: IdSchema, ranks: type('string[]') }))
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
    type({
      target: IdSchema,
      'user?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Filter by who ran the action'),
      'type?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('Filter by the action type'),
      ),
      'before?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Entries before a certain entry id'),
      'after?': type(
        type('string').narrow(
          (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
        ),
      )
        .or('null')
        .describe('Entries after a certain entry id'),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        )
          .or('null')
          .describe('Maximum number of entries to fetch'),
      ),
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
  .input(type({ server: IdSchema }))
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
  .input(type({ server: IdSchema }))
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
  .input(type({ server: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
