import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GenericResponseSchema,
  ReviewActivityMotionResponseSchema,
  ReviewSegmentResponseSchema,
  ReviewSummaryResponseSchema,
  SeverityEnumSchema,
} from '../components'

export const getReview = os
  .route({
    method: 'GET',
    path: '/review',
    tags: ['Review'],
    summary: 'Review',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      cameras: z.string().default('all').exactOptional(),
      labels: z.string().default('all').exactOptional(),
      zones: z.string().default('all').exactOptional(),
      reviewed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      severity: SeverityEnumSchema.exactOptional(),
      before: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      after: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(z.array(ReviewSegmentResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReviewSummary = os
  .route({
    method: 'GET',
    path: '/review/summary',
    tags: ['Review'],
    summary: 'Review Summary',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      cameras: z.string().default('all').exactOptional(),
      labels: z.string().default('all').exactOptional(),
      zones: z.string().default('all').exactOptional(),
      timezone: z.string().default('UTC').exactOptional(),
    }),
  )
  .output(ReviewSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReviewActivityMotion = os
  .route({
    method: 'GET',
    path: '/review/activity/motion',
    tags: ['Review'],
    summary: 'Motion Activity',
    description: '**Access:** Any authenticated user.\n\nGet motion and audio activity.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      cameras: z.string().default('all').exactOptional(),
      before: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      after: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      scale: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(z.array(ReviewActivityMotionResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReviewEventEventId = os
  .route({
    method: 'GET',
    path: '/review/event/{event_id}',
    tags: ['Review'],
    summary: 'Get Review From Event',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ event_id: z.string() }))
  .output(ReviewSegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReviewReviewId = os
  .route({
    method: 'GET',
    path: '/review/{review_id}',
    tags: ['Review'],
    summary: 'Get Review',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ review_id: z.string() }))
  .output(ReviewSegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReviewReviewIdRegenerateDescription = os
  .route({
    method: 'PUT',
    path: '/review/{review_id}/regenerate_description',
    tags: ['Review'],
    summary: 'Generate a review item description',
    description:
      "**Access:** Admin role required.\n\nRe-runs a review item through the GenAI descriptions process.\n    Frames are always taken from recordings, and both alerts and detections are\n    accepted regardless of the camera's GenAI alerts/detections toggles.",
    successDescription: 'Successful Response',
  })
  .input(z.object({ review_id: z.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReviewReviewIdViewed = os
  .route({
    method: 'DELETE',
    path: '/review/{review_id}/viewed',
    tags: ['Review'],
    summary: 'Set Not Reviewed',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ review_id: z.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReviewSummarizeStartStartTsEndEndTs = os
  .route({
    method: 'POST',
    path: '/review/summarize/start/{start_ts}/end/{end_ts}',
    tags: ['Review'],
    summary: 'Generate Review Summary',
    description:
      '**Access:** Authenticated user with access to all cameras.\n\nUse GenAI to summarize review items over a period of time.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      start_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      end_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReviewReviewIdClipMp4 = os
  .route({
    method: 'GET',
    path: '/review/{review_id}/clip.mp4',
    tags: ['Media'],
    summary: 'Review Clip',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      review_id: z.string(),
      padding: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .meta({ description: 'Padding to apply to clip.' })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReviewEventIdPreview = os
  .route({
    method: 'GET',
    path: '/review/{event_id}/preview',
    tags: ['Media'],
    summary: 'Review Preview',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      event_id: z.string(),
      format: z.enum(['gif', 'mp4']).default('gif').exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
