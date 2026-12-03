import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EventAppendRequestSchema,
  EventAppendResponseSchema,
  EventSyncRequestSchema,
  EventSyncResponseSchema,
  MessageResponseSchema,
  MessageSearchRequestSchema,
  MessageSendRequestSchema,
  MessageSendResponseSchema,
  MessageSyncAckRequestSchema,
  MessageSyncRequestSchema,
  SuccessResponseSchema,
} from '../components'

const t = initTRPC.create()

export const messageRouter = t.router({
  postMessageSend: t.procedure
    .input(Schema.toStandardSchemaV1(MessageSendRequestSchema))
    .output(Schema.toStandardSchemaV1(MessageSendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageSendbatch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(MessageSendRequestSchema)))
    .output(Schema.toStandardSchemaV1(Schema.Array(MessageSendResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageSync: t.procedure
    .input(Schema.toStandardSchemaV1(MessageSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(MessageResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageSyncack: t.procedure
    .input(Schema.toStandardSchemaV1(MessageSyncAckRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessage: t.procedure
    .input(Schema.toStandardSchemaV1(MessageSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageEvent: t.procedure
    .input(Schema.toStandardSchemaV1(EventAppendRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
          ),
          data: Schema.optionalKey(EventAppendResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageEventsync: t.procedure
    .input(Schema.toStandardSchemaV1(EventSyncRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
          ),
          data: Schema.optionalKey(EventSyncResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
