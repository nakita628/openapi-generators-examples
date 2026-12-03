import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      jwt: type('string'),
      regionName: type('string'),
      modelName: type('string'),
      'daysBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'newCars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ListingRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
