import { os } from '@orpc/server'
import * as z from 'zod'

export const getProductsReviewsId = os
  .route({
    method: 'GET',
    path: '/products/reviews/{id}',
    tags: ['products'],
    summary: 'View a review',
    description: 'View a review',
  })
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      body: z.string().meta({ description: 'Content of the review' }).exactOptional(),
      rating: z.int().meta({ description: 'Rating from 1 to 5' }).exactOptional(),
      title: z.string().meta({ description: 'Title for the review' }).exactOptional(),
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
  .input(z.object({ slug: z.string() }))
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
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
