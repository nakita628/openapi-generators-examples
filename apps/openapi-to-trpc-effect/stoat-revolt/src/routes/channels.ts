import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BulkMessageResponseSchema,
  ChannelSchema,
  CreateVoiceUserResponseSchema,
  DataCreateGroupSchema,
  DataDefaultChannelPermissionsSchema,
  FieldsChannelSchema,
  ISO8601TimestampSchema,
  IdSchema,
  InteractionsSchema,
  InviteSchema,
  MasqueradeSchema,
  MessageSchema,
  MessageSortSchema,
  OverrideSchema,
  ReplyIntentSchema,
  SendableEmbedSchema,
  UserSchema,
  VoiceInformationSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  putChannelsTargetAckMessage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, message: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTarget: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTarget: t.procedure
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
  patchChannelsTarget: t.procedure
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
            ).annotate({ description: 'Channel name' }),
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
            ).annotate({ description: 'Channel description' }),
          ),
          owner: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Group owner' }),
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
            ).annotate({ description: 'Icon\n\nProvide an Autumn attachment Id.' }),
          ),
          nsfw: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether this channel is age-restricted',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether this channel is archived',
            }),
          ),
          voice: Schema.optionalKey(
            Schema.NullOr(VoiceInformationSchema).annotate({
              description: 'Voice Information for voice channels',
            }),
          ),
          slowmode: Schema.optionalKey(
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
                  Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(21600n),
                ),
            ).annotate({ description: "The channel's slow mode delay in seconds, up to 6 hours" }),
          ),
          remove: Schema.Array(FieldsChannelSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Fields to remove from channel' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTargetMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          max_uses: Schema.optionalKey(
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
                  Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                  Schema.isGreaterThanOrEqualToBigInt(1n),
                  Schema.isLessThanOrEqualToBigInt(100n),
                ),
            ).annotate({ description: 'Maximum number of times this invite can be used' }),
          ),
          expires: Schema.optionalKey(
            Schema.NullOr(ISO8601TimestampSchema).annotate({
              description: 'Number of seconds until this invite expires',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InviteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTargetMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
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
            ).annotate({
              description:
                'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
            }),
          ),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({ description: 'Message id before which messages should be fetched' }),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({ description: 'Message id after which messages should be fetched' }),
          ),
          sort: Schema.optionalKey(
            Schema.NullOr(MessageSortSchema).annotate({ description: 'Message sort direction' }),
          ),
          nearby: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({
              description:
                "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
            }),
          ),
          include_users: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to include user (and member, if server channel) objects',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkMessageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          nonce: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ).annotate({
              description:
                'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
            }),
          ),
          content: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
              ),
            ).annotate({ description: 'Message content to send' }),
          ),
          attachments: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Attachments to include in message',
            }),
          ),
          replies: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ReplyIntentSchema)).annotate({
              description: 'Messages to reply to',
            }),
          ),
          embeds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SendableEmbedSchema)).annotate({
              description:
                'Embeds to include in message\n\nText embed content contributes to the content length cap',
            }),
          ),
          masquerade: Schema.optionalKey(
            Schema.NullOr(MasqueradeSchema).annotate({
              description: 'Masquerade to apply to this message',
            }),
          ),
          interactions: Schema.optionalKey(
            Schema.NullOr(InteractionsSchema).annotate({
              description: 'Information about how this message should be interacted with',
            }),
          ),
          flags: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description:
                'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          query: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ).annotate({
              description:
                'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
            }),
          ),
          pinned: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether to only search for pinned messages, cannot be sent with `query`.',
            }),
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
            ).annotate({ description: 'Maximum number of messages to fetch' }),
          ),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({ description: 'Message id before which messages should be fetched' }),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({ description: 'Message id after which messages should be fetched' }),
          ),
          sort: MessageSortSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('Relevance')),
          ).annotate({
            description: 'Message sort direction\n\nBy default, it will be sorted by latest.',
          }),
          include_users: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to include user (and member, if server channel) objects',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetMessagesMsgPin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsgPin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTargetMessagesMsg: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })))
    .output(Schema.toStandardSchemaV1(MessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsg: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsTargetMessagesMsg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          msg: IdSchema,
          content: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({ description: 'New message content' }),
          ),
          embeds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(SendableEmbedSchema).check(
                Schema.isMinLength(0),
                Schema.isMaxLength(10),
              ),
            ).annotate({ description: 'Embeds to include in the message' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          ids: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({ description: 'Message IDs' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(DataCreateGroupSchema))
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsGroupIdRecipientsMemberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_id: IdSchema, member_id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsGroupIdRecipientsMemberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_id: IdSchema, member_id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetJoinCall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          node: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Name of the node to join' }),
          ),
          force_disconnect: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateVoiceUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetEndRingTargetUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, target_user: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetPermissionsRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          role_id: Schema.String,
          permissions: OverrideSchema.annotate({
            description: 'Allow / deny values to set for this role',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetPermissionsDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ target: IdSchema, body: DataDefaultChannelPermissionsSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetMessagesMsgReactionsEmoji: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ target: IdSchema, msg: IdSchema, emoji: IdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsgReactionsEmoji: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          msg: IdSchema,
          emoji: IdSchema,
          user_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "Remove a specific user's reaction",
            }),
          ),
          remove_all: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Remove all reactions' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsgReactions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ channel_id: IdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(WebhookSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: IdSchema,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          avatar: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
