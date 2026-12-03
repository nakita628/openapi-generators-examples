import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getAnalyticsAlertsRules: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AlertRuleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsAlertsRules: t.procedure
    .input(Schema.toStandardSchemaV1(AlertRuleSchema))
    .output(Schema.toStandardSchemaV1(AlertRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsAlertsRulesAlertRuleName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String })))
    .output(Schema.toStandardSchemaV1(AlertRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyticsAlertsRulesAlertRuleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertRuleName: Schema.String,
          metadata: ResourceMetaSchema,
          userEmail: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Email of the user who created the Alert Rule.',
              readOnly: true,
            }),
          ),
          metric: Schema.String.annotate({
            description: 'A valid metric from the catalog.',
            jsonSchemaExamples: ['upstream.network.latency.max'],
          }),
          aggregation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Aggregation of the metric over the configured period of time.',
              readOnly: true,
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The use of filter parameter limits the metrics data samples being taken into account for Alert Rule calculation\nto those matching the filter expression.\nFilter parameter syntax works the same as for `/analytics/metrics` API.\n\n- An empty filter parameter indicates that all collected data is going to be taken into account for Alert Rule calculation\n- `filter=app='myapp' AND (env='prod' or env='dev')` indicates that only samples related to desired app/env will be taken into account\n",
              jsonSchemaExamples: [
                "((app!='app1' OR app='app2') AND environment in ('dev', 'prod')) AND (tags!='*tag1*' AND interface='ens*')",
              ],
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'When `groupBy` is provided, alerts will be triggered for each distinct group of provided dimension(s).\nGroupBy parameter syntax works the same as for `/analytics/metrics` API.\n',
              jsonSchemaExamples: ['app,environment'],
            }),
          ),
          threshold: Schema.Number.annotate({
            description: 'Threshold to which the metric value will be compared to.',
          }),
          operator: Schema.Literals(['ge', 'le']).annotate({
            description:
              'Operator that defines which metric values will trigger an alert:\n\n- `ge`: metric value must be greater than or equal to the threshold in order to trigger an alert\n- `le`: metric value must be less than or equal to the threshold in order to trigger an alert\n',
          }),
          period: Schema.String.annotate({
            description:
              'Period from which the metric aggregated value is calculated.\n\nMust be a valid duration - a string starting with a number followed by a unit of time (`h`, `m` or `s`).\n\n24h is the maximum allowed period.\n',
            jsonSchemaExamples: ['1h'],
          }),
          notificationType: Schema.optionalKey(
            Schema.Literal('email').annotate({
              description:
                'Defines how notifications about triggered Alerts will be delivered to the user.',
            }),
          ),
          emailAddresses: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({ jsonSchemaExamples: ['user@example.com'] }),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
          mute: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Indicates if the Alert Rule is muted. (Muted Alert Rules will not trigger notifications).',
          }),
          status: Schema.optionalKey(AlertRuleStatusSchema.annotate({ readOnly: true })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyticsAlertsRulesAlertRuleName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsAlertsRulesAlertRuleNameAlerts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AlertSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsAlertsRulesAlertRuleNameAlertsAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertRuleName: Schema.String,
          alertId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsCatalogsMetrics: t.procedure
    .output(Schema.toStandardSchemaV1(ListMetricsDescriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsCatalogsMetricsMetricName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ metricName: Schema.String })))
    .output(Schema.toStandardSchemaV1(MetricDescriptionRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsCatalogsDimensions: t.procedure
    .output(Schema.toStandardSchemaV1(ListDimensionsDescriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsCatalogsDimensionsDimensionName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dimensionName: Schema.String })))
    .output(Schema.toStandardSchemaV1(DimensionDescriptionRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startTime: Schema.optionalKey(TimeSchema),
          endTime: Schema.optionalKey(TimeSchema),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                "category IN ('agent','controller') AND level='debug' AND count > 100",
              ],
            }),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['name ASC,timestamp DESC'] }),
          ),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1573653786'] }),
          ),
          pageSize: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [10] }),
          includeTotal: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsEventsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['00112233-4455-6677-8899-aabbccddeeff'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsForwarders: t.procedure
    .output(Schema.toStandardSchemaV1(ForwarderListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalyticsForwarders: t.procedure
    .input(Schema.toStandardSchemaV1(ForwarderSchema))
    .output(Schema.toStandardSchemaV1(ForwarderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsForwardersForwarderName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ forwarderName: Schema.String })))
    .output(Schema.toStandardSchemaV1(ForwarderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyticsForwardersForwarderName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forwarderName: Schema.String,
          metadata: ResourceMetaSchema,
          desiredState: DesiredStateSchema,
          currentStatus: Schema.optionalKey(CurrentStatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForwarderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyticsForwardersForwarderName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ forwarderName: Schema.String })))
    .output(Schema.toStandardSchemaV1(ForwarderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          names: Schema.String.annotate({
            jsonSchemaExamples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'],
          }),
          startTime: Schema.optionalKey(TimeSchema),
          endTime: Schema.optionalKey(TimeSchema),
          resolution: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['30s'] })),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
              ],
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['app,environment'] }),
          ),
          seriesLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25] }),
          ),
          orderSeriesBy: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('SUM DESC')),
          ).annotate({ jsonSchemaExamples: ['MAX DESC'] }),
          dimensions: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['app,environment'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
