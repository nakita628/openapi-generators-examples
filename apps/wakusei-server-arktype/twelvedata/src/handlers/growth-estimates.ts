import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetGrowthEstimates200ResponseSchema } from '../components'

export const getGrowthEstimates = os
  .route({
    method: 'GET',
    path: '/growth_estimates',
    tags: ['analysis'],
    summary: 'Growth estimates',
    description:
      'Consensus analyst estimates of EPS growth (adjusted, diluted) for the current and next quarter, current and next year, and the next 5 years, plus actual growth over the past 5 years.',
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
  .output(GetGrowthEstimates200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
