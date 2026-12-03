import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SimilarSalePriceRespSchema } from '../components'

const t = initTRPC.create()

export const valuationRouter = t.router({
  getValuation: t.procedure
    .input(
      z.object({
        jwt: z.string(),
        vin: z.string(),
        dealerID: z.int().default(0).exactOptional(),
        zipCode: z.int().default(0).exactOptional(),
        latitude: z.number().default(0).exactOptional(),
        longitude: z.number().default(0).exactOptional(),
        radius: z.number().default(0).exactOptional(),
        regionName: z.string().exactOptional(),
        mileageLow: z.int().default(0).exactOptional(),
        mileageHigh: z.int().default(0).exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
        daysBack: z.int().default(45).exactOptional(),
        newCars: z.boolean().default(false).exactOptional(),
        extendedSearch: z.boolean().default(false).exactOptional(),
        sameYear: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SimilarSalePriceRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
