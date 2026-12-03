import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const checkoutRouter = t.router({
  getCheckoutChangeToAnonymousUserOrderFormId: t.procedure
    .input(z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
