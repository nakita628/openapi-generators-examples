import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const pricingRouter = t.router({
  getPricingCountryCurrencyCurrency: t.procedure
    .input(z.object({ country: z.string(), currency: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
