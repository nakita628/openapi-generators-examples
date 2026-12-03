import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PricingCountriesResponseSchema } from '../components'

const t = initTRPC.create()

export const getFullPricingRouter = t.router({
  getGetFullPricingOutboundType: t.procedure
    .input(v.object({ type: v.string(), api_key: v.string(), api_secret: v.string() }))
    .output(PricingCountriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
