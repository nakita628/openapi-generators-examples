import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cameras: v.optional(v.optional(v.string(), 'all')),
      labels: v.optional(v.optional(v.string(), 'all')),
      zones: v.optional(v.optional(v.string(), 'all')),
      reviewed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      severity: v.optional(SeverityEnumSchema),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(v.array(ReviewSegmentResponseSchema))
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
    v.object({
      cameras: v.optional(v.optional(v.string(), 'all')),
      labels: v.optional(v.optional(v.string(), 'all')),
      zones: v.optional(v.optional(v.string(), 'all')),
      timezone: v.optional(v.optional(v.string(), 'UTC')),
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
    v.object({
      cameras: v.optional(v.optional(v.string(), 'all')),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      scale: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ReviewActivityMotionResponseSchema))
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
  .input(v.object({ event_id: v.string() }))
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
  .input(v.object({ review_id: v.string() }))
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
  .input(v.object({ review_id: v.string() }))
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
  .input(v.object({ review_id: v.string() }))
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
    v.object({
      start_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      end_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      review_id: v.string(),
      padding: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.description('Padding to apply to clip.'),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      event_id: v.string(),
      format: v.optional(v.optional(v.picklist(['gif', 'mp4']), 'gif')),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
