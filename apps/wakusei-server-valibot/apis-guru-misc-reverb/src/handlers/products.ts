import { os } from '@orpc/server'
import * as v from 'valibot'

export const getProductsReviewsId = os
  .route({
    method: 'GET',
    path: '/products/reviews/{id}',
    tags: ['products'],
    summary: 'View a review',
    description: 'View a review',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProductsReviewsId = os
  .route({
    method: 'PUT',
    path: '/products/reviews/{id}',
    tags: ['products'],
    summary: 'Update a review',
    description: 'Update a review',
  })
  .input(
    v.object({
      id: v.string(),
      body: v.optional(v.pipe(v.string(), v.description('Content of the review'))),
      rating: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Rating from 1 to 5')),
      ),
      title: v.optional(v.pipe(v.string(), v.description('Title for the review'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsSlugReviews = os
  .route({
    method: 'GET',
    path: '/products/{slug}/reviews',
    tags: ['products'],
    summary: 'View reviews of a comparison shopping page',
    description: 'View reviews of a comparison shopping page',
  })
  .input(v.object({ slug: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProductsSlugReviews = os
  .route({
    method: 'POST',
    path: '/products/{slug}/reviews',
    tags: ['products'],
    summary: 'Create a review for a product',
    description: 'Create a review for a product',
    successStatus: 201,
  })
  .input(v.object({ slug: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
