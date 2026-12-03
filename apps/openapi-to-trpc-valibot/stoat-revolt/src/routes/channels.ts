import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ target: IdSchema, message: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTarget: t.procedure
    .input(v.object({ target: IdSchema }))
    .output(ChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTarget: t.procedure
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
  patchChannelsTarget: t.procedure
    .input(
      v.object({
        target: IdSchema,
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
            v.description('Channel name'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
            v.description('Channel description'),
          ),
        ),
        owner: v.optional(v.pipe(v.nullable(v.string()), v.description('Group owner'))),
        icon: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
            v.description('Icon\n\nProvide an Autumn attachment Id.'),
          ),
        ),
        nsfw: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether this channel is age-restricted')),
        ),
        archived: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether this channel is archived')),
        ),
        voice: v.optional(
          v.pipe(
            v.nullable(VoiceInformationSchema),
            v.description('Voice Information for voice channels'),
          ),
        ),
        slowmode: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(0n),
                v.maxValue(18446744073709551615n),
                v.minValue(0n),
                v.maxValue(21600n),
              ),
            ),
            v.description("The channel's slow mode delay in seconds, up to 6 hours"),
          ),
        ),
        remove: v.pipe(
          v.optional(v.array(FieldsChannelSchema), []),
          v.description('Fields to remove from channel'),
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTargetMembers: t.procedure
    .input(v.object({ target: IdSchema }))
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetInvites: t.procedure
    .input(
      v.object({
        target: IdSchema,
        max_uses: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(0n),
                v.maxValue(18446744073709551615n),
                v.minValue(1n),
                v.maxValue(100n),
              ),
            ),
            v.description('Maximum number of times this invite can be used'),
          ),
        ),
        expires: v.optional(
          v.pipe(
            v.nullable(ISO8601TimestampSchema),
            v.description('Number of seconds until this invite expires'),
          ),
        ),
      }),
    )
    .output(InviteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTargetMessages: t.procedure
    .input(
      v.object({
        target: IdSchema,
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
            v.description(
              'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Message id before which messages should be fetched'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Message id after which messages should be fetched'),
          ),
        ),
        sort: v.optional(
          v.pipe(v.nullable(MessageSortSchema), v.description('Message sort direction')),
        ),
        nearby: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description(
              "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
            ),
          ),
        ),
        include_users: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to include user (and member, if server channel) objects'),
          ),
        ),
      }),
    )
    .output(BulkMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetMessages: t.procedure
    .input(
      v.object({
        target: IdSchema,
        nonce: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
            v.description(
              'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
            ),
          ),
        ),
        content: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0))),
            v.description('Message content to send'),
          ),
        ),
        attachments: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Attachments to include in message'),
          ),
        ),
        replies: v.optional(
          v.pipe(v.nullable(v.array(ReplyIntentSchema)), v.description('Messages to reply to')),
        ),
        embeds: v.optional(
          v.pipe(
            v.nullable(v.array(SendableEmbedSchema)),
            v.description(
              'Embeds to include in message\n\nText embed content contributes to the content length cap',
            ),
          ),
        ),
        masquerade: v.optional(
          v.pipe(
            v.nullable(MasqueradeSchema),
            v.description('Masquerade to apply to this message'),
          ),
        ),
        interactions: v.optional(
          v.pipe(
            v.nullable(InteractionsSchema),
            v.description('Information about how this message should be interacted with'),
          ),
        ),
        flags: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
            ),
            v.description(
              'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
            ),
          ),
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetSearch: t.procedure
    .input(
      v.object({
        target: IdSchema,
        query: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
            v.description(
              'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
            ),
          ),
        ),
        pinned: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether to only search for pinned messages, cannot be sent with `query`.',
            ),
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
            v.description('Maximum number of messages to fetch'),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Message id before which messages should be fetched'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Message id after which messages should be fetched'),
          ),
        ),
        sort: v.pipe(
          v.optional(MessageSortSchema, 'Relevance'),
          v.description('Message sort direction\n\nBy default, it will be sorted by latest.'),
        ),
        include_users: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to include user (and member, if server channel) objects'),
          ),
        ),
      }),
    )
    .output(BulkMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetMessagesMsgPin: t.procedure
    .input(v.object({ target: IdSchema, msg: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsgPin: t.procedure
    .input(v.object({ target: IdSchema, msg: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTargetMessagesMsg: t.procedure
    .input(v.object({ target: IdSchema, msg: IdSchema }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsg: t.procedure
    .input(v.object({ target: IdSchema, msg: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsTargetMessagesMsg: t.procedure
    .input(
      v.object({
        target: IdSchema,
        msg: IdSchema,
        content: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('New message content'),
          ),
        ),
        embeds: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.array(SendableEmbedSchema), v.minLength(0), v.maxLength(10))),
            v.description('Embeds to include in the message'),
          ),
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesBulk: t.procedure
    .input(
      v.object({
        target: IdSchema,
        ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
          v.description('Message IDs'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsCreate: t.procedure
    .input(DataCreateGroupSchema)
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsGroupIdRecipientsMemberId: t.procedure
    .input(v.object({ group_id: IdSchema, member_id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsGroupIdRecipientsMemberId: t.procedure
    .input(v.object({ group_id: IdSchema, member_id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetJoinCall: t.procedure
    .input(
      v.object({
        target: IdSchema,
        node: v.optional(v.pipe(v.nullable(v.string()), v.description('Name of the node to join'))),
        force_disconnect: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
            ),
          ),
        ),
        recipients: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
            ),
          ),
        ),
      }),
    )
    .output(CreateVoiceUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetEndRingTargetUser: t.procedure
    .input(v.object({ target: IdSchema, target_user: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetPermissionsRoleId: t.procedure
    .input(
      v.object({
        target: IdSchema,
        role_id: v.string(),
        permissions: v.pipe(
          OverrideSchema,
          v.description('Allow / deny values to set for this role'),
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetPermissionsDefault: t.procedure
    .input(v.object({ target: IdSchema, body: DataDefaultChannelPermissionsSchema }))
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetMessagesMsgReactionsEmoji: t.procedure
    .input(v.object({ target: IdSchema, msg: IdSchema, emoji: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsgReactionsEmoji: t.procedure
    .input(
      v.object({
        target: IdSchema,
        msg: IdSchema,
        emoji: IdSchema,
        user_id: v.optional(
          v.pipe(v.nullable(v.string()), v.description("Remove a specific user's reaction")),
        ),
        remove_all: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Remove all reactions')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsgReactions: t.procedure
    .input(v.object({ target: IdSchema, msg: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdWebhooks: t.procedure
    .input(v.object({ channel_id: IdSchema }))
    .output(v.array(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdWebhooks: t.procedure
    .input(
      v.object({
        channel_id: IdSchema,
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        avatar: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
