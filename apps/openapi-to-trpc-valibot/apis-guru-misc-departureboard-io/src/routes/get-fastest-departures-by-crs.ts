import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getFastestDeparturesByCRSRouter = t.router({
  getGetFastestDeparturesByCRSCRS: t.procedure
    .input(
      v.object({
        CRS: v.pipe(v.string(), v.codePoints(3)),
        apiKey: v.string(),
        filterList: v.string(),
        timeOffset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-239), v.maxValue(119)),
          0,
        ),
        timeWindow: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 120),
        serviceDetails: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
