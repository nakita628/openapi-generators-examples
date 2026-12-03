import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const pricingRouter = t.router({
  getPricingCountryCurrencyCurrency: t.procedure
    .input(v.object({ country: v.string(), currency: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
