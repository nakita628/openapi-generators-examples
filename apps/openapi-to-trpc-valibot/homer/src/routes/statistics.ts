import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'page[cursor]': v.string(),
          sort: v.string(),
        }),
      ),
    )
    .output(StatisticDbResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsMeasurements: t.procedure
    .input(
      v.object({
        db: v.string(),
        'page[limit]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(StatisticMeasurementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsMetrics: t.procedure
    .input(
      v.object({
        db: v.string(),
        'page[limit]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(StatisticMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsTags: t.procedure
    .input(
      v.object({
        db: v.string(),
        'page[limit]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(StatisticTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
