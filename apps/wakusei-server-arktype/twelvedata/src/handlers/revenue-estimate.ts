import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'country?': type('string'),
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'dp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetRevenueEstimate200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
