import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PricingCountryResponseSchema } from '../components'

const t = initTRPC.create()

export const getPricingRouter = t.router({
  getGetPricingOutboundType: t.procedure
    .input(
      z.object({
        type: z.string(),
        api_key: z.string(),
        api_secret: z.string(),
        country: z.string(),
      }),
    )
    .output(PricingCountryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
