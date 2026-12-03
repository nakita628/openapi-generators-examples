import { os } from '@orpc/server'
import * as z from 'zod'
import { ListingRespSchema } from '../components'

export const getListingsByRegion = os
  .route({
    method: 'GET',
    path: '/listingsByRegion',
    tags: ['Vehicle Data', 'Analyst Plan Or Greater'],
    summary: 'Listings by Region',
    description:
      "See /listings2 endpoint for more flexible listing search.\nReturns a dealer's listings over up to the last 45 days by region. \nListing keys are: vin, askPrice, msrp, isNew, firstSeen, lastSeen, modelName, brandName.\nResults are paginated in chunks of up to 20 vehicles. Prices are in the dealer's local currency (generally USD).",
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      jwt: z.string(),
      regionName: z.string(),
      modelName: z.string(),
      daysBack: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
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
