import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.array(MessageSendRequestSchema))
    .output(v.array(MessageSendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageSync: t.procedure
    .input(MessageSyncRequestSchema)
    .output(v.array(MessageResponseSchema))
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
      v.partial(
        v.object({
          status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
          data: EventAppendResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageEventsync: t.procedure
    .input(EventSyncRequestSchema)
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
          data: EventSyncResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
