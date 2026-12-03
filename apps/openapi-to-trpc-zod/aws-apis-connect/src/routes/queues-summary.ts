import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListQueuesResponseSchema, QueueTypeSchema } from '../components'

const t = initTRPC.create()

export const queuesSummaryRouter = t.router({
  getQueuesSummaryInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        queueTypes: z.array(QueueTypeSchema).max(2).exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListQueuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
