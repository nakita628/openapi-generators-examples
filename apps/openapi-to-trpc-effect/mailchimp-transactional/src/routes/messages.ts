import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(MessagesSendRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesSendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesSendTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesSendTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesSendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesSendMcTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesSendMcTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesSendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesSearch: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesSearchTimeSeries: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesSearchTimeSeriesRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesSearchTimeSeriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesInfo: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesContent: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesContentRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesContentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesParse: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesParseRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesParseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesSendRaw: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesSendRawRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesSendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesListScheduled: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesListScheduledRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesListScheduledResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesCancelScheduled: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesCancelScheduledRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesScheduledSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesReschedule: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesRescheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesScheduledSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesSendSms: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesSendSmsRequestSchema))
    .output(Schema.toStandardSchemaV1(MessagesSendSmsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
