import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PricingCountryResponseSchema } from '../components'

const t = initTRPC.create()

export const getPricingRouter = t.router({
  getGetPricingOutboundType: t.procedure
    .input(
      v.object({
        type: v.string(),
        api_key: v.string(),
        api_secret: v.string(),
        country: v.string(),
      }),
    )
    .output(PricingCountryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
