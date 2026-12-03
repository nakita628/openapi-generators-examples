import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PricingCountriesResponseSchema } from '../components'

const t = initTRPC.create()

export const getPrefixPricingRouter = t.router({
  getGetPrefixPricingOutboundType: t.procedure
    .input(
      z.object({
        type: z.string(),
        api_key: z.string(),
        api_secret: z.string(),
        prefix: z.string(),
      }),
    )
    .output(PricingCountriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
