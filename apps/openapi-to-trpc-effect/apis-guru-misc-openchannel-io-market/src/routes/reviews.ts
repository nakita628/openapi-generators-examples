import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  getReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String,
          userId: Schema.String,
          userAccountId: Schema.optionalKey(Schema.String),
          headline: Schema.String,
          rating: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(500),
          ),
          description: Schema.String,
          type: Schema.optionalKey(Schema.String),
          mustOwnApp: Schema.optionalKey(Schema.Boolean),
          autoApprove: Schema.optionalKey(Schema.Boolean),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewsReviewId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ reviewId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReviewsReviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reviewId: Schema.String,
          userId: Schema.String,
          userAccountId: Schema.String,
          headline: Schema.String,
          rating: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(500),
          ),
          description: Schema.String,
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReviewsReviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reviewId: Schema.String,
          userId: Schema.String,
          userAccountId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReviewsReviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reviewId: Schema.String,
          userId: Schema.String,
          userAccountId: Schema.optionalKey(Schema.String),
          headline: Schema.optionalKey(Schema.String),
          rating: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          description: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
