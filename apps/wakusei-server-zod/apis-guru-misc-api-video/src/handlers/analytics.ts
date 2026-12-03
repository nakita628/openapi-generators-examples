import { os } from '@orpc/server'
import * as z from 'zod'
import {
  RawStatisticsListLiveStreamAnalyticsResponseSchema,
  RawStatisticsListPlayerSessionEventsResponseSchema,
  RawStatisticsListSessionsResponseSchema,
} from '../components'

export const getAnalyticsLiveStreamsLiveStreamId = os
  .route({
    method: 'GET',
    path: '/analytics/live-streams/{liveStreamId}',
    tags: ['Analytics'],
    summary: 'List live stream player sessions',
    successDescription: 'Success',
  })
  .input(
    z.object({
      liveStreamId: z.string(),
      period: z.string().exactOptional(),
      currentPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(RawStatisticsListLiveStreamAnalyticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsSessionsSessionIdEvents = os
  .route({
    method: 'GET',
    path: '/analytics/sessions/{sessionId}/events',
    tags: ['Analytics'],
    summary: 'List player session events',
    description: "Useful to track and measure video's engagement.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      sessionId: z.string(),
      currentPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(RawStatisticsListPlayerSessionEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsVideosVideoId = os
  .route({
    method: 'GET',
    path: '/analytics/videos/{videoId}',
    tags: ['Analytics'],
    summary: 'List video player sessions',
    description:
      'Retrieve all available user sessions for a specific video. Tutorials that use the [analytics endpoint](https://api.video/blog/endpoints/analytics).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      videoId: z.string(),
      period: z.string().exactOptional(),
      metadata: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      currentPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(RawStatisticsListSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
