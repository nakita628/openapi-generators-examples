import { os } from '@orpc/server'
import { type } from 'arktype'

export const getComparisonShoppingPages = os
  .route({
    method: 'GET',
    path: '/comparison_shopping_pages',
    tags: ['comparison_shopping_pages'],
    summary: 'Returns a set of comparison shopping pages based on the current params',
    description: 'Returns a set of comparison shopping pages based on the current params',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComparisonShoppingPagesFind = os
  .route({
    method: 'GET',
    path: '/comparison_shopping_pages/find',
    tags: ['comparison_shopping_pages'],
    summary: 'Show comparison shopping page',
    description: 'Show comparison shopping page',
  })
  .input(type({ 'id?': type('string'), 'slug?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComparisonShoppingPagesId = os
  .route({
    method: 'GET',
    path: '/comparison_shopping_pages/{id}',
    tags: ['comparison_shopping_pages'],
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComparisonShoppingPagesIdListings = os
  .route({
    method: 'GET',
    path: '/comparison_shopping_pages/{id}/listings',
    tags: ['comparison_shopping_pages'],
    summary: 'Return new or used listings for a comparison shopping page',
    description: 'Return new or used listings for a comparison shopping page',
  })
  .input(
    type({
      id: type('string'),
      condition: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComparisonShoppingPagesIdReviews = os
  .route({
    method: 'GET',
    path: '/comparison_shopping_pages/{id}/reviews',
    tags: ['comparison_shopping_pages'],
    summary: 'View reviews of a comparison shopping page',
    description: 'View reviews of a comparison shopping page',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
