import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'query?': type('string'),
      'sort?': type('string'),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      appId: type('string'),
      userId: type('string'),
      'userAccountId?': type('string'),
      headline: type('string'),
      rating: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      description: type('string'),
      'type?': type('string'),
      'mustOwnApp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'autoApprove?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'customData?': type('string'),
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
  .input(type({ reviewId: type('string') }))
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
    type({
      reviewId: type('string'),
      userId: type('string'),
      userAccountId: type('string'),
      headline: type('string'),
      rating: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      description: type('string'),
      'customData?': type('string'),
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
    type({ reviewId: type('string'), userId: type('string'), 'userAccountId?': type('string') }),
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
    type({
      reviewId: type('string'),
      userId: type('string'),
      'userAccountId?': type('string'),
      'headline?': type('string'),
      'rating?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'description?': type('string'),
      'customData?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
