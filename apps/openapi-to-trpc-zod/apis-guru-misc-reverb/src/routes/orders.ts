import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrdersOrderIdFeedbackBuyer: t.procedure.input(z.object({ order_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrdersOrderIdFeedbackBuyer: t.procedure
    .input(z.object({ order_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersOrderIdFeedbackSeller: t.procedure
    .input(z.object({ order_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersOrderIdFeedbackSeller: t.procedure
    .input(z.object({ order_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
