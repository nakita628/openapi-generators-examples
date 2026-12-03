import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GenericResponseSchema,
  ReviewActivityMotionResponseSchema,
  ReviewSegmentResponseSchema,
  ReviewSummaryResponseSchema,
  SeverityEnumSchema,
} from '../components'

const t = initTRPC.create()

export const reviewRouter = t.router({
  getReview: t.procedure
    .input(
      v.object({
        cameras: v.optional(v.string(), 'all'),
        labels: v.optional(v.string(), 'all'),
        zones: v.optional(v.string(), 'all'),
        reviewed: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        severity: v.optional(SeverityEnumSchema),
        before: v.optional(v.number()),
        after: v.optional(v.number()),
        sort: v.optional(v.string()),
      }),
    )
    .output(v.array(ReviewSegmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewSummary: t.procedure
    .input(
      v.object({
        cameras: v.optional(v.string(), 'all'),
        labels: v.optional(v.string(), 'all'),
        zones: v.optional(v.string(), 'all'),
        timezone: v.optional(v.string(), 'UTC'),
      }),
    )
    .output(ReviewSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewActivityMotion: t.procedure
    .input(
      v.object({
        cameras: v.optional(v.string(), 'all'),
        before: v.optional(v.number()),
        after: v.optional(v.number()),
        scale: v.optional(v.pipe(v.number(), v.integer()), 30),
      }),
    )
    .output(v.array(ReviewActivityMotionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewEventEventId: t.procedure
    .input(v.object({ event_id: v.string() }))
    .output(ReviewSegmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewReviewId: t.procedure
    .input(v.object({ review_id: v.string() }))
    .output(ReviewSegmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReviewReviewIdRegenerateDescription: t.procedure
    .input(v.object({ review_id: v.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReviewReviewIdViewed: t.procedure
    .input(v.object({ review_id: v.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReviewSummarizeStartStartTsEndEndTs: t.procedure
    .input(v.object({ start_ts: v.number(), end_ts: v.number() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewReviewIdClipMp4: t.procedure
    .input(
      v.object({
        review_id: v.string(),
        padding: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('Padding to apply to clip.'),
        ),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewEventIdPreview: t.procedure
    .input(
      v.object({ event_id: v.string(), format: v.optional(v.picklist(['gif', 'mp4']), 'gif') }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
