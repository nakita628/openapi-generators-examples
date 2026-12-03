import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  getReviews: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReviews: t.procedure
    .input(
      v.object({
        appId: v.string(),
        userId: v.string(),
        userAccountId: v.optional(v.string()),
        headline: v.string(),
        rating: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)),
        description: v.string(),
        type: v.optional(v.string()),
        mustOwnApp: v.optional(v.boolean()),
        autoApprove: v.optional(v.boolean()),
        customData: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewsReviewId: t.procedure.input(v.object({ reviewId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postReviewsReviewId: t.procedure
    .input(
      v.object({
        reviewId: v.string(),
        userId: v.string(),
        userAccountId: v.string(),
        headline: v.string(),
        rating: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)),
        description: v.string(),
        customData: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReviewsReviewId: t.procedure
    .input(
      v.object({ reviewId: v.string(), userId: v.string(), userAccountId: v.optional(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReviewsReviewId: t.procedure
    .input(
      v.object({
        reviewId: v.string(),
        userId: v.string(),
        userAccountId: v.optional(v.string()),
        headline: v.optional(v.string()),
        rating: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500))),
        description: v.optional(v.string()),
        customData: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
