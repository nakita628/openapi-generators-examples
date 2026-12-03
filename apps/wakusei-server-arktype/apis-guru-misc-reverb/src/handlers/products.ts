import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProductsReviewsId = os
  .route({
    method: 'GET',
    path: '/products/reviews/{id}',
    tags: ['products'],
    summary: 'View a review',
    description: 'View a review',
  })
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'body?': type('string').describe('Content of the review'),
      'rating?': type('number.integer').describe('Rating from 1 to 5'),
      'title?': type('string').describe('Title for the review'),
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
  .input(type({ slug: type('string') }))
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
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
