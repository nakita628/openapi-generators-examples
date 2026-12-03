import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AlertRuleSchema,
  AlertRuleStatusSchema,
  AlertSchema,
  CurrentStatusSchema,
  DesiredStateSchema,
  DimensionDescriptionRecordSchema,
  EventQueryResultSchema,
  EventSchema,
  ForwarderListResponseSchema,
  ForwarderSchema,
  ListDimensionsDescriptionsResponseSchema,
  ListMetricsDescriptionsResponseSchema,
  MetricDescriptionRecordSchema,
  MetricQueryResultSchema,
  ResourceMetaSchema,
  TimeSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsAlertsRules: t.procedure.output(v.array(AlertRuleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnalyticsAlertsRules: t.procedure
    .input(AlertRuleSchema)
    .output(AlertRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsAlertsRulesAlertRuleName: t.procedure
    .input(v.object({ alertRuleName: v.string() }))
    .output(AlertRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyticsAlertsRulesAlertRuleName: t.procedure
    .input(
      v.object({
        alertRuleName: v.string(),
        metadata: ResourceMetaSchema,
        userEmail: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email of the user who created the Alert Rule.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        metric: v.pipe(
          v.string(),
          v.description('A valid metric from the catalog.'),
          v.metadata({ examples: ['upstream.network.latency.max'] }),
        ),
        aggregation: v.optional(
          v.pipe(
            v.string(),
            v.description('Aggregation of the metric over the configured period of time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The use of filter parameter limits the metrics data samples being taken into account for Alert Rule calculation\nto those matching the filter expression.\nFilter parameter syntax works the same as for `/analytics/metrics` API.\n\n- An empty filter parameter indicates that all collected data is going to be taken into account for Alert Rule calculation\n- `filter=app='myapp' AND (env='prod' or env='dev')` indicates that only samples related to desired app/env will be taken into account\n",
            ),
            v.metadata({
              examples: [
                "((app!='app1' OR app='app2') AND environment in ('dev', 'prod')) AND (tags!='*tag1*' AND interface='ens*')",
              ],
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When `groupBy` is provided, alerts will be triggered for each distinct group of provided dimension(s).\nGroupBy parameter syntax works the same as for `/analytics/metrics` API.\n',
            ),
            v.metadata({ examples: ['app,environment'] }),
          ),
        ),
        threshold: v.pipe(
          v.number(),
          v.description('Threshold to which the metric value will be compared to.'),
        ),
        operator: v.pipe(
          v.picklist(['ge', 'le']),
          v.description(
            'Operator that defines which metric values will trigger an alert:\n\n- `ge`: metric value must be greater than or equal to the threshold in order to trigger an alert\n- `le`: metric value must be less than or equal to the threshold in order to trigger an alert\n',
          ),
        ),
        period: v.pipe(
          v.string(),
          v.description(
            'Period from which the metric aggregated value is calculated.\n\nMust be a valid duration - a string starting with a number followed by a unit of time (`h`, `m` or `s`).\n\n24h is the maximum allowed period.\n',
          ),
          v.metadata({ examples: ['1h'] }),
        ),
        notificationType: v.optional(
          v.pipe(
            v.literal('email'),
            v.description(
              'Defines how notifications about triggered Alerts will be delivered to the user.',
            ),
          ),
        ),
        emailAddresses: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['user@example.com'] })),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        mute: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates if the Alert Rule is muted. (Muted Alert Rules will not trigger notifications).',
          ),
        ),
        status: v.optional(v.pipe(AlertRuleStatusSchema, v.metadata({ readOnly: true }))),
      }),
    )
    .output(AlertRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyticsAlertsRulesAlertRuleName: t.procedure
    .input(v.object({ alertRuleName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsAlertsRulesAlertRuleNameAlerts: t.procedure
    .input(v.object({ alertRuleName: v.string() }))
    .output(v.array(AlertSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsAlertsRulesAlertRuleNameAlertsAlertId: t.procedure
    .input(
      v.object({
        alertRuleName: v.string(),
        alertId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsCatalogsMetrics: t.procedure
    .output(ListMetricsDescriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsCatalogsMetricsMetricName: t.procedure
    .input(v.object({ metricName: v.string() }))
    .output(MetricDescriptionRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsCatalogsDimensions: t.procedure
    .output(ListDimensionsDescriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsCatalogsDimensionsDimensionName: t.procedure
    .input(v.object({ dimensionName: v.string() }))
    .output(DimensionDescriptionRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsEvents: t.procedure
    .input(
      v.object({
        startTime: v.optional(TimeSchema),
        endTime: v.optional(TimeSchema),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ["category IN ('agent','controller') AND level='debug' AND count > 100"],
            }),
          ),
        ),
        orderBy: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['name ASC,timestamp DESC'] })),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
        pageToken: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1573653786'] }))),
        pageSize: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 100),
          v.metadata({ examples: [10] }),
        ),
        includeTotal: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
      }),
    )
    .output(EventQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsEventsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['00112233-4455-6677-8899-aabbccddeeff'] })),
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsForwarders: t.procedure.output(ForwarderListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnalyticsForwarders: t.procedure
    .input(ForwarderSchema)
    .output(ForwarderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsForwardersForwarderName: t.procedure
    .input(v.object({ forwarderName: v.string() }))
    .output(ForwarderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyticsForwardersForwarderName: t.procedure
    .input(
      v.object({
        forwarderName: v.string(),
        metadata: ResourceMetaSchema,
        desiredState: DesiredStateSchema,
        currentStatus: v.optional(CurrentStatusSchema),
      }),
    )
    .output(ForwarderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyticsForwardersForwarderName: t.procedure
    .input(v.object({ forwarderName: v.string() }))
    .output(ForwarderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsMetrics: t.procedure
    .input(
      v.object({
        names: v.pipe(
          v.string(),
          v.metadata({
            examples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'],
          }),
        ),
        startTime: v.optional(TimeSchema),
        endTime: v.optional(TimeSchema),
        resolution: v.optional(v.pipe(v.string(), v.metadata({ examples: ['30s'] }))),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
              ],
            }),
          ),
        ),
        groupBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['app,environment'] }))),
        seriesLimit: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
        ),
        orderSeriesBy: v.pipe(
          v.optional(v.string(), 'SUM DESC'),
          v.metadata({ examples: ['MAX DESC'] }),
        ),
        dimensions: v.optional(v.pipe(v.string(), v.metadata({ examples: ['app,environment'] }))),
      }),
    )
    .output(MetricQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
