import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getArrivalsAndDeparturesByCRSRouter = t.router({
  getGetArrivalsAndDeparturesByCRSCRS: t.procedure
    .input(
      v.object({
        CRS: v.pipe(v.string(), v.codePoints(3)),
        apiKey: v.string(),
        numServices: v.optional(v.pipe(v.number(), v.integer()), 10),
        timeOffset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-239), v.maxValue(119)),
          0,
        ),
        timeWindow: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 120),
        serviceDetails: v.optional(v.boolean(), true),
        filterStation: v.optional(v.string()),
        filterType: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
