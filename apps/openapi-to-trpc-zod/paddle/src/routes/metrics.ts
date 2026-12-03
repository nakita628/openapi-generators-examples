import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MetaSchema,
  MetricEntityDefinitionSchema,
  MetricEntitySchema,
  MetricsBucketIntervalSchema,
  MetricsExploreCursorSchema,
  MetricsExploreFilterSchema,
  MetricsExploreMeasureSchema,
  MetricsExploreOrderBySchema,
  MetricsExploreResponseSchema,
  MetricsTimeseriesActiveSubscribersSchema,
  MetricsTimeseriesChargebacksSchema,
  MetricsTimeseriesCheckoutConversionSchema,
  MetricsTimeseriesMonthlyRecurringRevenueChangeSchema,
  MetricsTimeseriesMonthlyRecurringRevenueSchema,
  MetricsTimeseriesRefundsSchema,
  MetricsTimeseriesRevenueSchema,
} from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetricsExploreEntities: t.procedure
    .input(z.object({ entity: MetricEntitySchema.exactOptional() }))
    .output(z.object({ data: z.array(MetricEntityDefinitionSchema), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetricsExplore: t.procedure
    .input(
      z.object({
        after: MetricsExploreCursorSchema.exactOptional(),
        entity: MetricEntitySchema.meta({
          description:
            'Entity name for the metric to query. One metric per request. An unknown value, including `subscriptions` in sandbox, returns `unknown_entity`.',
        }),
        from: z
          .string()
          .meta({
            description:
              "RFC 3339 datetime string or `YYYY-MM-DD` date for the start of the range, interpreted at 00:00 UTC. Inclusive. Must be within the metric's `max_lookback_days`, otherwise Paddle returns `max_lookback_exceeded`.",
            examples: ['2026-01-01'],
          }),
        to: z
          .string()
          .meta({
            description:
              'RFC 3339 datetime string or `YYYY-MM-DD` date for the end of the range, interpreted at 00:00 UTC. Exclusive. Clamped to the current time if in the future.',
            examples: ['2026-04-01'],
          }),
        measures: z
          .array(MetricsExploreMeasureSchema)
          .min(1)
          .meta({ description: 'One or more measures to compute.' }),
        interval: MetricsBucketIntervalSchema.default('month')
          .meta({
            description:
              'Interval that results are bucketed by. Every query is bucketed, so each entry in `timeseries` carries a `timestamp`.',
          })
          .exactOptional(),
        dimensions: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .default([])
          .meta({
            description:
              "Dimensions to group results by. Each combination of values returns as a segment. `timestamp` is implied by `interval`, so don't include it here.",
          })
          .exactOptional(),
        filters: z
          .array(MetricsExploreFilterSchema)
          .default([])
          .meta({
            description:
              'Filters to narrow results by dimension. Multiple filters are combined, so results must match all of them.',
          })
          .exactOptional(),
        order_by: z
          .array(MetricsExploreOrderBySchema)
          .meta({
            description:
              'Ordering. Required when you pass `dimensions`, because it decides which segments land on the page. Omitting it on a query with dimensions returns `invalid_field`.',
          })
          .exactOptional(),
        per_page: z
          .int()
          .min(1)
          .max(50)
          .default(5)
          .meta({
            description:
              'Number of segments returned per page, not datapoints. Each segment carries its complete timeseries. Paddle returns the maximum if you request more, so check `meta.pagination.per_page` to see how many came back. A page can hold at most 10,000 datapoints (`per_page` multiplied by the time buckets in your range), otherwise Paddle returns `too_many_datapoints`.\n\nDefault: `5`; Maximum: `50`.',
          })
          .exactOptional(),
      }),
    )
    .output(MetricsExploreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMonthlyRecurringRevenue: t.procedure
    .input(z.object({ from: z.iso.date(), to: z.iso.date() }))
    .output(z.object({ data: MetricsTimeseriesMonthlyRecurringRevenueSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsActiveSubscribers: t.procedure
    .input(z.object({ from: z.iso.date(), to: z.iso.date() }))
    .output(z.object({ data: MetricsTimeseriesActiveSubscribersSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMonthlyRecurringRevenueChange: t.procedure
    .input(z.object({ from: z.iso.date(), to: z.iso.date() }))
    .output(
      z.object({ data: MetricsTimeseriesMonthlyRecurringRevenueChangeSchema, meta: MetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsRevenue: t.procedure
    .input(z.object({ from: z.iso.date(), to: z.iso.date() }))
    .output(z.object({ data: MetricsTimeseriesRevenueSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsRefunds: t.procedure
    .input(z.object({ from: z.iso.date(), to: z.iso.date() }))
    .output(z.object({ data: MetricsTimeseriesRefundsSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsChargebacks: t.procedure
    .input(z.object({ from: z.iso.date(), to: z.iso.date() }))
    .output(z.object({ data: MetricsTimeseriesChargebacksSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsCheckoutConversion: t.procedure
    .input(z.object({ from: z.iso.date(), to: z.iso.date() }))
    .output(z.object({ data: MetricsTimeseriesCheckoutConversionSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
