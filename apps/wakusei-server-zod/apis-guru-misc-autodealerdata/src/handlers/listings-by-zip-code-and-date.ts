import { os } from '@orpc/server'
import * as z from 'zod'
import { ListingRespSchema } from '../components'

export const getListingsByZipCodeAndDate = os
  .route({
    method: 'GET',
    path: '/listingsByZipCodeAndDate',
    tags: ['Vehicle Data', 'Analyst Plan Or Greater'],
    summary: 'Listings by ZipCode and Date',
    description:
      "See /listings2 endpoint for more flexible listing search.\nReturns a dealer's listings over up to the last 45 days in the provided dealership's zip code. For example 92701.\nListing keys are: vin, askPrice, msrp, isNew, firstSeen, lastSeen, modelName, brandName.\nResults are paginated in chunks of up to 20 vehicles. Prices are in the dealer's local currency (generally USD).",
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      jwt: z.string(),
      zipCode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
      modelName: z.string().exactOptional(),
    }),
  )
  .output(ListingRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
