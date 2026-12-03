import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListQueuesResponseSchema, QueueTypeSchema } from '../components'

const t = initTRPC.create()

export const queuesSummaryRouter = t.router({
  getQueuesSummaryInstanceId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        queueTypes: v.optional(v.pipe(v.array(QueueTypeSchema), v.maxLength(2))),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListQueuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
