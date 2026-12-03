import { initTRPC, TRPCError } from '@trpc/server'
import {
  MessagesCancelScheduledRequestSchema,
  MessagesContentRequestSchema,
  MessagesContentResponseSchema,
  MessagesInfoRequestSchema,
  MessagesInfoResponseSchema,
  MessagesListScheduledRequestSchema,
  MessagesListScheduledResponseSchema,
  MessagesParseRequestSchema,
  MessagesParseResponseSchema,
  MessagesRescheduleRequestSchema,
  MessagesScheduledSchema,
  MessagesSearchRequestSchema,
  MessagesSearchResponseSchema,
  MessagesSearchTimeSeriesRequestSchema,
  MessagesSearchTimeSeriesResponseSchema,
  MessagesSendMcTemplateRequestSchema,
  MessagesSendRawRequestSchema,
  MessagesSendRequestSchema,
  MessagesSendResponseSchema,
  MessagesSendSmsRequestSchema,
  MessagesSendSmsResponseSchema,
  MessagesSendTemplateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessagesSend: t.procedure
    .input(MessagesSendRequestSchema)
    .output(MessagesSendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesSendTemplate: t.procedure
    .input(MessagesSendTemplateRequestSchema)
    .output(MessagesSendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesSendMcTemplate: t.procedure
    .input(MessagesSendMcTemplateRequestSchema)
    .output(MessagesSendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesSearch: t.procedure
    .input(MessagesSearchRequestSchema)
    .output(MessagesSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesSearchTimeSeries: t.procedure
    .input(MessagesSearchTimeSeriesRequestSchema)
    .output(MessagesSearchTimeSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesInfo: t.procedure
    .input(MessagesInfoRequestSchema)
    .output(MessagesInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesContent: t.procedure
    .input(MessagesContentRequestSchema)
    .output(MessagesContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesParse: t.procedure
    .input(MessagesParseRequestSchema)
    .output(MessagesParseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesSendRaw: t.procedure
    .input(MessagesSendRawRequestSchema)
    .output(MessagesSendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesListScheduled: t.procedure
    .input(MessagesListScheduledRequestSchema)
    .output(MessagesListScheduledResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesCancelScheduled: t.procedure
    .input(MessagesCancelScheduledRequestSchema)
    .output(MessagesScheduledSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesReschedule: t.procedure
    .input(MessagesRescheduleRequestSchema)
    .output(MessagesScheduledSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesSendSms: t.procedure
    .input(MessagesSendSmsRequestSchema)
    .output(MessagesSendSmsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
