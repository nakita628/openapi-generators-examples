import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SaveReviewRequestSchema } from '../components'

const t = initTRPC.create()

export const reviewRouter = t.router({
  postReview: t.procedure
    .input(Schema.toStandardSchemaV1(SaveReviewRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If the review was approved (`true`) or not (`false`).',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Review ID.' })),
          locale: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "Review's locale." }),
          ),
          location: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "Review's origin location." }),
          ),
          pastReviews: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Past reviews of the same product.',
            }),
          ),
          productId: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
          rating: Schema.optionalKey(Schema.Number.annotate({ description: 'Customer rating.' })),
          reviewDateTime: Schema.optionalKey(
            Schema.String.annotate({ description: "Review's date and time." }),
          ),
          reviewerName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reviewer name.' }),
          ),
          searchDate: Schema.optionalKey(
            Schema.String.annotate({ description: "Review's search date." }),
          ),
          shopperId: Schema.optionalKey(Schema.String.annotate({ description: 'Shopper email.' })),
          sku: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'SKU ID.' }),
          ),
          text: Schema.optionalKey(Schema.String.annotate({ description: "Review's text." })),
          title: Schema.optionalKey(Schema.String.annotate({ description: "Review's title." })),
          verifiedPurchaser: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
            }),
          ),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewReviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ reviewId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If the review was approved (`true`) or not (`false`).',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Review ID.' })),
          locale: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "Review's locale." }),
          ),
          location: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "Review's origin location." }),
          ),
          pastReviews: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Past reviews of the same product.',
            }),
          ),
          productId: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
          rating: Schema.optionalKey(Schema.Number.annotate({ description: 'Customer rating.' })),
          reviewDateTime: Schema.optionalKey(
            Schema.String.annotate({ description: "Review's date and time." }),
          ),
          reviewerName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reviewer name.' }),
          ),
          searchDate: Schema.optionalKey(
            Schema.String.annotate({ description: "Review's search date." }),
          ),
          shopperId: Schema.optionalKey(Schema.String.annotate({ description: 'Shopper email.' })),
          sku: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'SKU ID.' }),
          ),
          text: Schema.optionalKey(Schema.String.annotate({ description: "Review's text." })),
          title: Schema.optionalKey(Schema.String.annotate({ description: "Review's title." })),
          verifiedPurchaser: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
            }),
          ),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReviewReviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ reviewId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({
          description: 'If the review was deleted (`true`) or not (`false`).',
          jsonSchemaExamples: [true],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReviewReviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reviewId: Schema.String.annotate({
            jsonSchemaExamples: ['5323fdaa-c012-11ec-835d-0ebee58edbb3'],
          }),
          locale: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "Review's locale." }),
          ),
          productId: Schema.String.annotate({ description: 'Product ID.' }),
          rating: Schema.Number.annotate({ description: 'Customer rating.' }),
          reviewerName: Schema.String.annotate({ description: 'Reviewer name.' }),
          shopperId: Schema.optionalKey(Schema.String.annotate({ description: 'Shopper email.' })),
          text: Schema.String.annotate({ description: "Review's text." }),
          title: Schema.String.annotate({ description: "Review's title." }),
          verifiedPurchaser: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If the review was approved (`true`) or not (`false`).',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Review ID.' })),
          locale: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "Review's locale." }),
          ),
          location: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "Review's origin location." }),
          ),
          pastReviews: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Past reviews of the same product.',
            }),
          ),
          productId: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
          rating: Schema.optionalKey(Schema.Number.annotate({ description: 'Customer rating.' })),
          reviewDateTime: Schema.optionalKey(
            Schema.String.annotate({ description: "Review's date and time." }),
          ),
          reviewerName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reviewer name.' }),
          ),
          searchDate: Schema.optionalKey(
            Schema.String.annotate({ description: "Review's search date." }),
          ),
          shopperId: Schema.optionalKey(Schema.String.annotate({ description: 'Shopper email.' })),
          sku: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'SKU ID.' }),
          ),
          text: Schema.optionalKey(Schema.String.annotate({ description: "Review's text." })),
          title: Schema.optionalKey(Schema.String.annotate({ description: "Review's title." })),
          verifiedPurchaser: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
            }),
          ),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
