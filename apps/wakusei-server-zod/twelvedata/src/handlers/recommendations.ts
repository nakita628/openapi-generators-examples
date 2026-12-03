import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      symbol: z.string().exactOptional(),
      figi: z.string().exactOptional(),
      isin: z.string().exactOptional(),
      cusip: z.string().exactOptional(),
      country: z.string().exactOptional(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
    }),
  )
  .output(GetRecommendations200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
