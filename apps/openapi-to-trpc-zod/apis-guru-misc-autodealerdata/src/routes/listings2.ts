import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListingRespSchema } from '../components'

const t = initTRPC.create()

export const listings2Router = t.router({
  getListings2: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        dealerID: z.int().default(0).exactOptional(),
        zipCode: z.int().default(0).exactOptional(),
        latitude: z.number().default(0).exactOptional(),
        longitude: z.number().default(0).exactOptional(),
        radius: z.number().default(0).exactOptional(),
        regionName: z.string().exactOptional(),
        brandName: z.string().exactOptional(),
        modelName: z.string().exactOptional(),
        modelYear: z.int().default(0).exactOptional(),
        mileageLow: z.int().default(0).exactOptional(),
        mileageHigh: z.int().default(0).exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
        daysBack: z.int().default(45).exactOptional(),
        page: z.int().default(1).exactOptional(),
        newCars: z.boolean().default(true).exactOptional(),
        extendedSearch: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ListingRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
