import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ target: IdSchema, message: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTarget: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(ChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTarget: t.procedure
    .input(
      z.object({
        target: IdSchema,
        leave_silently: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether to not send a leave message' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsTarget: t.procedure
    .input(
      z.object({
        target: IdSchema,
        name: z
          .string()
          .min(1)
          .max(32)
          .nullable()
          .meta({ description: 'Channel name' })
          .exactOptional(),
        description: z
          .string()
          .min(0)
          .max(1024)
          .nullable()
          .meta({ description: 'Channel description' })
          .exactOptional(),
        owner: z.string().nullable().meta({ description: 'Group owner' }).exactOptional(),
        icon: z
          .string()
          .min(1)
          .max(128)
          .nullable()
          .meta({ description: 'Icon\n\nProvide an Autumn attachment Id.' })
          .exactOptional(),
        nsfw: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether this channel is age-restricted' })
          .exactOptional(),
        archived: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether this channel is archived' })
          .exactOptional(),
        voice: VoiceInformationSchema.nullable()
          .meta({ description: 'Voice Information for voice channels' })
          .exactOptional(),
        slowmode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n).max(21600n))
          .nullable()
          .meta({ description: "The channel's slow mode delay in seconds, up to 6 hours" })
          .exactOptional(),
        remove: z
          .array(FieldsChannelSchema)
          .default([])
          .meta({ description: 'Fields to remove from channel' })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTargetMembers: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetInvites: t.procedure
    .input(
      z.object({
        target: IdSchema,
        max_uses: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(1n).max(100n))
          .nullable()
          .meta({ description: 'Maximum number of times this invite can be used' })
          .exactOptional(),
        expires: ISO8601TimestampSchema.nullable()
          .meta({ description: 'Number of seconds until this invite expires' })
          .exactOptional(),
      }),
    )
    .output(InviteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTargetMessages: t.procedure
    .input(
      z.object({
        target: IdSchema,
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(100n))
          .nullable()
          .meta({
            description:
              'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
          })
          .exactOptional(),
        before: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Message id before which messages should be fetched' })
          .exactOptional(),
        after: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Message id after which messages should be fetched' })
          .exactOptional(),
        sort: MessageSortSchema.nullable()
          .meta({ description: 'Message sort direction' })
          .exactOptional(),
        nearby: z
          .string()
          .length(26)
          .nullable()
          .meta({
            description:
              "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
          })
          .exactOptional(),
        include_users: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether to include user (and member, if server channel) objects' })
          .exactOptional(),
      }),
    )
    .output(BulkMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetMessages: t.procedure
    .input(
      z.object({
        target: IdSchema,
        nonce: z
          .string()
          .min(1)
          .max(64)
          .nullable()
          .meta({
            description:
              'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
          })
          .exactOptional(),
        content: z
          .string()
          .min(0)
          .nullable()
          .meta({ description: 'Message content to send' })
          .exactOptional(),
        attachments: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Attachments to include in message' })
          .exactOptional(),
        replies: z
          .array(ReplyIntentSchema)
          .nullable()
          .meta({ description: 'Messages to reply to' })
          .exactOptional(),
        embeds: z
          .array(SendableEmbedSchema)
          .nullable()
          .meta({
            description:
              'Embeds to include in message\n\nText embed content contributes to the content length cap',
          })
          .exactOptional(),
        masquerade: MasqueradeSchema.nullable()
          .meta({ description: 'Masquerade to apply to this message' })
          .exactOptional(),
        interactions: InteractionsSchema.nullable()
          .meta({ description: 'Information about how this message should be interacted with' })
          .exactOptional(),
        flags: z
          .uint32()
          .min(0)
          .nullable()
          .meta({
            description:
              'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
          })
          .exactOptional(),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetSearch: t.procedure
    .input(
      z.object({
        target: IdSchema,
        query: z
          .string()
          .min(1)
          .max(64)
          .nullable()
          .meta({
            description:
              'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
          })
          .exactOptional(),
        pinned: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether to only search for pinned messages, cannot be sent with `query`.',
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(100n))
          .nullable()
          .meta({ description: 'Maximum number of messages to fetch' })
          .exactOptional(),
        before: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Message id before which messages should be fetched' })
          .exactOptional(),
        after: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Message id after which messages should be fetched' })
          .exactOptional(),
        sort: MessageSortSchema.default('Relevance')
          .meta({
            description: 'Message sort direction\n\nBy default, it will be sorted by latest.',
          })
          .exactOptional(),
        include_users: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether to include user (and member, if server channel) objects' })
          .exactOptional(),
      }),
    )
    .output(BulkMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetMessagesMsgPin: t.procedure
    .input(z.object({ target: IdSchema, msg: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsgPin: t.procedure
    .input(z.object({ target: IdSchema, msg: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTargetMessagesMsg: t.procedure
    .input(z.object({ target: IdSchema, msg: IdSchema }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsg: t.procedure
    .input(z.object({ target: IdSchema, msg: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsTargetMessagesMsg: t.procedure
    .input(
      z.object({
        target: IdSchema,
        msg: IdSchema,
        content: z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'New message content' })
          .exactOptional(),
        embeds: z
          .array(SendableEmbedSchema)
          .min(0)
          .max(10)
          .nullable()
          .meta({ description: 'Embeds to include in the message' })
          .exactOptional(),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesBulk: t.procedure
    .input(
      z.object({
        target: IdSchema,
        ids: z.array(z.string()).min(1).max(100).meta({ description: 'Message IDs' }),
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
    .input(z.object({ group_id: IdSchema, member_id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsGroupIdRecipientsMemberId: t.procedure
    .input(z.object({ group_id: IdSchema, member_id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetJoinCall: t.procedure
    .input(
      z.object({
        target: IdSchema,
        node: z
          .string()
          .nullable()
          .meta({ description: 'Name of the node to join' })
          .exactOptional(),
        force_disconnect: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
          })
          .exactOptional(),
        recipients: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateVoiceUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetEndRingTargetUser: t.procedure
    .input(z.object({ target: IdSchema, target_user: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetPermissionsRoleId: t.procedure
    .input(
      z.object({
        target: IdSchema,
        role_id: z.string(),
        permissions: OverrideSchema.meta({
          description: 'Allow / deny values to set for this role',
        }),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetPermissionsDefault: t.procedure
    .input(z.object({ target: IdSchema, body: DataDefaultChannelPermissionsSchema }))
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetMessagesMsgReactionsEmoji: t.procedure
    .input(z.object({ target: IdSchema, msg: IdSchema, emoji: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsgReactionsEmoji: t.procedure
    .input(
      z.object({
        target: IdSchema,
        msg: IdSchema,
        emoji: IdSchema,
        user_id: z
          .string()
          .nullable()
          .meta({ description: "Remove a specific user's reaction" })
          .exactOptional(),
        remove_all: z
          .boolean()
          .nullable()
          .meta({ description: 'Remove all reactions' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsgReactions: t.procedure
    .input(z.object({ target: IdSchema, msg: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdWebhooks: t.procedure
    .input(z.object({ channel_id: IdSchema }))
    .output(z.array(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdWebhooks: t.procedure
    .input(
      z.object({
        channel_id: IdSchema,
        name: z.string().min(1).max(32),
        avatar: z.string().min(1).max(128).nullable().exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
