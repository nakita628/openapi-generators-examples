import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateOrderTaskRequestSchema,
  OrderTaskCollectionSchema,
  OrderTaskSchema,
} from '../components'

const t = initTRPC.create()

export const orderTaskRouter = t.router({
  getOrderTask: t.procedure
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          feed_type: v.string(),
          limit: v.string(),
          look_back_days: v.string(),
          offset: v.string(),
          schedule_id: v.string(),
        }),
      ),
    )
    .output(OrderTaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrderTask: t.procedure
    .input(v.pipe(CreateOrderTaskRequestSchema, v.description('description not needed')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrderTaskTaskId: t.procedure
    .input(v.object({ task_id: v.string() }))
    .output(OrderTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
