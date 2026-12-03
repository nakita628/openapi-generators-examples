import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  RawStatisticsListLiveStreamAnalyticsResponseSchema,
  RawStatisticsListPlayerSessionEventsResponseSchema,
  RawStatisticsListSessionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsLiveStreamsLiveStreamId: t.procedure
    .input(
      v.object({
        liveStreamId: v.string(),
        period: v.optional(v.string()),
        currentPage: v.optional(v.pipe(v.number(), v.integer()), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 25),
      }),
    )
    .output(RawStatisticsListLiveStreamAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsSessionsSessionIdEvents: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        currentPage: v.optional(v.pipe(v.number(), v.integer()), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 25),
      }),
    )
    .output(RawStatisticsListPlayerSessionEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsVideosVideoId: t.procedure
    .input(
      v.object({
        videoId: v.string(),
        period: v.optional(v.string()),
        metadata: v.optional(v.array(v.string())),
        currentPage: v.optional(v.pipe(v.number(), v.integer()), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 25),
      }),
    )
    .output(RawStatisticsListSessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
