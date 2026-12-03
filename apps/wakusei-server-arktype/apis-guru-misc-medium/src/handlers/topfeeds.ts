import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTopfeedsTagMode = os
  .route({
    method: 'GET',
    path: '/topfeeds/{tag}/{mode}',
    tags: ['Misc'],
    summary: 'Get Topfeeds',
    description: 'Returns a list of `article_ids` (length: 25) for the given `tag` and `mode`.\n',
  })
  .input(
    type({
      tag: type('string'),
      mode: type('string'),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'topfeeds?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
