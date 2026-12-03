import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      target: IdSchema,
      include_channels: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Whether to include channels'),
        ),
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
    v.object({
      target: IdSchema,
      leave_silently: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Whether to not send a leave message'),
        ),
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
    v.object({
      target: IdSchema,
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.description('Server name'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
          v.description('Server description'),
        ),
      ),
      icon: v.optional(v.pipe(v.nullable(v.string()), v.description('Attachment Id for icon'))),
      banner: v.optional(v.pipe(v.nullable(v.string()), v.description('Attachment Id for banner'))),
      categories: v.optional(
        v.pipe(v.nullable(v.array(CategorySchema)), v.description('Category structure for server')),
      ),
      system_messages: v.optional(
        v.pipe(
          v.nullable(SystemMessageChannelsSchema),
          v.description('System message configuration'),
        ),
      ),
      flags: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Bitfield of server flags'),
        ),
      ),
      discoverable: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
          ),
        ),
      ),
      analytics: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
          ),
        ),
      ),
      owner: v.optional(v.pipe(v.nullable(v.string()), v.description('User id of the new owner'))),
      remove: v.optional(
        v.pipe(
          v.optional(v.array(FieldsServerSchema), []),
          v.description('Fields to remove from server object'),
        ),
      ),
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
  .input(v.object({ target: IdSchema }))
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
    v.object({
      server: IdSchema,
      type: v.optional(
        v.pipe(v.optional(LegacyServerChannelTypeSchema, 'Text'), v.description('Channel type')),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Channel name'),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
          v.description('Channel description'),
        ),
      ),
      nsfw: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('Whether this channel is age restricted')),
      ),
      voice: v.optional(
        v.pipe(
          v.nullable(VoiceInformationSchema),
          v.description('Voice Information for when this channel is also a voice channel'),
        ),
      ),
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
    v.object({
      target: IdSchema,
      exclude_offline: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Whether to exclude offline users'),
        ),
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
    v.object({
      server_id: IdSchema,
      member_id: IdSchema,
      roles: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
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
  .input(v.object({ server_id: IdSchema, member_id: IdSchema }))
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
    v.object({
      server_id: IdSchema,
      member_id: IdSchema,
      nickname: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.description('Member nickname'),
        ),
      ),
      pronouns: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24))),
          v.description('Member pronouns'),
        ),
      ),
      avatar: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Attachment Id to set for avatar')),
      ),
      roles: v.optional(
        v.pipe(v.nullable(v.array(v.string())), v.description('Array of role ids')),
      ),
      timeout: v.optional(
        v.pipe(
          v.nullable(ISO8601TimestampSchema),
          v.description('Timestamp this member is timed out until'),
        ),
      ),
      can_publish: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('server-wide voice muted')),
      ),
      can_receive: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('server-wide voice deafened')),
      ),
      voice_channel: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('voice channel to move to if already in a voice channel'),
        ),
      ),
      remove: v.optional(
        v.pipe(
          v.optional(v.array(FieldsMemberSchema), []),
          v.description('Fields to remove from channel object'),
        ),
      ),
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
    v.object({
      target: IdSchema,
      query: v.pipe(v.string(), v.description('String to search for')),
      experimental_api: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Discourage use of this API'),
      ),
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
    v.object({
      server: IdSchema,
      target: IdSchema,
      reason: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
          v.description('Ban reason'),
        ),
      ),
      delete_message_seconds: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
              v.maxValue(604800n),
            ),
          ),
          v.description('Messages to delete in seconds'),
        ),
      ),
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
  .input(v.object({ server: IdSchema, target: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersTargetBans = os
  .route({
    method: 'GET',
    path: '/servers/{target}/bans',
    tags: ['Server Members'],
    summary: 'Fetch Bans',
    description: 'Fetch all bans on a server.',
  })
  .input(v.object({ target: IdSchema }))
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
  .input(v.object({ target: IdSchema }))
  .output(v.array(InviteSchema))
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
    v.object({
      target: IdSchema,
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('Role name'),
      ),
      rank: v.optional(
        v.pipe(
          v.nullable(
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
          ),
          v.description(
            'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
          ),
        ),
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
  .input(v.object({ target: IdSchema, role_id: v.string() }))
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
  .input(v.object({ target: IdSchema, role_id: v.string() }))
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
    v.object({
      target: IdSchema,
      role_id: v.string(),
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.description('Role name'),
        ),
      ),
      colour: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
          ),
          v.description('Role colour'),
        ),
      ),
      hoist: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether this role should be displayed separately'),
        ),
      ),
      rank: v.optional(
        v.pipe(
          v.nullable(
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
          ),
          v.description(
            'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
          ),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
          v.description('Role icon\n\nProvide an Autumn attachment Id.'),
        ),
      ),
      remove: v.optional(
        v.pipe(
          v.optional(v.array(FieldsRoleSchema), []),
          v.description('Fields to remove from role object'),
        ),
      ),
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
    v.object({
      target: IdSchema,
      role_id: v.string(),
      permissions: v.pipe(
        OverrideSchema,
        v.description('Allow / deny values for the role in this server.'),
      ),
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
    v.object({
      target: IdSchema,
      permissions: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
        v.minValue(0n),
      ),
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
  .input(v.object({ target: IdSchema }))
  .output(v.array(EmojiSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchServersTargetRolesRanks = os
  .route({
    method: 'PATCH',
    path: '/servers/{target}/roles/ranks',
    tags: ['Server Permissions'],
    summary: 'Edits server roles ranks',
    description: "Edit's server role's ranks.",
  })
  .input(v.object({ target: IdSchema, ranks: v.array(v.string()) }))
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
    v.object({
      target: IdSchema,
      user: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('Filter by who ran the action'),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ),
          ),
          v.description('Filter by the action type'),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('Entries before a certain entry id'),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('Entries after a certain entry id'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(100n),
              ),
            ),
          ),
          v.description('Maximum number of entries to fetch'),
        ),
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
  .input(v.object({ server: IdSchema }))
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
  .input(v.object({ server: IdSchema }))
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
  .input(v.object({ server: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
