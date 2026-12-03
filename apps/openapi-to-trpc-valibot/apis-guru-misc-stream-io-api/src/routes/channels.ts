import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(QueryChannelsRequestSchema)
    .output(ChannelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsDelete: t.procedure
    .input(DeleteChannelsRequestSchema)
    .output(DeleteChannelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsRead: t.procedure
    .input(MarkChannelsReadRequestSchema)
    .output(MarkReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeQuery: t.procedure
    .input(ChannelGetOrCreateRequestSchema)
    .output(ChannelStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeId: t.procedure
    .input(UpdateChannelRequestSchema)
    .output(UpdateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTypeId: t.procedure.output(DeleteChannelResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchChannelsTypeId: t.procedure
    .input(UpdateChannelPartialRequestSchema)
    .output(UpdateChannelPartialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdCall: t.procedure
    .input(CreateCallRequestSchema)
    .output(CreateCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdEvent: t.procedure
    .input(SendEventRequestSchema)
    .output(EventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdFile: t.procedure.output(FileUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteChannelsTypeIdFile: t.procedure
    .input(v.object({ type: v.string(), id: v.string() }))
    .output(FileDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdHide: t.procedure
    .input(HideChannelRequestSchema)
    .output(HideChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdImage: t.procedure.output(ImageUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteChannelsTypeIdImage: t.procedure
    .input(v.object({ type: v.string(), id: v.string() }))
    .output(FileDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdMessage: t.procedure
    .input(SendMessageRequestSchema)
    .output(MessageWithPendingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTypeIdMessages: t.procedure.output(GetManyMessagesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postChannelsTypeIdQuery: t.procedure
    .input(ChannelGetOrCreateRequestSchema)
    .output(ChannelStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdRead: t.procedure
    .input(MarkReadRequestSchema)
    .output(MarkReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdShow: t.procedure
    .input(ShowChannelRequestSchema)
    .output(ShowChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdStopWatching: t.procedure
    .input(ChannelStopWatchingRequestSchema)
    .output(StopWatchingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdTruncate: t.procedure
    .input(TruncateChannelRequestSchema)
    .output(TruncateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTypeIdUnread: t.procedure
    .input(MarkUnreadRequestSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
