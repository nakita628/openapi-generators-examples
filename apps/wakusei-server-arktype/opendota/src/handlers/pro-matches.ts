import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProMatches = os
  .route({
    method: 'GET',
    path: '/proMatches',
    tags: ['pro matches'],
    summary: 'GET /proMatches',
    description: 'Get list of pro matches',
    successDescription: 'Success',
  })
  .input(
    type({
      'less_than_match_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
