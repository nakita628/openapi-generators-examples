import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMatchesMatchId = os
  .route({
    method: 'GET',
    path: '/matches/{match_id}',
    tags: ['matches'],
    summary: 'GET /matches/{match_id}',
    description: 'Match data',
    successDescription: 'Success',
  })
  .input(
    type({
      match_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
