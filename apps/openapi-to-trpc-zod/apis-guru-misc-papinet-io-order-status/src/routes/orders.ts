import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListOfOrdersSchema, OrderSchema } from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrders: t.procedure
    .input(
      z.object({
        orderStatus: z.enum(['Active', 'Cancelled', 'Completed']).exactOptional(),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    )
    .output(ListOfOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersOrderId: t.procedure
    .input(z.object({ orderId: z.uuid() }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
