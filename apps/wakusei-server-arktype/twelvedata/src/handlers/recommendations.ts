import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetRecommendations200ResponseSchema } from '../components'

export const getRecommendations = os
  .route({
    method: 'GET',
    path: '/recommendations',
    tags: ['analysis'],
    summary: 'Recommendations',
    description:
      'The recommendations endpoint provides a summary of analyst opinions for a specific stock, delivering an average recommendation categorized as Strong Buy, Buy, Hold, or Sell. It also includes a numerical recommendation score, offering a quick overview of market sentiment based on expert analysis.',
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
  .output(GetRecommendations200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
