import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            average: v.pipe(
              v.number(),
              v.description('Avarage rating of the product.'),
              v.metadata({ examples: [3.86] }),
            ),
            totalCount: v.pipe(
              v.number(),
              v.description('Total amount of ranting of the product.'),
              v.metadata({ examples: [7] }),
            ),
          }),
        ),
        v.description(''),
        v.metadata({ examples: [{ average: 3.86, totalCount: 7 }] }),
      ),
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
    ),
  getReviewReviewId: oc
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
    ),
  deleteReviewReviewId: oc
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
    ),
  patchReviewReviewId: oc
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
      v.object({
        search_term: v.pipe(v.string(), v.metadata({ examples: ['search_term'] })),
        from: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
        order_by: v.pipe(v.string(), v.metadata({ examples: [':asc'] })),
        status: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
        product_id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      approved: v.pipe(
                        v.boolean(),
                        v.description('If the review was approved (`true`) or not (`false`).'),
                      ),
                      id: v.pipe(v.string(), v.description('Review ID.')),
                      locale: v.pipe(v.nullable(v.string()), v.description("Review's locale.")),
                      location: v.pipe(
                        v.nullable(v.string()),
                        v.description("Review's origin location."),
                      ),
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
                        v.description(
                          'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                        ),
                      ),
                    }),
                  ),
                  v.description("Review's information."),
                ),
              ),
              v.description('Array of reviews.'),
            ),
            range: v.pipe(
              v.partial(
                v.object({
                  from: v.pipe(v.number(), v.description('Zero base starting record number.')),
                  to: v.pipe(v.number(), v.description('Zero base ending record number.')),
                  total: v.pipe(v.number(), v.description('Total number of reviews on the list.')),
                }),
              ),
              v.description("Range of the review's list."),
            ),
          }),
        ),
        v.description(''),
        v.metadata({
          examples: [
            {
              data: [
                {
                  approved: true,
                  id: '1',
                  locale: null,
                  location: '',
                  pastReviews: null,
                  productId: '880035',
                  rating: 3,
                  reviewDateTime: '06/02/2021 20:58:43',
                  reviewerName: 'anon',
                  searchDate: '2021-06-02T20:58:43Z',
                  shopperId: 'anon@email.com',
                  sku: null,
                  text: 'anon',
                  title: 'anon',
                  verifiedPurchaser: false,
                },
                {
                  approved: true,
                  id: '2',
                  locale: null,
                  location: '',
                  pastReviews: null,
                  productId: '880035',
                  rating: 5,
                  reviewDateTime: '06/02/2021 21:00:00',
                  reviewerName: 'Brian',
                  searchDate: '2021-06-02T21:00:00Z',
                  shopperId: 'brian@email.com.br',
                  sku: null,
                  text: "it's cool",
                  title: 'logged in',
                  verifiedPurchaser: false,
                },
                {
                  approved: true,
                  id: 'c66d8bc0-787c-11ec-82ac-028dd4526e77',
                  locale: 'ko-KR',
                  location: null,
                  pastReviews: null,
                  productId: '880035',
                  rating: 3,
                  reviewDateTime: '01/18/2022 16:36:33',
                  reviewerName: 'ko-KR',
                  searchDate: '2022-01-18T16:36:33Z',
                  shopperId: 'user@email.com',
                  sku: null,
                  text: 'ko-KR',
                  title: 'Korean',
                  verifiedPurchaser: false,
                },
              ],
              range: { from: 0, to: 3, total: 26 },
            },
          ],
        }),
      ),
    ),
  postReviews: oc
    .route({
      method: 'POST',
      path: '/reviews',
      tags: ['Review'],
      summary: 'Create Multiple Reviews',
      description: 'Creates multiple reviews.',
    })
    .input(v.pipe(v.array(SaveMultipleReviewsRequestSchema), v.description('')))
    .output(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('Review ID.'))),
        v.description('List of review IDs.'),
      ),
    ),
  deleteReviews: oc
    .route({
      method: 'DELETE',
      path: '/reviews',
      tags: ['Review'],
      summary: 'Delete Multiple Reviews',
      description: 'Deletes multiple reviews at once.',
    })
    .input(
      v.pipe(
        v.optional(v.array(v.pipe(v.string(), v.description('Review ID.'))), [
          '1',
          '2',
          'c66d8bc0-787c-11ec-82ac-028dd4526e77',
        ]),
        v.description('Array of reviews IDs.'),
      ),
    )
    .output(
      v.pipe(
        v.boolean(),
        v.description('If the review was deleted (`true`) or not (`false`).'),
        v.metadata({ examples: [true] }),
      ),
    ),
}
