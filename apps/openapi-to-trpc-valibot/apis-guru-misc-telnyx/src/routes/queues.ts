import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaginationMetaSchema, QueueCallSchema, QueueSchema } from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  getQueuesQueueName: t.procedure
    .input(v.object({ queue_name: v.string() }))
    .output(v.partial(v.object({ data: QueueSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameCalls: t.procedure
    .input(
      v.object({
        queue_name: v.string(),
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(QueueCallSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameCallsCallControlId: t.procedure
    .input(v.object({ queue_name: v.string(), call_control_id: v.string() }))
    .output(v.partial(v.object({ data: QueueCallSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
