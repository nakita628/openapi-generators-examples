import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    .input(Schema.toStandardSchemaV1(DataCreateServerSchema))
    .output(Schema.toStandardSchemaV1(CreateServerLegacyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          include_channels: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether to include channels' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FetchServerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          leave_silently: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to not send a leave message',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 32, {
                  expected: 'a string of at most 32 characters',
                }),
              ),
            ).annotate({ description: 'Server name' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({ description: 'Server description' }),
          ),
          icon: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Attachment Id for icon' }),
          ),
          banner: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Attachment Id for banner' }),
          ),
          categories: Schema.optionalKey(
            Schema.NullOr(Schema.Array(CategorySchema)).annotate({
              description: 'Category structure for server',
            }),
          ),
          system_messages: Schema.optionalKey(
            Schema.NullOr(SystemMessageChannelsSchema).annotate({
              description: 'System message configuration',
            }),
          ),
          flags: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Bitfield of server flags',
            }),
          ),
          discoverable: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
            }),
          ),
          analytics: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
            }),
          ),
          owner: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'User id of the new owner' }),
          ),
          remove: Schema.Array(FieldsServerSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Fields to remove from server object' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersTargetAck: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersServerChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          server: IdSchema,
          type: LegacyServerChannelTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('Text')),
          ).annotate({ description: 'Channel type' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ description: 'Channel name' }),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({ description: 'Channel description' }),
          ),
          nsfw: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether this channel is age restricted',
            }),
          ),
          voice: Schema.optionalKey(
            Schema.NullOr(VoiceInformationSchema).annotate({
              description: 'Voice Information for when this channel is also a voice channel',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          exclude_offline: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to exclude offline users',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllMemberResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersServerIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          server_id: IdSchema,
          member_id: IdSchema,
          roles: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersServerIdMembersMemberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ server_id: IdSchema, member_id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersServerIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          server_id: IdSchema,
          member_id: IdSchema,
          nickname: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 32, {
                  expected: 'a string of at most 32 characters',
                }),
              ),
            ).annotate({ description: 'Member nickname' }),
          ),
          pronouns: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 24, {
                  expected: 'a string of at most 24 characters',
                }),
              ),
            ).annotate({ description: 'Member pronouns' }),
          ),
          avatar: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Attachment Id to set for avatar',
            }),
          ),
          roles: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Array of role ids',
            }),
          ),
          timeout: Schema.optionalKey(
            Schema.NullOr(ISO8601TimestampSchema).annotate({
              description: 'Timestamp this member is timed out until',
            }),
          ),
          can_publish: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'server-wide voice muted' }),
          ),
          can_receive: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'server-wide voice deafened' }),
          ),
          voice_channel: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'voice channel to move to if already in a voice channel',
            }),
          ),
          remove: Schema.Array(FieldsMemberSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Fields to remove from channel object' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetMembersExperimentalQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          query: Schema.String.annotate({ description: 'String to search for' }),
          experimental_api: Schema.Boolean.annotate({ description: 'Discourage use of this API' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberQueryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersServerBansTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          server: IdSchema,
          target: IdSchema,
          reason: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({ description: 'Ban reason' }),
          ),
          delete_message_seconds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(604800n),
                ),
            ).annotate({ description: 'Messages to delete in seconds' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerBanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersServerBansTarget: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ server: IdSchema, target: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetBans: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(BanListResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetInvites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(InviteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersTargetRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({ description: 'Role name' }),
          rank: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description:
                'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NewRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetRolesRoleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, role_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersTargetRolesRoleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, role_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersTargetRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          role_id: Schema.String,
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 32, {
                  expected: 'a string of at most 32 characters',
                }),
              ),
            ).annotate({ description: 'Role name' }),
          ),
          colour: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
                ),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ description: 'Role colour' }),
          ),
          hoist: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether this role should be displayed separately',
            }),
          ),
          rank: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description:
                'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
            }),
          ),
          icon: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ description: 'Role icon\n\nProvide an Autumn attachment Id.' }),
          ),
          remove: Schema.Array(FieldsRoleSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Fields to remove from role object' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersTargetPermissionsRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          role_id: Schema.String,
          permissions: OverrideSchema.annotate({
            description: 'Allow / deny values for the role in this server.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersTargetPermissionsDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          permissions: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetEmojis: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EmojiSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersTargetRolesRanks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ target: IdSchema, ranks: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetAuditLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 26, {
                expected: 'a string of 26 characters',
              }),
            ),
          ).annotate({ description: 'Filter by who the action is targetting' }),
          user: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({ description: 'Filter by who ran the action' }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Filter by the action type',
            }),
          ),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({ description: 'Entries before a certain entry id' }),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({ description: 'Entries after a certain entry id' }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(1n),
                  Schema.isLessThanOrEqualToBigInt(100n),
                ),
            ).annotate({ description: 'Maximum number of entries to fetch' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditLogQueryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersServerDiscover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ server: IdSchema })))
    .output(Schema.toStandardSchemaV1(DiscoverRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersServerDiscover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ server: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersServerDiscover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ server: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
