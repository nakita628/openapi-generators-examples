import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        cameras: z.string().default('all').exactOptional(),
        labels: z.string().default('all').exactOptional(),
        zones: z.string().default('all').exactOptional(),
        reviewed: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        severity: SeverityEnumSchema.exactOptional(),
        before: z.number().exactOptional(),
        after: z.number().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(z.array(ReviewSegmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewSummary: t.procedure
    .input(
      z.object({
        cameras: z.string().default('all').exactOptional(),
        labels: z.string().default('all').exactOptional(),
        zones: z.string().default('all').exactOptional(),
        timezone: z.string().default('UTC').exactOptional(),
      }),
    )
    .output(ReviewSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewActivityMotion: t.procedure
    .input(
      z.object({
        cameras: z.string().default('all').exactOptional(),
        before: z.number().exactOptional(),
        after: z.number().exactOptional(),
        scale: z.int().default(30).exactOptional(),
      }),
    )
    .output(z.array(ReviewActivityMotionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewEventEventId: t.procedure
    .input(z.object({ event_id: z.string() }))
    .output(ReviewSegmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewReviewId: t.procedure
    .input(z.object({ review_id: z.string() }))
    .output(ReviewSegmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReviewReviewIdRegenerateDescription: t.procedure
    .input(z.object({ review_id: z.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReviewReviewIdViewed: t.procedure
    .input(z.object({ review_id: z.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReviewSummarizeStartStartTsEndEndTs: t.procedure
    .input(z.object({ start_ts: z.number(), end_ts: z.number() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewReviewIdClipMp4: t.procedure
    .input(
      z.object({
        review_id: z.string(),
        padding: z
          .int()
          .default(0)
          .meta({ description: 'Padding to apply to clip.' })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewEventIdPreview: t.procedure
    .input(
      z.object({
        event_id: z.string(),
        format: z.enum(['gif', 'mp4']).default('gif').exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
