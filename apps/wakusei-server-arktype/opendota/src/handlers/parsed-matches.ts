import { os } from '@orpc/server'
import { type } from 'arktype'

export const getParsedMatches = os
  .route({
    method: 'GET',
    path: '/parsedMatches',
    tags: ['parsed matches'],
    summary: 'GET /parsedMatches',
    description: 'Get list of parsed match IDs',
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
