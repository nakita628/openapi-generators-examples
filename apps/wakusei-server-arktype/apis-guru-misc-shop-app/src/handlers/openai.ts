import { os } from '@orpc/server'
import { type } from 'arktype'
import { SearchResponseSchema } from '../components'

export const getOpenaiDetails = os
  .route({
    method: 'GET',
    path: '/openai/details',
    summary: 'Return more details about a list of products.',
  })
  .input(type({ ids: type('string') }))
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpenaiSearch = os
  .route({ method: 'GET', path: '/openai/search', summary: 'Search for products' })
  .input(
    type({
      'query?': type('string'),
      'price_min?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price_max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'similar_to_id?': type('string'),
      'num_results?': type('string'),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
