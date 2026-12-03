import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.partial(
        v.object({
          approved: v.pipe(
            v.boolean(),
            v.description('If the review was approved (`true`) or not (`false`).'),
          ),
          id: v.pipe(v.string(), v.description('Review ID.')),
          locale: v.pipe(v.nullable(v.string()), v.description("Review's locale.")),
          location: v.pipe(v.nullable(v.string()), v.description("Review's origin location.")),
          pastReviews: v.pipe(
            v.nullable(v.string()),
            v.description('Past reviews of the same product.'),
          ),
          productId: v.pipe(v.string(), v.description('Product ID.')),
          rating: v.pipe(v.number(), v.description('Customer rating.')),
          reviewDateTime: v.pipe(v.string(), v.description("Review's date and time.")),
          reviewerName: v.pipe(v.string(), v.description('Reviewer name.')),
          searchDate: v.pipe(v.string(), v.description("Review's search date.")),
          shopperId: v.pipe(v.string(), v.description('Shopper email.')),
          sku: v.pipe(v.nullable(v.string()), v.description('SKU ID.')),
          text: v.pipe(v.string(), v.description("Review's text.")),
          title: v.pipe(v.string(), v.description("Review's title.")),
          verifiedPurchaser: v.pipe(
            v.boolean(),
            v.description('If the reviewer is a verified purchaser (`true`) or not (`false`).'),
          ),
        }),
      ),
      v.description(''),
      v.metadata({
        examples: [
          {
            approved: false,
            id: '5323fdaa-c012-11ec-835d-0ebee58edbb3',
            locale: 'en-US',
            location: null,
            pastReviews: null,
            productId: '65444',
            rating: 5,
            reviewDateTime: '04/19/2022 18:55:58',
            reviewerName: 'Arturo',
            searchDate: '2022-04-19T18:55:58Z',
            shopperId: 'user@email.com',
            sku: '2',
            text: 'It is the best product that I have seen',
            title: 'Good Product',
            verifiedPurchaser: false,
          },
        ],
      }),
    ),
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
  .input(v.object({ reviewId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
  .output(
    v.pipe(
      v.partial(
        v.object({
          approved: v.pipe(
            v.boolean(),
            v.description('If the review was approved (`true`) or not (`false`).'),
          ),
          id: v.pipe(v.string(), v.description('Review ID.')),
          locale: v.pipe(v.nullable(v.string()), v.description("Review's locale.")),
          location: v.pipe(v.nullable(v.string()), v.description("Review's origin location.")),
          pastReviews: v.pipe(
            v.nullable(v.string()),
            v.description('Past reviews of the same product.'),
          ),
          productId: v.pipe(v.string(), v.description('Product ID.')),
          rating: v.pipe(v.number(), v.description('Customer rating.')),
          reviewDateTime: v.pipe(v.string(), v.description("Review's date and time.")),
          reviewerName: v.pipe(v.string(), v.description('Reviewer name.')),
          searchDate: v.pipe(v.string(), v.description("Review's search date.")),
          shopperId: v.pipe(v.string(), v.description('Shopper email.')),
          sku: v.pipe(v.nullable(v.string()), v.description('SKU ID.')),
          text: v.pipe(v.string(), v.description("Review's text.")),
          title: v.pipe(v.string(), v.description("Review's title.")),
          verifiedPurchaser: v.pipe(
            v.boolean(),
            v.description('If the reviewer is a verified purchaser (`true`) or not (`false`).'),
          ),
        }),
      ),
      v.description(''),
      v.metadata({
        examples: [
          {
            approved: false,
            id: '5323fdaa-c012-11ec-835d-0ebee58edbb3',
            locale: 'en-US',
            location: null,
            pastReviews: null,
            productId: '1',
            rating: 5,
            reviewDateTime: '04/19/2022 18:55:58',
            reviewerName: 'Arturo',
            searchDate: '2022-04-19T18:55:58Z',
            shopperId: 'user@email.com',
            sku: '2',
            text: 'Great product.',
            title: 'Great product',
            verifiedPurchaser: false,
          },
        ],
      }),
    ),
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
  .input(v.object({ reviewId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
  .output(
    v.pipe(
      v.boolean(),
      v.description('If the review was deleted (`true`) or not (`false`).'),
      v.metadata({ examples: [true] }),
    ),
  )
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
    v.object({
      reviewId: v.pipe(
        v.string(),
        v.metadata({ examples: ['5323fdaa-c012-11ec-835d-0ebee58edbb3'] }),
      ),
      locale: v.optional(v.pipe(v.nullable(v.string()), v.description("Review's locale."))),
      productId: v.pipe(v.string(), v.description('Product ID.')),
      rating: v.pipe(v.number(), v.description('Customer rating.')),
      reviewerName: v.pipe(v.string(), v.description('Reviewer name.')),
      shopperId: v.optional(v.pipe(v.string(), v.description('Shopper email.'))),
      text: v.pipe(v.string(), v.description("Review's text.")),
      title: v.pipe(v.string(), v.description("Review's title.")),
      verifiedPurchaser: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If the reviewer is a verified purchaser (`true`) or not (`false`).'),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({
          approved: v.pipe(
            v.boolean(),
            v.description('If the review was approved (`true`) or not (`false`).'),
          ),
          id: v.pipe(v.string(), v.description('Review ID.')),
          locale: v.pipe(v.nullable(v.string()), v.description("Review's locale.")),
          location: v.pipe(v.nullable(v.string()), v.description("Review's origin location.")),
          pastReviews: v.pipe(
            v.nullable(v.string()),
            v.description('Past reviews of the same product.'),
          ),
          productId: v.pipe(v.string(), v.description('Product ID.')),
          rating: v.pipe(v.number(), v.description('Customer rating.')),
          reviewDateTime: v.pipe(v.string(), v.description("Review's date and time.")),
          reviewerName: v.pipe(v.string(), v.description('Reviewer name.')),
          searchDate: v.pipe(v.string(), v.description("Review's search date.")),
          shopperId: v.pipe(v.string(), v.description('Shopper email.')),
          sku: v.pipe(v.nullable(v.string()), v.description('SKU ID.')),
          text: v.pipe(v.string(), v.description("Review's text.")),
          title: v.pipe(v.string(), v.description("Review's title.")),
          verifiedPurchaser: v.pipe(
            v.boolean(),
            v.description('If the reviewer is a verified purchaser (`true`) or not (`false`).'),
          ),
        }),
      ),
      v.description(''),
      v.metadata({
        examples: [
          {
            approved: false,
            id: '5323fdaa-c012-11ec-835d-0ebee58edbb3',
            locale: 'en-US',
            location: null,
            pastReviews: null,
            productId: '1',
            rating: 5,
            reviewDateTime: '04/19/2022 18:55:58',
            reviewerName: 'Arturo',
            searchDate: '2022-04-19T18:55:58Z',
            shopperId: 'user@email.com',
            sku: '2',
            text: 'Great product.',
            title: 'Great product',
            verifiedPurchaser: false,
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
