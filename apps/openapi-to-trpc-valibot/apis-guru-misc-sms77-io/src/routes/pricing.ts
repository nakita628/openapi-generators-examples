import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const pricingRouter = t.router({
  getPricing: t.procedure
    .input(v.partial(v.object({ country: v.string(), format: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
