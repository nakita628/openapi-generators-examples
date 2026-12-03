import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrdersOrderIdFeedbackBuyer: t.procedure.input(v.object({ order_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrdersOrderIdFeedbackBuyer: t.procedure
    .input(v.object({ order_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersOrderIdFeedbackSeller: t.procedure
    .input(v.object({ order_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersOrderIdFeedbackSeller: t.procedure
    .input(v.object({ order_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
