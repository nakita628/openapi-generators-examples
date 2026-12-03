import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const offersRouter = t.router({
  getOffersLoungesLocation: t.procedure
    .input(
      v.object({
        location: v.string(),
        cabinClass: v.optional(v.string()),
        tierCode: v.optional(v.string()),
        lang: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOffersSeatmapsFlightNumberOriginDestinationDateCabinClass: t.procedure
    .input(
      v.object({
        flightNumber: v.string(),
        origin: v.string(),
        destination: v.string(),
        date: v.string(),
        cabinClass: v.string(),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
