import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      liveStreamId: type('string'),
      'period?': type('string'),
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      sessionId: type('string'),
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      videoId: type('string'),
      'period?': type('string'),
      'metadata?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RawStatisticsListSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
