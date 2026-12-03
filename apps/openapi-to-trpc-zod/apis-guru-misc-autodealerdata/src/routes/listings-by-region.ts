import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listingsByRegionRouter = t.router({
  getListingsByRegion: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        regionName: z.string(),
        modelName: z.string(),
        daysBack: z.int().default(10).exactOptional(),
        page: z.int().default(1).exactOptional(),
        newCars: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(ListingRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
