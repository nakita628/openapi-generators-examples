import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  StatisticDbResponseSchema,
  StatisticMeasurementsResponseSchema,
  StatisticMetricsResponseSchema,
  StatisticQuerySchema,
  StatisticResponseSchema,
  StatisticTagsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const statisticsRouter = t.router({
  postStatisticsQuery: t.procedure
    .input(StatisticQuerySchema)
    .output(StatisticResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsDatabases: t.procedure
    .input(
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(StatisticDbResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsMeasurements: t.procedure
    .input(
      z.object({
        db: z.string(),
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(StatisticMeasurementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsMetrics: t.procedure
    .input(
      z.object({
        db: z.string(),
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(StatisticMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsTags: t.procedure
    .input(
      z.object({
        db: z.string(),
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(StatisticTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
