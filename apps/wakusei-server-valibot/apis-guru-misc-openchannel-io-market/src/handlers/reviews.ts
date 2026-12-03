import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.string()),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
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
    v.object({
      appId: v.string(),
      userId: v.string(),
      userAccountId: v.optional(v.string()),
      headline: v.string(),
      rating: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(500),
      ),
      description: v.string(),
      type: v.optional(v.string()),
      mustOwnApp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      autoApprove: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      customData: v.optional(v.string()),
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
  .input(v.object({ reviewId: v.string() }))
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
    v.object({
      reviewId: v.string(),
      userId: v.string(),
      userAccountId: v.string(),
      headline: v.string(),
      rating: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(500),
      ),
      description: v.string(),
      customData: v.optional(v.string()),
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
    v.object({ reviewId: v.string(), userId: v.string(), userAccountId: v.optional(v.string()) }),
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
    v.object({
      reviewId: v.string(),
      userId: v.string(),
      userAccountId: v.optional(v.string()),
      headline: v.optional(v.string()),
      rating: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
      ),
      description: v.optional(v.string()),
      customData: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
