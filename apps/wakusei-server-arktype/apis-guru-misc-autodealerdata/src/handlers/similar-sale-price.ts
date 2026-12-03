import { os } from '@orpc/server'
import { type } from 'arktype'
import { SimilarSalePriceRespSchema } from '../components'

export const getSimilarSalePrice = os
  .route({
    method: 'GET',
    path: '/similarSalePrice',
    tags: ['Vehicle Data', 'Premium', 'Pricing Data', 'Starter Plan Or Greater'],
    summary: 'Premium. Simple Vehicle Market Report',
    description:
      'Premium. Provides the average, stdDev, and count, of the sale price and mileage of similar new and used vehicles in a given region based off the provided VIN. \nOptionally restricts report to vehicles of the same model year and goes back up to 120 days.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      jwt: type('string'),
      vin: type('string'),
      'regionName?': type('string'),
      'daysBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sameYear?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(SimilarSalePriceRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
