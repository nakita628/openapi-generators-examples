import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetStatistics200ResponseSchema } from '../components'

export const getStatistics = os
  .route({
    method: 'GET',
    path: '/statistics',
    tags: ['fundamentals'],
    summary: 'Statistics',
    description:
      "The statistics endpoint provides a comprehensive snapshot of a company's key financial statistics, including valuation metrics, revenue figures, profit margins, and other essential financial data. This endpoint is ideal for users seeking detailed insights into a company's financial health and performance metrics.",
  })
  .input(
    type({
      'symbol?': type('string'),
      'figi?': type('string'),
      'isin?': type('string'),
      'cusip?': type('string'),
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
    }),
  )
  .output(GetStatistics200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
