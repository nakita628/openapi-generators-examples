import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BlacklistRequestSchema,
  ChannelCreateRequestSchema,
  ChannelDeleteRequestSchema,
  ChannelInfoRequestSchema,
  ChannelMessageSyncRequestSchema,
  ChannelMessageSyncResponseSchema,
  ChannelRequestSchema,
  MessageResponseSchema,
  SubscriberAddRequestSchema,
  SubscriberRemoveRequestSchema,
  SuccessResponseSchema,
  WhitelistRequestSchema,
} from '../components'

const t = initTRPC.create()

export const channelRouter = t.router({
  postChannel: t.procedure
    .input(ChannelCreateRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelInfo: t.procedure
    .input(ChannelInfoRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelDelete: t.procedure
    .input(ChannelDeleteRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelSubscriberAdd: t.procedure
    .input(SubscriberAddRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelSubscriberRemove: t.procedure
    .input(SubscriberRemoveRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelSubscriberRemoveAll: t.procedure
    .input(ChannelRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelMessagesync: t.procedure
    .input(ChannelMessageSyncRequestSchema)
    .output(ChannelMessageSyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelMaxMessageSeq: t.procedure
    .input(
      v.object({ channel_id: v.string(), channel_type: v.union([v.literal(1), v.literal(2)]) }),
    )
    .output(
      v.partial(
        v.object({
          message_seq: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum message sequence number'),
            v.metadata({ examples: [12345] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelLastMessage: t.procedure
    .input(
      v.object({
        channel_id: v.string(),
        channel_type: v.union([v.literal(1), v.literal(2)]),
        login_uid: v.optional(v.string()),
      }),
    )
    .output(MessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelBlacklistAdd: t.procedure
    .input(BlacklistRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelBlacklistSet: t.procedure
    .input(BlacklistRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelBlacklistRemove: t.procedure
    .input(BlacklistRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelBlacklistRemoveAll: t.procedure
    .input(ChannelRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelWhitelistAdd: t.procedure
    .input(WhitelistRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelWhitelistSet: t.procedure
    .input(WhitelistRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelWhitelistRemove: t.procedure
    .input(WhitelistRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelWhitelistRemoveAll: t.procedure
    .input(ChannelRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelWhitelist: t.procedure
    .input(v.object({ channel_id: v.string(), channel_type: v.pipe(v.number(), v.integer()) }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
