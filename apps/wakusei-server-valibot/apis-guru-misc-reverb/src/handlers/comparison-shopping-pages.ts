import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ id: v.optional(v.string()), slug: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComparisonShoppingPagesId = os
  .route({
    method: 'GET',
    path: '/comparison_shopping_pages/{id}',
    tags: ['comparison_shopping_pages'],
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      condition: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '24',
          ),
          v.metadata({ default: 24 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
