import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      jwt: z.string(),
      vin: z.string(),
      regionName: z.string().default('REGION_STATE_CA').exactOptional(),
      daysBack: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(45)
        .exactOptional(),
      sameYear: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(SimilarSalePriceRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
