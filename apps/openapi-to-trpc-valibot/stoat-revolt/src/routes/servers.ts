import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const serversRouter = t.router({
  postServersCreate: t.procedure
    .input(DataCreateServerSchema)
    .output(CreateServerLegacyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTarget: t.procedure
    .input(
      v.object({
        target: IdSchema,
        include_channels: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether to include channels')),
        ),
      }),
    )
    .output(FetchServerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersTarget: t.procedure
    .input(
      v.object({
        target: IdSchema,
        leave_silently: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether to not send a leave message')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersTarget: t.procedure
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
        banner: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Attachment Id for banner')),
        ),
        categories: v.optional(
          v.pipe(
            v.nullable(v.array(CategorySchema)),
            v.description('Category structure for server'),
          ),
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
        owner: v.optional(
          v.pipe(v.nullable(v.string()), v.description('User id of the new owner')),
        ),
        remove: v.pipe(
          v.optional(v.array(FieldsServerSchema), []),
          v.description('Fields to remove from server object'),
        ),
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersTargetAck: t.procedure.input(v.object({ target: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServersServerChannels: t.procedure
    .input(
      v.object({
        server: IdSchema,
        type: v.pipe(
          v.optional(LegacyServerChannelTypeSchema, 'Text'),
          v.description('Channel type'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetMembers: t.procedure
    .input(
      v.object({
        target: IdSchema,
        exclude_offline: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether to exclude offline users')),
        ),
      }),
    )
    .output(AllMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersServerIdMembersMemberId: t.procedure
    .input(
      v.object({
        server_id: IdSchema,
        member_id: IdSchema,
        roles: v.optional(v.nullable(v.boolean())),
      }),
    )
    .output(MemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersServerIdMembersMemberId: t.procedure
    .input(v.object({ server_id: IdSchema, member_id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersServerIdMembersMemberId: t.procedure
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
        remove: v.pipe(
          v.optional(v.array(FieldsMemberSchema), []),
          v.description('Fields to remove from channel object'),
        ),
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetMembersExperimentalQuery: t.procedure
    .input(
      v.object({
        target: IdSchema,
        query: v.pipe(v.string(), v.description('String to search for')),
        experimental_api: v.pipe(v.boolean(), v.description('Discourage use of this API')),
      }),
    )
    .output(MemberQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersServerBansTarget: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersServerBansTarget: t.procedure
    .input(v.object({ server: IdSchema, target: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetBans: t.procedure
    .input(v.object({ target: IdSchema }))
    .output(BanListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetInvites: t.procedure
    .input(v.object({ target: IdSchema }))
    .output(v.array(InviteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersTargetRoles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetRolesRoleId: t.procedure
    .input(v.object({ target: IdSchema, role_id: v.string() }))
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersTargetRolesRoleId: t.procedure
    .input(v.object({ target: IdSchema, role_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersTargetRolesRoleId: t.procedure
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
        remove: v.pipe(
          v.optional(v.array(FieldsRoleSchema), []),
          v.description('Fields to remove from role object'),
        ),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersTargetPermissionsRoleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersTargetPermissionsDefault: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetEmojis: t.procedure
    .input(v.object({ target: IdSchema }))
    .output(v.array(EmojiSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersTargetRolesRanks: t.procedure
    .input(v.object({ target: IdSchema, ranks: v.array(v.string()) }))
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetAuditLogs: t.procedure
    .input(
      v.object({
        target: v.pipe(
          v.nullable(v.pipe(v.string(), v.codePoints(26))),
          v.description('Filter by who the action is targetting'),
        ),
        user: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Filter by who ran the action'),
          ),
        ),
        type: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.description('Filter by the action type')),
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
                v.minValue(1n),
                v.maxValue(100n),
              ),
            ),
            v.description('Maximum number of entries to fetch'),
          ),
        ),
      }),
    )
    .output(AuditLogQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersServerDiscover: t.procedure
    .input(v.object({ server: IdSchema }))
    .output(DiscoverRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersServerDiscover: t.procedure.input(v.object({ server: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteServersServerDiscover: t.procedure.input(v.object({ server: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
