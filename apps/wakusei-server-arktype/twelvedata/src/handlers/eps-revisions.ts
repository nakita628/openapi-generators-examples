import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetEpsRevisions200ResponseSchema } from '../components'

export const getEpsRevisions = os
  .route({
    method: 'GET',
    path: '/eps_revisions',
    tags: ['analysis'],
    summary: 'EPS revisions',
    description:
      "The EPS revisions endpoint provides updated analyst forecasts for a company's earnings per share (EPS) on both a quarterly and annual basis. It delivers data on how these EPS predictions have changed over the past week and month, allowing users to track recent adjustments in analyst expectations. This endpoint is useful for monitoring shifts in market sentiment regarding a company's financial performance.",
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
  .output(GetEpsRevisions200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
