import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListingRespSchema } from '../components'

export const getListingsByZipCode = os
  .route({
    method: 'GET',
    path: '/listingsByZipCode',
    tags: ['Vehicle Data', 'Analyst Plan Or Greater'],
    summary: 'Listings by ZipCode',
    description:
      "See /listings2 endpoint for more flexible listing search.\nReturns a dealer's listings over up to the last 45 days in the provided dealerhip's zip code. For example 92701.\nListing keys are: vin, askPrice, msrp, isNew, firstSeen, lastSeen, modelName, brandName.\nResults are paginated in chunks of up to 20 vehicles. Prices are in the dealer's local currency (generally USD).",
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      jwt: v.string(),
      zipCode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      newCars: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      modelName: v.optional(v.string()),
    }),
  )
  .output(ListingRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
