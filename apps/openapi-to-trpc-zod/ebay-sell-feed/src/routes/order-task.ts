import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateOrderTaskRequestSchema,
  OrderTaskCollectionSchema,
  OrderTaskSchema,
} from '../components'

const t = initTRPC.create()

export const orderTaskRouter = t.router({
  getOrderTask: t.procedure
    .input(
      z.object({
        date_range: z.string().exactOptional(),
        feed_type: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        look_back_days: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        schedule_id: z.string().exactOptional(),
      }),
    )
    .output(OrderTaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrderTask: t.procedure
    .input(CreateOrderTaskRequestSchema.meta({ description: 'description not needed' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrderTaskTaskId: t.procedure
    .input(z.object({ task_id: z.string() }))
    .output(OrderTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
