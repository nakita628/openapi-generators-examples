import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrdersOrdersOrderIDName: t.procedure
    .input(z.object({ orderID: z.string(), name: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
