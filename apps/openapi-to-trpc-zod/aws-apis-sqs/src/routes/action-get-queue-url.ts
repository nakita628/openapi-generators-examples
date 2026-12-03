import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetQueueUrlRouter = t.router({
  getActionGetQueueUrl: t.procedure
    .input(
      z.object({
        QueueName: z.string(),
        QueueOwnerAWSAccountId: z.string().exactOptional(),
        Action: z.literal('GetQueueUrl'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetQueueUrl: t.procedure
    .input(z.object({ Action: z.literal('GetQueueUrl'), Version: z.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
