import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ entity: MetricEntitySchema })))
    .output(v.object({ data: v.array(MetricEntityDefinitionSchema), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetricsExplore: t.procedure
    .input(
      v.object({
        after: v.optional(MetricsExploreCursorSchema),
        entity: v.pipe(
          MetricEntitySchema,
          v.description(
            'Entity name for the metric to query. One metric per request. An unknown value, including `subscriptions` in sandbox, returns `unknown_entity`.',
          ),
        ),
        from: v.pipe(
          v.string(),
          v.description(
            "RFC 3339 datetime string or `YYYY-MM-DD` date for the start of the range, interpreted at 00:00 UTC. Inclusive. Must be within the metric's `max_lookback_days`, otherwise Paddle returns `max_lookback_exceeded`.",
          ),
          v.metadata({ examples: ['2026-01-01'] }),
        ),
        to: v.pipe(
          v.string(),
          v.description(
            'RFC 3339 datetime string or `YYYY-MM-DD` date for the end of the range, interpreted at 00:00 UTC. Exclusive. Clamped to the current time if in the future.',
          ),
          v.metadata({ examples: ['2026-04-01'] }),
        ),
        measures: v.pipe(
          v.pipe(v.array(MetricsExploreMeasureSchema), v.minLength(1)),
          v.description('One or more measures to compute.'),
        ),
        interval: v.pipe(
          v.optional(MetricsBucketIntervalSchema, 'month'),
          v.description(
            'Interval that results are bucketed by. Every query is bucketed, so each entry in `timeseries` carries a `timestamp`.',
          ),
        ),
        dimensions: v.pipe(
          v.optional(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            [],
          ),
          v.description(
            "Dimensions to group results by. Each combination of values returns as a segment. `timestamp` is implied by `interval`, so don't include it here.",
          ),
        ),
        filters: v.pipe(
          v.optional(v.array(MetricsExploreFilterSchema), []),
          v.description(
            'Filters to narrow results by dimension. Multiple filters are combined, so results must match all of them.',
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.array(MetricsExploreOrderBySchema),
            v.description(
              'Ordering. Required when you pass `dimensions`, because it decides which segments land on the page. Omitting it on a query with dimensions returns `invalid_field`.',
            ),
          ),
        ),
        per_page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 5),
          v.description(
            'Number of segments returned per page, not datapoints. Each segment carries its complete timeseries. Paddle returns the maximum if you request more, so check `meta.pagination.per_page` to see how many came back. A page can hold at most 10,000 datapoints (`per_page` multiplied by the time buckets in your range), otherwise Paddle returns `too_many_datapoints`.\n\nDefault: `5`; Maximum: `50`.',
          ),
        ),
      }),
    )
    .output(MetricsExploreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMonthlyRecurringRevenue: t.procedure
    .input(
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(v.object({ data: MetricsTimeseriesMonthlyRecurringRevenueSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsActiveSubscribers: t.procedure
    .input(
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(v.object({ data: MetricsTimeseriesActiveSubscribersSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsMonthlyRecurringRevenueChange: t.procedure
    .input(
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(
      v.object({ data: MetricsTimeseriesMonthlyRecurringRevenueChangeSchema, meta: MetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsRevenue: t.procedure
    .input(
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(v.object({ data: MetricsTimeseriesRevenueSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsRefunds: t.procedure
    .input(
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(v.object({ data: MetricsTimeseriesRefundsSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsChargebacks: t.procedure
    .input(
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(v.object({ data: MetricsTimeseriesChargebacksSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsCheckoutConversion: t.procedure
    .input(
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(v.object({ data: MetricsTimeseriesCheckoutConversionSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
