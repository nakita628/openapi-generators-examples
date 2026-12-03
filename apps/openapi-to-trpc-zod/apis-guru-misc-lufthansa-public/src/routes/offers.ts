import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const offersRouter = t.router({
  getOffersLoungesLocation: t.procedure
    .input(
      z.object({
        location: z.string(),
        cabinClass: z.string().exactOptional(),
        tierCode: z.string().exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersSeatmapsFlightNumberOriginDestinationDateCabinClass: t.procedure
    .input(
      z.object({
        flightNumber: z.string(),
        origin: z.string(),
        destination: z.string(),
        date: z.string(),
        cabinClass: z.string(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
