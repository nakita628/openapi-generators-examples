import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  BehavioralEventHttpCompletionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  postEvents202609Send: t.procedure
    .input(Schema.toStandardSchemaV1(BehavioralEventHttpCompletionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents202609SendBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchedBehavioralEventHttpCompletionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
