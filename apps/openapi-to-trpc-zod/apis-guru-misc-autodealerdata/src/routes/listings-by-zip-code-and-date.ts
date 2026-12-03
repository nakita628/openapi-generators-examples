import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listingsByZipCodeAndDateRouter = t.router({
  getListingsByZipCodeAndDate: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        zipCode: z.int(),
        startDate: z.iso.date(),
        endDate: z.iso.date(),
        page: z.int().default(1).exactOptional(),
        newCars: z.boolean().default(true).exactOptional(),
        modelName: z.string().exactOptional(),
      }),
    )
    .output(ListingRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
