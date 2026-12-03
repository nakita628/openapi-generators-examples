import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetRevenueEstimate200ResponseSchema } from '../components'

export const getRevenueEstimate = os
  .route({
    method: 'GET',
    path: '/revenue_estimate',
    tags: ['analysis'],
    summary: 'Revenue estimate',
    description:
      "The revenue estimate endpoint provides a company's projected quarterly and annual revenue figures based on analysts' estimates. This data is useful for users seeking insights into expected company performance, allowing them to compare forecasted sales with historical data or other companies' estimates.",
  })
  .input(
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      country: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      dp: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '5',
        ),
      ),
    }),
  )
  .output(GetRevenueEstimate200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
