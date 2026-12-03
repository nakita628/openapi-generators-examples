import { os } from '@orpc/server'
import * as z from 'zod'

export const getReviews = os
  .route({
    method: 'GET',
    path: '/reviews',
    tags: ['reviews : Find and modify reviews '],
    summary:
      'Find reviews for a particular App and marketplace. Results are automatically paginated when limit is set',
    description:
      '- Results are paginated and the default is value is 100 if no limit is provided\n',
  })
  .input(
    z.object({
      query: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReviews = os
  .route({
    method: 'POST',
    path: '/reviews',
    tags: ['reviews : Find and modify reviews '],
    summary: 'Post a review from a User and returns the new post',
    description:
      '- Only authenticated users are able to post reviews\n- Returns the newly created review\n',
    successStatus: 201,
  })
  .input(
    z.object({
      appId: z.string(),
      userId: z.string(),
      userAccountId: z.string().exactOptional(),
      headline: z.string(),
      rating: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      ),
      description: z.string(),
      type: z.string().exactOptional(),
      mustOwnApp: z.stringbool().exactOptional(),
      autoApprove: z.stringbool().exactOptional(),
      customData: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReviewsReviewId = os
  .route({
    method: 'GET',
    path: '/reviews/{reviewId}',
    tags: ['reviews : Find and modify reviews '],
    summary: 'Find a Review within a particular App and marketplace',
  })
  .input(z.object({ reviewId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReviewsReviewId = os
  .route({
    method: 'POST',
    path: '/reviews/{reviewId}',
    tags: ['reviews : Find and modify reviews '],
    summary: 'Update a review from a User and returns the new post',
    description:
      '- Only the review author is able to update their review\n- Returns the newly updated review\n',
    successStatus: 201,
  })
  .input(
    z.object({
      reviewId: z.string(),
      userId: z.string(),
      userAccountId: z.string(),
      headline: z.string(),
      rating: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      ),
      description: z.string(),
      customData: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReviewsReviewId = os
  .route({
    method: 'DELETE',
    path: '/reviews/{reviewId}',
    tags: ['reviews : Find and modify reviews '],
    summary: 'Remove a review',
    description: '- Only the review author is able to remove their review\n',
    successStatus: 204,
  })
  .input(
    z.object({
      reviewId: z.string(),
      userId: z.string(),
      userAccountId: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReviewsReviewId = os
  .route({
    method: 'PATCH',
    path: '/reviews/{reviewId}',
    tags: ['reviews : Find and modify reviews '],
    summary: 'Update a review fields',
    description:
      '- Only the review author is able to update their review\n- Returns the newly updated review\n',
  })
  .input(
    z.object({
      reviewId: z.string(),
      userId: z.string(),
      userAccountId: z.string().exactOptional(),
      headline: z.string().exactOptional(),
      rating: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(500),
        )
        .exactOptional(),
      description: z.string().exactOptional(),
      customData: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
