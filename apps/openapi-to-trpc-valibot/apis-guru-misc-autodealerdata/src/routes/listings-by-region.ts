import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listingsByRegionRouter = t.router({
  getListingsByRegion: t.procedure
    .input(
      v.object({
        jwt: v.string(),
        regionName: v.string(),
        modelName: v.string(),
        daysBack: v.optional(v.pipe(v.number(), v.integer()), 10),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        newCars: v.optional(v.boolean(), true),
      }),
    )
    .output(ListingRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
