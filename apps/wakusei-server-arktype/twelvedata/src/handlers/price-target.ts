import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetPriceTarget200ResponseSchema } from '../components'

export const getPriceTarget = os
  .route({
    method: 'GET',
    path: '/price_target',
    tags: ['analysis'],
    summary: 'Price target',
    description:
      "The price target endpoint provides detailed projections of a security's future price as estimated by financial analysts. It returns data including the high, low, and average price targets. This endpoint is useful for users seeking to understand potential future valuations of specific securities based on expert analysis.",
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
    }),
  )
  .output(GetPriceTarget200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
