import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listingsByRegionAndDateRouter = t.router({
  getListingsByRegionAndDate: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        regionName: z.string(),
        modelName: z.string(),
        startDate: z.iso.date(),
        endDate: z.iso.date(),
        page: z.int().default(1).exactOptional(),
        newCars: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(ListingRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
