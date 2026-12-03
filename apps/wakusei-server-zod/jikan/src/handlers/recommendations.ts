import { os } from '@orpc/server'
import * as z from 'zod'
import { RecommendationsSchema } from '../components'

export const getRecommendationsAnime = os
  .route({
    method: 'GET',
    path: '/recommendations/anime',
    tags: ['recommendations'],
    successDescription: 'Returns recent anime recommendations',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(RecommendationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecommendationsManga = os
  .route({
    method: 'GET',
    path: '/recommendations/manga',
    tags: ['recommendations'],
    successDescription: 'Returns recent manga recommendations',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(RecommendationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
