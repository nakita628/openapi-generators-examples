import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      country: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
    }),
  )
  .output(GetRecommendations200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
