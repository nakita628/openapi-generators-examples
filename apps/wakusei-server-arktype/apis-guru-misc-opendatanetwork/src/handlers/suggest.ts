import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSuggestV1Type = os
  .route({ method: 'GET', path: '/suggest/v1/{type}', summary: 'Get suggestions' })
  .input(
    type({
      type: type("'entity' | 'category' | 'publisher' | 'dataset' | 'question'"),
      query: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'variable_id?': type('string'),
      'app_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
