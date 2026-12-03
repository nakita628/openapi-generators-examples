import { os } from '@orpc/server'
import { type } from 'arktype'
import { SaveReviewRequestSchema } from '../components'

export const postReview = os
  .route({
    method: 'POST',
    path: '/review',
    tags: ['Review'],
    summary: 'Create a Review',
    description: 'Creates a single review',
  })
  .input(SaveReviewRequestSchema)
  .output(
    type({
      'approved?': type('boolean').describe(
        'If the review was approved (`true`) or not (`false`).',
      ),
      'id?': type('string').describe('Review ID.'),
      'locale?': type('string | null').describe("Review's locale."),
      'location?': type('string | null').describe("Review's origin location."),
      'pastReviews?': type('string | null').describe('Past reviews of the same product.'),
      'productId?': type('string').describe('Product ID.'),
      'rating?': type('number').describe('Customer rating.'),
      'reviewDateTime?': type('string').describe("Review's date and time."),
      'reviewerName?': type('string').describe('Reviewer name.'),
      'searchDate?': type('string').describe("Review's search date."),
      'shopperId?': type('string').describe('Shopper email.'),
      'sku?': type('string | null').describe('SKU ID.'),
      'text?': type('string').describe("Review's text."),
      'title?': type('string').describe("Review's title."),
      'verifiedPurchaser?': type('boolean').describe(
        'If the reviewer is a verified purchaser (`true`) or not (`false`).',
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReviewReviewId = os
  .route({
    method: 'GET',
    path: '/review/{reviewId}',
    tags: ['Review'],
    summary: 'Get Review by Review ID',
    description: 'Retrieves information of a product review by its ID.',
  })
  .input(type({ reviewId: type('string') }))
  .output(
    type({
      'approved?': type('boolean').describe(
        'If the review was approved (`true`) or not (`false`).',
      ),
      'id?': type('string').describe('Review ID.'),
      'locale?': type('string | null').describe("Review's locale."),
      'location?': type('string | null').describe("Review's origin location."),
      'pastReviews?': type('string | null').describe('Past reviews of the same product.'),
      'productId?': type('string').describe('Product ID.'),
      'rating?': type('number').describe('Customer rating.'),
      'reviewDateTime?': type('string').describe("Review's date and time."),
      'reviewerName?': type('string').describe('Reviewer name.'),
      'searchDate?': type('string').describe("Review's search date."),
      'shopperId?': type('string').describe('Shopper email.'),
      'sku?': type('string | null').describe('SKU ID.'),
      'text?': type('string').describe("Review's text."),
      'title?': type('string').describe("Review's title."),
      'verifiedPurchaser?': type('boolean').describe(
        'If the reviewer is a verified purchaser (`true`) or not (`false`).',
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReviewReviewId = os
  .route({
    method: 'DELETE',
    path: '/review/{reviewId}',
    tags: ['Review'],
    summary: 'Delete Review',
    description: 'Deletes an existing review.',
  })
  .input(type({ reviewId: type('string') }))
  .output(type('boolean').describe('If the review was deleted (`true`) or not (`false`).'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReviewReviewId = os
  .route({
    method: 'PATCH',
    path: '/review/{reviewId}',
    tags: ['Review'],
    summary: 'Update a Review',
    description: 'Updates the information of a review.',
  })
  .input(
    type({
      reviewId: type('string'),
      'locale?': type('string | null').describe("Review's locale."),
      productId: type('string').describe('Product ID.'),
      rating: type('number').describe('Customer rating.'),
      reviewerName: type('string').describe('Reviewer name.'),
      'shopperId?': type('string').describe('Shopper email.'),
      text: type('string').describe("Review's text."),
      title: type('string').describe("Review's title."),
      'verifiedPurchaser?': type('boolean').describe(
        'If the reviewer is a verified purchaser (`true`) or not (`false`).',
      ),
    }),
  )
  .output(
    type({
      'approved?': type('boolean').describe(
        'If the review was approved (`true`) or not (`false`).',
      ),
      'id?': type('string').describe('Review ID.'),
      'locale?': type('string | null').describe("Review's locale."),
      'location?': type('string | null').describe("Review's origin location."),
      'pastReviews?': type('string | null').describe('Past reviews of the same product.'),
      'productId?': type('string').describe('Product ID.'),
      'rating?': type('number').describe('Customer rating.'),
      'reviewDateTime?': type('string').describe("Review's date and time."),
      'reviewerName?': type('string').describe('Reviewer name.'),
      'searchDate?': type('string').describe("Review's search date."),
      'shopperId?': type('string').describe('Shopper email.'),
      'sku?': type('string | null').describe('SKU ID.'),
      'text?': type('string').describe("Review's text."),
      'title?': type('string').describe("Review's title."),
      'verifiedPurchaser?': type('boolean').describe(
        'If the reviewer is a verified purchaser (`true`) or not (`false`).',
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
