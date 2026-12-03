import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  RawStatisticsListLiveStreamAnalyticsResponseSchema,
  RawStatisticsListPlayerSessionEventsResponseSchema,
  RawStatisticsListSessionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsLiveStreamsLiveStreamId: t.procedure
    .input(
      z.object({
        liveStreamId: z.string(),
        period: z.string().exactOptional(),
        currentPage: z.int().default(1).exactOptional(),
        pageSize: z.int().default(25).exactOptional(),
      }),
    )
    .output(RawStatisticsListLiveStreamAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsSessionsSessionIdEvents: t.procedure
    .input(
      z.object({
        sessionId: z.string(),
        currentPage: z.int().default(1).exactOptional(),
        pageSize: z.int().default(25).exactOptional(),
      }),
    )
    .output(RawStatisticsListPlayerSessionEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsVideosVideoId: t.procedure
    .input(
      z.object({
        videoId: z.string(),
        period: z.string().exactOptional(),
        metadata: z.array(z.string()).exactOptional(),
        currentPage: z.int().default(1).exactOptional(),
        pageSize: z.int().default(25).exactOptional(),
      }),
    )
    .output(RawStatisticsListSessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
