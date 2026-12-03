import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPublicMatches = os
  .route({
    method: 'GET',
    path: '/publicMatches',
    tags: ['public matches'],
    summary: 'GET /publicMatches',
    description: 'Get list of randomly sampled public matches',
    successDescription: 'Success',
  })
  .input(
    type({
      'less_than_match_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'min_rank?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_rank?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
