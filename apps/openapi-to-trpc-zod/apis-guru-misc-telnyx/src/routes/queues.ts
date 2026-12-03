import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationMetaSchema, QueueCallSchema, QueueSchema } from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  getQueuesQueueName: t.procedure
    .input(z.object({ queue_name: z.string() }))
    .output(z.object({ data: QueueSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameCalls: t.procedure
    .input(
      z.object({
        queue_name: z.string(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(QueueCallSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameCallsCallControlId: t.procedure
    .input(z.object({ queue_name: z.string(), call_control_id: z.string() }))
    .output(z.object({ data: QueueCallSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
