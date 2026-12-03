import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listingsByZipCodeRouter = t.router({
  getListingsByZipCode: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        zipCode: z.int(),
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
