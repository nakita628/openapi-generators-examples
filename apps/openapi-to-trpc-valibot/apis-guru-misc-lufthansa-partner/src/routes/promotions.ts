import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const promotionsRouter = t.router({
  getPromotionsPriceoffersFlightsOndOriginDestination: t.procedure
    .input(
      v.object({
        origin: v.string(),
        destination: v.string(),
        departureDate: v.string(),
        returnDate: v.string(),
        service: v.optional(v.string(), 'amadeusBestPrice'),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
