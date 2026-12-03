import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getAnalyticsAlertsRules: t.procedure.output(z.array(AlertRuleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnalyticsAlertsRules: t.procedure
    .input(AlertRuleSchema)
    .output(AlertRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsAlertsRulesAlertRuleName: t.procedure
    .input(z.object({ alertRuleName: z.string() }))
    .output(AlertRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyticsAlertsRulesAlertRuleName: t.procedure
    .input(
      z.object({
        alertRuleName: z.string(),
        metadata: ResourceMetaSchema,
        userEmail: z
          .email()
          .meta({ description: 'Email of the user who created the Alert Rule.', readOnly: true })
          .exactOptional(),
        metric: z
          .string()
          .meta({
            description: 'A valid metric from the catalog.',
            examples: ['upstream.network.latency.max'],
          }),
        aggregation: z
          .string()
          .meta({
            description: 'Aggregation of the metric over the configured period of time.',
            readOnly: true,
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              "The use of filter parameter limits the metrics data samples being taken into account for Alert Rule calculation\nto those matching the filter expression.\nFilter parameter syntax works the same as for `/analytics/metrics` API.\n\n- An empty filter parameter indicates that all collected data is going to be taken into account for Alert Rule calculation\n- `filter=app='myapp' AND (env='prod' or env='dev')` indicates that only samples related to desired app/env will be taken into account\n",
            examples: [
              "((app!='app1' OR app='app2') AND environment in ('dev', 'prod')) AND (tags!='*tag1*' AND interface='ens*')",
            ],
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({
            description:
              'When `groupBy` is provided, alerts will be triggered for each distinct group of provided dimension(s).\nGroupBy parameter syntax works the same as for `/analytics/metrics` API.\n',
            examples: ['app,environment'],
          })
          .exactOptional(),
        threshold: z
          .number()
          .meta({ description: 'Threshold to which the metric value will be compared to.' }),
        operator: z
          .enum(['ge', 'le'])
          .meta({
            description:
              'Operator that defines which metric values will trigger an alert:\n\n- `ge`: metric value must be greater than or equal to the threshold in order to trigger an alert\n- `le`: metric value must be less than or equal to the threshold in order to trigger an alert\n',
          }),
        period: z
          .string()
          .meta({
            description:
              'Period from which the metric aggregated value is calculated.\n\nMust be a valid duration - a string starting with a number followed by a unit of time (`h`, `m` or `s`).\n\n24h is the maximum allowed period.\n',
            examples: ['1h'],
          }),
        notificationType: z
          .literal('email')
          .meta({
            description:
              'Defines how notifications about triggered Alerts will be delivered to the user.',
          })
          .exactOptional(),
        emailAddresses: z
          .array(z.email().meta({ examples: ['user@example.com'] }))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        mute: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Indicates if the Alert Rule is muted. (Muted Alert Rules will not trigger notifications).',
          })
          .exactOptional(),
        status: AlertRuleStatusSchema.meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(AlertRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyticsAlertsRulesAlertRuleName: t.procedure
    .input(z.object({ alertRuleName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsAlertsRulesAlertRuleNameAlerts: t.procedure
    .input(z.object({ alertRuleName: z.string() }))
    .output(z.array(AlertSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsAlertsRulesAlertRuleNameAlertsAlertId: t.procedure
    .input(z.object({ alertRuleName: z.string(), alertId: z.uuid() }))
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
    .input(z.object({ metricName: z.string() }))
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
    .input(z.object({ dimensionName: z.string() }))
    .output(DimensionDescriptionRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsEvents: t.procedure
    .input(
      z.object({
        startTime: TimeSchema.exactOptional(),
        endTime: TimeSchema.exactOptional(),
        filter: z
          .string()
          .meta({
            examples: ["category IN ('agent','controller') AND level='debug' AND count > 100"],
          })
          .exactOptional(),
        orderBy: z
          .string()
          .meta({ examples: ['name ASC,timestamp DESC'] })
          .exactOptional(),
        page: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({ examples: ['1573653786'] })
          .exactOptional(),
        pageSize: z
          .int()
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        includeTotal: z
          .boolean()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(EventQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsEventsId: t.procedure
    .input(
      z.object({ id: z.string().meta({ examples: ['00112233-4455-6677-8899-aabbccddeeff'] }) }),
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
    .input(z.object({ forwarderName: z.string() }))
    .output(ForwarderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyticsForwardersForwarderName: t.procedure
    .input(
      z.object({
        forwarderName: z.string(),
        metadata: ResourceMetaSchema,
        desiredState: DesiredStateSchema,
        currentStatus: CurrentStatusSchema.exactOptional(),
      }),
    )
    .output(ForwarderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyticsForwardersForwarderName: t.procedure
    .input(z.object({ forwarderName: z.string() }))
    .output(ForwarderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsMetrics: t.procedure
    .input(
      z.object({
        names: z
          .string()
          .meta({ examples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'] }),
        startTime: TimeSchema.exactOptional(),
        endTime: TimeSchema.exactOptional(),
        resolution: z
          .string()
          .meta({ examples: ['30s'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            examples: [
              "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
            ],
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({ examples: ['app,environment'] })
          .exactOptional(),
        seriesLimit: z
          .int()
          .meta({ examples: [25] })
          .exactOptional(),
        orderSeriesBy: z
          .string()
          .default('SUM DESC')
          .meta({ examples: ['MAX DESC'] })
          .exactOptional(),
        dimensions: z
          .string()
          .meta({ examples: ['app,environment'] })
          .exactOptional(),
      }),
    )
    .output(MetricQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
