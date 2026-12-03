import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const checkoutRouter = t.router({
  getCheckoutChangeToAnonymousUserOrderFormId: t.procedure
    .input(v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
