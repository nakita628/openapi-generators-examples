import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetQueueUrlRouter = t.router({
  getActionGetQueueUrl: t.procedure
    .input(
      v.object({
        QueueName: v.string(),
        QueueOwnerAWSAccountId: v.optional(v.string()),
        Action: v.literal('GetQueueUrl'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetQueueUrl: t.procedure
    .input(v.object({ Action: v.literal('GetQueueUrl'), Version: v.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
