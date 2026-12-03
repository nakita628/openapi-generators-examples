import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .object({
        approved: z
          .boolean()
          .meta({ description: 'If the review was approved (`true`) or not (`false`).' })
          .exactOptional(),
        id: z.string().meta({ description: 'Review ID.' }).exactOptional(),
        locale: z.string().nullable().meta({ description: "Review's locale." }).exactOptional(),
        location: z
          .string()
          .nullable()
          .meta({ description: "Review's origin location." })
          .exactOptional(),
        pastReviews: z
          .string()
          .nullable()
          .meta({ description: 'Past reviews of the same product.' })
          .exactOptional(),
        productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
        rating: z.number().meta({ description: 'Customer rating.' }).exactOptional(),
        reviewDateTime: z.string().meta({ description: "Review's date and time." }).exactOptional(),
        reviewerName: z.string().meta({ description: 'Reviewer name.' }).exactOptional(),
        searchDate: z.string().meta({ description: "Review's search date." }).exactOptional(),
        shopperId: z.string().meta({ description: 'Shopper email.' }).exactOptional(),
        sku: z.string().nullable().meta({ description: 'SKU ID.' }).exactOptional(),
        text: z.string().meta({ description: "Review's text." }).exactOptional(),
        title: z.string().meta({ description: "Review's title." }).exactOptional(),
        verifiedPurchaser: z
          .boolean()
          .meta({
            description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
          })
          .exactOptional(),
      })
      .meta({
        description: '',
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
  .input(z.object({ reviewId: z.string().meta({ examples: ['1'] }) }))
  .output(
    z
      .object({
        approved: z
          .boolean()
          .meta({ description: 'If the review was approved (`true`) or not (`false`).' })
          .exactOptional(),
        id: z.string().meta({ description: 'Review ID.' }).exactOptional(),
        locale: z.string().nullable().meta({ description: "Review's locale." }).exactOptional(),
        location: z
          .string()
          .nullable()
          .meta({ description: "Review's origin location." })
          .exactOptional(),
        pastReviews: z
          .string()
          .nullable()
          .meta({ description: 'Past reviews of the same product.' })
          .exactOptional(),
        productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
        rating: z.number().meta({ description: 'Customer rating.' }).exactOptional(),
        reviewDateTime: z.string().meta({ description: "Review's date and time." }).exactOptional(),
        reviewerName: z.string().meta({ description: 'Reviewer name.' }).exactOptional(),
        searchDate: z.string().meta({ description: "Review's search date." }).exactOptional(),
        shopperId: z.string().meta({ description: 'Shopper email.' }).exactOptional(),
        sku: z.string().nullable().meta({ description: 'SKU ID.' }).exactOptional(),
        text: z.string().meta({ description: "Review's text." }).exactOptional(),
        title: z.string().meta({ description: "Review's title." }).exactOptional(),
        verifiedPurchaser: z
          .boolean()
          .meta({
            description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
          })
          .exactOptional(),
      })
      .meta({
        description: '',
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
  .input(z.object({ reviewId: z.string().meta({ examples: ['1'] }) }))
  .output(
    z
      .boolean()
      .meta({
        description: 'If the review was deleted (`true`) or not (`false`).',
        examples: [true],
      }),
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
    z.object({
      reviewId: z.string().meta({ examples: ['5323fdaa-c012-11ec-835d-0ebee58edbb3'] }),
      locale: z.string().nullable().meta({ description: "Review's locale." }).exactOptional(),
      productId: z.string().meta({ description: 'Product ID.' }),
      rating: z.number().meta({ description: 'Customer rating.' }),
      reviewerName: z.string().meta({ description: 'Reviewer name.' }),
      shopperId: z.string().meta({ description: 'Shopper email.' }).exactOptional(),
      text: z.string().meta({ description: "Review's text." }),
      title: z.string().meta({ description: "Review's title." }),
      verifiedPurchaser: z
        .boolean()
        .meta({ description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        approved: z
          .boolean()
          .meta({ description: 'If the review was approved (`true`) or not (`false`).' })
          .exactOptional(),
        id: z.string().meta({ description: 'Review ID.' }).exactOptional(),
        locale: z.string().nullable().meta({ description: "Review's locale." }).exactOptional(),
        location: z
          .string()
          .nullable()
          .meta({ description: "Review's origin location." })
          .exactOptional(),
        pastReviews: z
          .string()
          .nullable()
          .meta({ description: 'Past reviews of the same product.' })
          .exactOptional(),
        productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
        rating: z.number().meta({ description: 'Customer rating.' }).exactOptional(),
        reviewDateTime: z.string().meta({ description: "Review's date and time." }).exactOptional(),
        reviewerName: z.string().meta({ description: 'Reviewer name.' }).exactOptional(),
        searchDate: z.string().meta({ description: "Review's search date." }).exactOptional(),
        shopperId: z.string().meta({ description: 'Shopper email.' }).exactOptional(),
        sku: z.string().nullable().meta({ description: 'SKU ID.' }).exactOptional(),
        text: z.string().meta({ description: "Review's text." }).exactOptional(),
        title: z.string().meta({ description: "Review's title." }).exactOptional(),
        verifiedPurchaser: z
          .boolean()
          .meta({
            description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
          })
          .exactOptional(),
      })
      .meta({
        description: '',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
