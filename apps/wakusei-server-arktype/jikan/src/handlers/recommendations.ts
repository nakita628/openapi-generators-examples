import { os } from '@orpc/server'
import { type } from 'arktype'
import { RecommendationsSchema } from '../components'

export const getRecommendationsAnime = os
  .route({
    method: 'GET',
    path: '/recommendations/anime',
    tags: ['recommendations'],
    successDescription: 'Returns recent anime recommendations',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RecommendationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
