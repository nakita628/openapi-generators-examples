import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(MessageSendRequestSchema)
    .output(MessageSendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageSendbatch: t.procedure
    .input(z.array(MessageSendRequestSchema))
    .output(z.array(MessageSendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageSync: t.procedure
    .input(MessageSyncRequestSchema)
    .output(z.array(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageSyncack: t.procedure
    .input(MessageSyncAckRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessage: t.procedure
    .input(MessageSearchRequestSchema)
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageEvent: t.procedure
    .input(EventAppendRequestSchema)
    .output(
      z.object({
        status: z
          .int()
          .meta({ examples: [200] })
          .exactOptional(),
        data: EventAppendResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageEventsync: t.procedure
    .input(EventSyncRequestSchema)
    .output(
      z.object({
        status: z
          .int()
          .meta({ examples: [200] })
          .exactOptional(),
        data: EventSyncResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
