import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      jwt: v.string(),
      vin: v.string(),
      regionName: v.optional(v.optional(v.string(), 'REGION_STATE_CA')),
      daysBack: v.optional(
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
            '45',
          ),
          v.metadata({ default: 45 }),
        ),
      ),
      sameYear: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(SimilarSalePriceRespSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
