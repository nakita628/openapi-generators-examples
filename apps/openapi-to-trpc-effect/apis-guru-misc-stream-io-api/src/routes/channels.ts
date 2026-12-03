import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ChannelGetOrCreateRequestSchema,
  ChannelStateResponseSchema,
  ChannelStopWatchingRequestSchema,
  ChannelsResponseSchema,
  CreateCallRequestSchema,
  CreateCallResponseSchema,
  DeleteChannelResponseSchema,
  DeleteChannelsRequestSchema,
  DeleteChannelsResponseSchema,
  EventResponseSchema,
  FileDeleteResponseSchema,
  FileUploadResponseSchema,
  GetManyMessagesResponseSchema,
  HideChannelRequestSchema,
  HideChannelResponseSchema,
  ImageUploadResponseSchema,
  MarkChannelsReadRequestSchema,
  MarkReadRequestSchema,
  MarkReadResponseSchema,
  MarkUnreadRequestSchema,
  MessageWithPendingMetadataResponseSchema,
  QueryChannelsRequestSchema,
  ResponseSchema,
  SendEventRequestSchema,
  SendMessageRequestSchema,
  ShowChannelRequestSchema,
  ShowChannelResponseSchema,
  StopWatchingResponseSchema,
  TruncateChannelRequestSchema,
  TruncateChannelResponseSchema,
  UpdateChannelPartialRequestSchema,
  UpdateChannelPartialResponseSchema,
  UpdateChannelRequestSchema,
  UpdateChannelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  postChannels: t.procedure
    .input(Schema.toStandardSchemaV1(QueryChannelsRequestSchema))
    .output(Schema.toStandardSchemaV1(ChannelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteChannelsRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteChannelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsRead: t.procedure
    .input(Schema.toStandardSchemaV1(MarkChannelsReadRequestSchema))
    .output(Schema.toStandardSchemaV1(MarkReadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeQuery: t.procedure
    .input(Schema.toStandardSchemaV1(ChannelGetOrCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ChannelStateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTypeId: t.procedure
    .output(Schema.toStandardSchemaV1(DeleteChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateChannelPartialRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateChannelPartialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdCall: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCallRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdEvent: t.procedure
    .input(Schema.toStandardSchemaV1(SendEventRequestSchema))
    .output(Schema.toStandardSchemaV1(EventResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdFile: t.procedure
    .output(Schema.toStandardSchemaV1(FileUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTypeIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdHide: t.procedure
    .input(Schema.toStandardSchemaV1(HideChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(HideChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdImage: t.procedure
    .output(Schema.toStandardSchemaV1(ImageUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTypeIdImage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdMessage: t.procedure
    .input(Schema.toStandardSchemaV1(SendMessageRequestSchema))
    .output(Schema.toStandardSchemaV1(MessageWithPendingMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTypeIdMessages: t.procedure
    .output(Schema.toStandardSchemaV1(GetManyMessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdQuery: t.procedure
    .input(Schema.toStandardSchemaV1(ChannelGetOrCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ChannelStateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdRead: t.procedure
    .input(Schema.toStandardSchemaV1(MarkReadRequestSchema))
    .output(Schema.toStandardSchemaV1(MarkReadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdShow: t.procedure
    .input(Schema.toStandardSchemaV1(ShowChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(ShowChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdStopWatching: t.procedure
    .input(Schema.toStandardSchemaV1(ChannelStopWatchingRequestSchema))
    .output(Schema.toStandardSchemaV1(StopWatchingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdTruncate: t.procedure
    .input(Schema.toStandardSchemaV1(TruncateChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(TruncateChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdUnread: t.procedure
    .input(Schema.toStandardSchemaV1(MarkUnreadRequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
