import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listingsByZipCodeRouter = t.router({
  getListingsByZipCode: t.procedure
    .input(
      v.object({
        jwt: v.string(),
        zipCode: v.pipe(v.number(), v.integer()),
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
