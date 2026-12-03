import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  BehavioralEventHttpCompletionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  postEvents202609Send: t.procedure
    .input(BehavioralEventHttpCompletionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents202609SendBatch: t.procedure
    .input(BatchedBehavioralEventHttpCompletionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
