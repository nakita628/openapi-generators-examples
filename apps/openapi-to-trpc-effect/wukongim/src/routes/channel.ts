import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(ChannelCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelInfo: t.procedure
    .input(Schema.toStandardSchemaV1(ChannelInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelDelete: t.procedure
    .input(Schema.toStandardSchemaV1(ChannelDeleteRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelSubscriberAdd: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriberAddRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelSubscriberRemove: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriberRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelSubscriberRemoveAll: t.procedure
    .input(Schema.toStandardSchemaV1(ChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelMessagesync: t.procedure
    .input(Schema.toStandardSchemaV1(ChannelMessageSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(ChannelMessageSyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelMaxMessageSeq: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel_id: Schema.String, channel_type: Schema.Literals([1, 2]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_seq: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum message sequence number',
              jsonSchemaExamples: [12345],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelLastMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String,
          channel_type: Schema.Literals([1, 2]),
          login_uid: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelBlacklistAdd: t.procedure
    .input(Schema.toStandardSchemaV1(BlacklistRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelBlacklistSet: t.procedure
    .input(Schema.toStandardSchemaV1(BlacklistRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelBlacklistRemove: t.procedure
    .input(Schema.toStandardSchemaV1(BlacklistRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelBlacklistRemoveAll: t.procedure
    .input(Schema.toStandardSchemaV1(ChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelWhitelistAdd: t.procedure
    .input(Schema.toStandardSchemaV1(WhitelistRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelWhitelistSet: t.procedure
    .input(Schema.toStandardSchemaV1(WhitelistRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelWhitelistRemove: t.procedure
    .input(Schema.toStandardSchemaV1(WhitelistRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelWhitelistRemoveAll: t.procedure
    .input(Schema.toStandardSchemaV1(ChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelWhitelist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String,
          channel_type: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
