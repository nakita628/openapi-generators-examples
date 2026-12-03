import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetEarningsEstimate200ResponseSchema } from '../components'

export const getEarningsEstimate = os
  .route({
    method: 'GET',
    path: '/earnings_estimate',
    tags: ['analysis'],
    summary: 'Earnings estimate',
    description:
      "The earnings estimate endpoint provides access to analysts' projected earnings per share (EPS) for a specific company, covering both upcoming quarterly and annual periods. This data is crucial for users who need to track and compare expected financial performance across different timeframes, aiding in the evaluation of a company's future profitability.",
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
  .output(GetEarningsEstimate200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
