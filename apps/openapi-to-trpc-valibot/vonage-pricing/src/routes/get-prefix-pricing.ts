import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PricingCountriesResponseSchema } from '../components'

const t = initTRPC.create()

export const getPrefixPricingRouter = t.router({
  getGetPrefixPricingOutboundType: t.procedure
    .input(
      v.object({
        type: v.string(),
        api_key: v.string(),
        api_secret: v.string(),
        prefix: v.string(),
      }),
    )
    .output(PricingCountriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
