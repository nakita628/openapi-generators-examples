import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListQueuesRouter = t.router({
  getActionListQueues: t.procedure
    .input(
      z.object({
        QueueNamePrefix: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().exactOptional(),
        Action: z.literal('ListQueues'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListQueues: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListQueues'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
