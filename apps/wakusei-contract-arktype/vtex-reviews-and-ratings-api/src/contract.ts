import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { SaveMultipleReviewsRequestSchema, SaveReviewRequestSchema } from './components'

export const contract = {
  getRatingProductId: oc
    .route({
      method: 'GET',
      path: '/rating/{productId}',
      tags: ['Rating'],
      summary: 'Get Product Rating',
      description: 'Retrieves the rating of a specific product.',
    })
    .input(type({ productId: type('string') }))
    .output(
      type({
        'average?': type('number').describe('Avarage rating of the product.'),
        'totalCount?': type('number').describe('Total amount of ranting of the product.'),
      }).describe(''),
    ),
  postReview: oc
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
    ),
  getReviewReviewId: oc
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
    ),
  deleteReviewReviewId: oc
    .route({
      method: 'DELETE',
      path: '/review/{reviewId}',
      tags: ['Review'],
      summary: 'Delete Review',
      description: 'Deletes an existing review.',
    })
    .input(type({ reviewId: type('string') }))
    .output(type('boolean').describe('If the review was deleted (`true`) or not (`false`).')),
  patchReviewReviewId: oc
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
    ),
  getReviews: oc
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
    ),
  postReviews: oc
    .route({
      method: 'POST',
      path: '/reviews',
      tags: ['Review'],
      summary: 'Create Multiple Reviews',
      description: 'Creates multiple reviews.',
    })
    .input(type(SaveMultipleReviewsRequestSchema).array().describe(''))
    .output(type(type('string').describe('Review ID.')).array().describe('List of review IDs.')),
  deleteReviews: oc
    .route({
      method: 'DELETE',
      path: '/reviews',
      tags: ['Review'],
      summary: 'Delete Multiple Reviews',
      description: 'Deletes multiple reviews at once.',
    })
    .input(type(type('string').describe('Review ID.')).array().describe('Array of reviews IDs.'))
    .output(type('boolean').describe('If the review was deleted (`true`) or not (`false`).')),
}
