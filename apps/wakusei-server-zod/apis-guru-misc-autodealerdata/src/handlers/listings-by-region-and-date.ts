import { os } from '@orpc/server'
import * as z from 'zod'
import { ListingRespSchema } from '../components'

export const getListingsByRegionAndDate = os
  .route({
    method: 'GET',
    path: '/listingsByRegionAndDate',
    tags: ['Vehicle Data', 'Analyst Plan Or Greater'],
    summary: 'Listings by Region and Date',
    description:
      "See /listings2 endpoint for more flexible listing search.\nReturns listings active in a region in the given date range [startdate, endDate), or in other words dates that satisfy startDate <= X < endDate. Maximum range is 45 days \nListing keys are: vin, askPrice, msrp, isNew, firstSeen, lastSeen, modelName, brandName.\nResults are paginated in chunks of up to 20 vehicles. Prices are in the dealer's local currency (generally USD).",
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      jwt: z.string(),
      regionName: z.string(),
      modelName: z.string(),
      startDate: z.iso.date(),
      endDate: z.iso.date(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      newCars: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(ListingRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
