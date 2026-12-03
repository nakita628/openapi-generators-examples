import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrdersOrdersOrderIDName: t.procedure
    .input(v.object({ orderID: v.string(), name: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
