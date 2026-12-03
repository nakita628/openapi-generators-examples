import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const promotionsRouter = t.router({
  getPromotionsPriceoffersFlightsOndOriginDestination: t.procedure
    .input(
      z.object({
        origin: z.string(),
        destination: z.string(),
        departureDate: z.string(),
        returnDate: z.string(),
        service: z.string().default('amadeusBestPrice').exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
