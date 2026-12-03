import { os } from '@orpc/server'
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

export const getMetricsExploreEntities = os
  .route({
    method: 'GET',
    path: '/metrics/explore/entities',
    tags: ['Metrics'],
    summary: 'List Explore metric entities',
    description:
      "Returns a list of queryable Explore metrics and their related metadata, including time dimension, the dimensions you can group by, and measures with their allowed aggregations.\n\n`subscriptions` isn't available in sandbox, where it's treated as `unknown_entity`.\n\nBy default, Paddle returns all metrics that are available. Use the `entity` query parameter to return a single one.\n\nThe response is not paginated.",
    successDescription: 'The request has succeeded.',
  })
  .input(v.object({ entity: v.optional(MetricEntitySchema) }))
  .output(v.object({ data: v.array(MetricEntityDefinitionSchema), meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetricsExplore = os
  .route({
    method: 'POST',
    path: '/metrics/explore',
    tags: ['Metrics'],
    summary: 'Run an Explore metrics query',
    description:
      'Runs a query against a single Explore metric and returns timeseries data for it.\n\nPass the `entity` you want to query, a date range using `from` and `to`, an `interval`, and one or more `measures`. Include `dimensions` to break results down, `filters` to narrow them, and `order_by` to control which results are returned first.\n\nUse the [list Explore metric entities](https://developer.paddle.com/api-reference/metrics/list-explore-metric-entities) operation to see the dimensions, measures, and filters available for a metric.\n\nResults are broken down into segments, where a segment is one combination of the dimensions you grouped by. `per_page` limits the number of segments returned, not the number of datapoints. A page can hold up to 10,000 datapoints, calculated as `per_page` multiplied by the number of time buckets in your range. Requests over this limit return `too_many_datapoints`.\n\nIf successful, your response includes the query results in `data`, with a self-describing `fields` block and one entry in `series` for each segment.',
    successDescription:
      'A successful Explore query response: the result set plus pagination metadata.',
  })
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
      interval: v.optional(
        v.pipe(
          v.optional(MetricsBucketIntervalSchema, 'month'),
          v.description(
            'Interval that results are bucketed by. Every query is bucketed, so each entry in `timeseries` carries a `timestamp`.',
          ),
        ),
      ),
      dimensions: v.optional(
        v.pipe(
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
      ),
      filters: v.optional(
        v.pipe(
          v.optional(v.array(MetricsExploreFilterSchema), []),
          v.description(
            'Filters to narrow results by dimension. Multiple filters are combined, so results must match all of them.',
          ),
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
      per_page: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 5),
          v.description(
            'Number of segments returned per page, not datapoints. Each segment carries its complete timeseries. Paddle returns the maximum if you request more, so check `meta.pagination.per_page` to see how many came back. A page can hold at most 10,000 datapoints (`per_page` multiplied by the time buckets in your range), otherwise Paddle returns `too_many_datapoints`.\n\nDefault: `5`; Maximum: `50`.',
          ),
        ),
      ),
    }),
  )
  .output(MetricsExploreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsMonthlyRecurringRevenue = os
  .route({
    method: 'GET',
    path: '/metrics/monthly-recurring-revenue',
    tags: ['Metrics'],
    summary: 'Get MRR (monthly recurring revenue) metrics',
    description:
      'Returns timeseries data for monthly recurring revenue in a given date range. Trends have a daily granularity.\nCurrent monthly recurring revenue total. Includes new subscriptions, upgrades, downgrades and churn. Does not include one-time payments or deductions for Paddle fees.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsActiveSubscribers = os
  .route({
    method: 'GET',
    path: '/metrics/active-subscribers',
    tags: ['Metrics'],
    summary: 'Get active subscribers metrics',
    description:
      'Returns timeseries data for active subscriber counts in a given date range. Trends have a daily granularity.\nCurrent number of paying users with active subscriptions (does not include trialling users).\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsMonthlyRecurringRevenueChange = os
  .route({
    method: 'GET',
    path: '/metrics/monthly-recurring-revenue-change',
    tags: ['Metrics'],
    summary: 'Get MRR change (monthly recurring revenue change) metrics',
    description:
      'Returns timeseries data for monthly recurring revenue change in a given date range. Trends have a daily granularity.\nMonthly recurring revenue (MRR) change compared to the same time interval last month.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsRevenue = os
  .route({
    method: 'GET',
    path: '/metrics/revenue',
    tags: ['Metrics'],
    summary: 'Get net revenue metrics',
    description:
      'Returns timeseries data for revenue in a given date range. Trends have a daily granularity.\nNet revenue from completed payments (e.g. single purchase, subscription, B2B invoices) after tax & fees have been deducted, but before adjustments such as refunds or chargebacks.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsRefunds = os
  .route({
    method: 'GET',
    path: '/metrics/refunds',
    tags: ['Metrics'],
    summary: 'Get refund metrics',
    description:
      'Returns timeseries data for refunds in a given date range. Trends have a daily granularity.\nThe transaction subtotal (base cost minus discounts excluding taxes and fees) of refunded products returned to the customer. This does not include chargebacks.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsChargebacks = os
  .route({
    method: 'GET',
    path: '/metrics/chargebacks',
    tags: ['Metrics'],
    summary: 'Get chargeback metrics',
    description:
      'Returns timeseries data for chargebacks in a given date range. Trends have a daily granularity.\nTotal number of chargebacks received for the period. Does not include pre-chargeback alerts or chargeback reversals.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsCheckoutConversion = os
  .route({
    method: 'GET',
    path: '/metrics/checkout-conversion',
    tags: ['Metrics'],
    summary: 'Get checkout conversion metrics',
    description:
      'Returns timeseries data for checkout conversion in a given date range. Trends have a daily granularity.\nThe conversion rate for checkouts in the period. A checkout is considered converted when a payment is successfully completed.\n\nWhen `to` and `from` are the same, returns an empty timeseries.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
