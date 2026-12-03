import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchResponsePublicActorSchema,
  CollectionResponsePublicMessageForwardPagingSchema,
  CollectionResponsePublicThreadForwardPagingSchema,
  CollectionResponseWithTotalPublicChannelAccountSchema,
  CollectionResponseWithTotalPublicChannelSchema,
  CollectionResponseWithTotalPublicInboxSchema,
  PublicActorSchema,
  PublicChannelAccountSchema,
  PublicChannelSchema,
  PublicInboxSchema,
  PublicMessageContentSchema,
  PublicMessageSchema,
  PublicThreadSchema,
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  postConversationsConversations202609ActorsBatchRead: t.procedure
    .input(
      z.object({
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        inputs: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings that are required for the batch operation. Each item in the array is a string.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponsePublicActorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ActorsActorId: t.procedure
    .input(
      z.object({
        actorId: z.string().meta({ examples: [null] }),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicActorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ChannelAccounts: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        channelId: z
          .array(z.int32().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        defaultPageLength: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        inboxId: z
          .array(z.int32().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalPublicChannelAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ChannelAccountsChannelAccountId: t.procedure
    .input(
      z.object({
        channelAccountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicChannelAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609Channels: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        defaultPageLength: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalPublicChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ChannelsChannelId: t.procedure
    .input(z.object({ channelId: z.int32().meta({ examples: [null] }) }))
    .output(PublicChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609Inboxes: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        defaultPageLength: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalPublicInboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609InboxesInboxId: t.procedure
    .input(
      z.object({
        inboxId: z.int32().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicInboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609Threads: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        associatedContactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        associatedTicketId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        association: z
          .array(z.literal('TICKET').meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        inboxId: z
          .array(z.int32().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        latestMessageTimestampAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        threadStatus: z
          .enum(['CLOSED', 'OPEN'])
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicThreadForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ThreadsThreadId: t.procedure
    .input(
      z.object({
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        association: z
          .array(z.literal('TICKET').meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicThreadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversations202609ThreadsThreadId: t.procedure
    .input(
      z.object({
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsConversations202609ThreadsThreadId: t.procedure
    .input(
      z.object({
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        status: z
          .enum(['CLOSED', 'OPEN'])
          .meta({
            description:
              "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(PublicThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversations202609ThreadsThreadIdAssignee: t.procedure
    .input(
      z.object({
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        actorId: z
          .string()
          .meta({
            description:
              'The unique identifier of the actor to be assigned to the thread. It is a required string property.',
            examples: [null],
          }),
      }),
    )
    .output(PublicThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversations202609ThreadsThreadIdAssignee: t.procedure
    .input(
      z.object({
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ThreadsThreadIdMessages: t.procedure
    .input(
      z.object({
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicMessageForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversations202609ThreadsThreadIdMessages: t.procedure
    .input(
      z.object({
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(PublicMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ThreadsThreadIdMessagesMessageId: t.procedure
    .input(
      z.object({
        messageId: z.string().meta({ examples: [null] }),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContent: t.procedure
    .input(
      z.object({
        messageId: z.string().meta({ examples: [null] }),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicMessageContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
