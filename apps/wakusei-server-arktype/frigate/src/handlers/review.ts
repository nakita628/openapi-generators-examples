import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cameras?': type('string'),
      'labels?': type('string'),
      'zones?': type('string'),
      'reviewed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'severity?': SeverityEnumSchema,
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': type('string'),
    }),
  )
  .output(type(ReviewSegmentResponseSchema).array())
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
    type({
      'cameras?': type('string'),
      'labels?': type('string'),
      'zones?': type('string'),
      'timezone?': type('string'),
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
    type({
      'cameras?': type('string'),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'scale?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(ReviewActivityMotionResponseSchema).array())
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
  .input(type({ event_id: type('string') }))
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
  .input(type({ review_id: type('string') }))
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
  .input(type({ review_id: type('string') }))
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
  .input(type({ review_id: type('string') }))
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
    type({
      start_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_ts: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(type('unknown'))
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
    type({
      review_id: type('string'),
      'padding?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Padding to apply to clip.'),
    }),
  )
  .output(type('unknown'))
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
  .input(type({ event_id: type('string'), 'format?': type("'gif' | 'mp4'") }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
