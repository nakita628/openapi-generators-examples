import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SimilarSalePriceRespSchema } from '../components'

const t = initTRPC.create()

export const valuationRouter = t.router({
  getValuation: t.procedure
    .input(
      v.object({
        jwt: v.string(),
        vin: v.string(),
        dealerID: v.optional(v.pipe(v.number(), v.integer()), 0),
        zipCode: v.optional(v.pipe(v.number(), v.integer()), 0),
        latitude: v.optional(v.number(), 0),
        longitude: v.optional(v.number(), 0),
        radius: v.optional(v.number(), 0),
        regionName: v.optional(v.string()),
        mileageLow: v.optional(v.pipe(v.number(), v.integer()), 0),
        mileageHigh: v.optional(v.pipe(v.number(), v.integer()), 0),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        daysBack: v.optional(v.pipe(v.number(), v.integer()), 45),
        newCars: v.optional(v.boolean(), false),
        extendedSearch: v.optional(v.boolean(), false),
        sameYear: v.optional(v.boolean(), false),
      }),
    )
    .output(SimilarSalePriceRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
