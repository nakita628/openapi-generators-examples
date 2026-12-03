import { os } from '@orpc/server'
import { type } from 'arktype'
import { SaveMultipleReviewsRequestSchema } from '../components'

export const getReviews = os
  .route({
    method: 'GET',
    path: '/reviews',
    tags: ['Review'],
    summary: 'Get a list of Reviews',
    description: 'Retrieves a list of reviews.',
  })
  .input(
    type({
      search_term: type('string'),
      from: type('string'),
      to: type('string'),
      order_by: type('string'),
      status: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      product_id: type('string'),
    }),
  )
  .output(
    type({
      'data?': type(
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
        }).describe("Review's information."),
      )
        .array()
        .describe('Array of reviews.'),
      'range?': type({
        'from?': type('number').describe('Zero base starting record number.'),
        'to?': type('number').describe('Zero base ending record number.'),
        'total?': type('number').describe('Total number of reviews on the list.'),
      }).describe("Range of the review's list."),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReviews = os
  .route({
    method: 'POST',
    path: '/reviews',
    tags: ['Review'],
    summary: 'Create Multiple Reviews',
    description: 'Creates multiple reviews.',
  })
  .input(type(SaveMultipleReviewsRequestSchema).array().describe(''))
  .output(type(type('string').describe('Review ID.')).array().describe('List of review IDs.'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReviews = os
  .route({
    method: 'DELETE',
    path: '/reviews',
    tags: ['Review'],
    summary: 'Delete Multiple Reviews',
    description: 'Deletes multiple reviews at once.',
  })
  .input(type(type('string').describe('Review ID.')).array().describe('Array of reviews IDs.'))
  .output(type('boolean').describe('If the review was deleted (`true`) or not (`false`).'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
