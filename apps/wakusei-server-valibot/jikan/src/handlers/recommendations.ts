import { os } from '@orpc/server'
import * as v from 'valibot'
import { RecommendationsSchema } from '../components'

export const getRecommendationsAnime = os
  .route({
    method: 'GET',
    path: '/recommendations/anime',
    tags: ['recommendations'],
    successDescription: 'Returns recent anime recommendations',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(RecommendationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
