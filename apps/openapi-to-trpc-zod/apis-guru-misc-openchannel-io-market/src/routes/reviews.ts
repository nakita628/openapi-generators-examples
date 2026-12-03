import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  getReviews: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReviews: t.procedure
    .input(
      z.object({
        appId: z.string(),
        userId: z.string(),
        userAccountId: z.string().exactOptional(),
        headline: z.string(),
        rating: z.int().min(0).max(500),
        description: z.string(),
        type: z.string().exactOptional(),
        mustOwnApp: z.boolean().exactOptional(),
        autoApprove: z.boolean().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewsReviewId: t.procedure.input(z.object({ reviewId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postReviewsReviewId: t.procedure
    .input(
      z.object({
        reviewId: z.string(),
        userId: z.string(),
        userAccountId: z.string(),
        headline: z.string(),
        rating: z.int().min(0).max(500),
        description: z.string(),
        customData: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReviewsReviewId: t.procedure
    .input(
      z.object({
        reviewId: z.string(),
        userId: z.string(),
        userAccountId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReviewsReviewId: t.procedure
    .input(
      z.object({
        reviewId: z.string(),
        userId: z.string(),
        userAccountId: z.string().exactOptional(),
        headline: z.string().exactOptional(),
        rating: z.int().min(0).max(500).exactOptional(),
        description: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
