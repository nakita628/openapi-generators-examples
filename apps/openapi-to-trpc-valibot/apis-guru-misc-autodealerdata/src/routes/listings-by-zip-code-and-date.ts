import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listingsByZipCodeAndDateRouter = t.router({
  getListingsByZipCodeAndDate: t.procedure
    .input(
      v.object({
        jwt: v.string(),
        zipCode: v.pipe(v.number(), v.integer()),
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        newCars: v.optional(v.boolean(), true),
        modelName: v.optional(v.string()),
      }),
    )
    .output(ListingRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
