import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ id: z.string().exactOptional(), slug: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComparisonShoppingPagesId = os
  .route({
    method: 'GET',
    path: '/comparison_shopping_pages/{id}',
    tags: ['comparison_shopping_pages'],
  })
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      condition: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(24)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
