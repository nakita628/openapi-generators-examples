import { type } from 'arktype'

export const NotificationChannelIdSchema = type('string')
  .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type NotificationChannelIdSchema = typeof NotificationChannelIdSchema.infer

export const AddNotificationChannelResponseSchema = type({
  Id: type(NotificationChannelIdSchema).and(
    type('unknown').describe(' The ID of the added notification channel. '),
  ),
})

export type AddNotificationChannelResponseSchema = typeof AddNotificationChannelResponseSchema.infer

export const TopicArnSchema = type('string')
  .and(/^arn:aws[a-z0-9-]*:sns:[a-z0-9-]+:\d{12}:[^:]+$/)
  .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TopicArnSchema = typeof TopicArnSchema.infer

export const SnsChannelConfigSchema = type({
  'TopicArn?': type(TopicArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of an Amazon Simple Notification Service topic. ',
    ),
  ),
}).describe(
  '<p> Contains the Amazon Resource Name (ARN) of an Amazon Simple Notification Service topic. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
)

export type SnsChannelConfigSchema = typeof SnsChannelConfigSchema.infer

export const InsightSeveritySchema = type("'LOW' | 'MEDIUM' | 'HIGH'")

export type InsightSeveritySchema = typeof InsightSeveritySchema.infer

export const InsightSeveritiesSchema = type(type(InsightSeveritySchema).array()).and(
  type('0 <= unknown[] <= 3'),
)

export type InsightSeveritiesSchema = typeof InsightSeveritiesSchema.infer

export const NotificationMessageTypeSchema = type(
  "'NEW_INSIGHT' | 'CLOSED_INSIGHT' | 'NEW_ASSOCIATION' | 'SEVERITY_UPGRADED' | 'NEW_RECOMMENDATION'",
)

export type NotificationMessageTypeSchema = typeof NotificationMessageTypeSchema.infer

export const NotificationMessageTypesSchema = type(type(NotificationMessageTypeSchema).array()).and(
  type('0 <= unknown[] <= 5'),
)

export type NotificationMessageTypesSchema = typeof NotificationMessageTypesSchema.infer

export const NotificationFilterConfigSchema = type({
  'Severities?': type(InsightSeveritiesSchema).and(
    type('unknown').describe(
      ' The severity levels that you want to receive notifications for. For example, you can choose to receive notifications only for insights with <code>HIGH</code> and <code>MEDIUM</code> severity levels. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a>. ',
    ),
  ),
  'MessageTypes?': type(NotificationMessageTypesSchema).and(
    type('unknown').describe(
      ' The events that you want to receive notifications for. For example, you can choose to receive notifications only when the severity level is upgraded or a new insight is created. ',
    ),
  ),
}).describe(
  ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. You can choose to specify which events or message types to receive notifications for. You can also choose to specify which severity levels to receive notifications for. ',
)

export type NotificationFilterConfigSchema = typeof NotificationFilterConfigSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictExceptionSchema = typeof ConflictExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerExceptionSchema = typeof InternalServerExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededExceptionSchema = typeof ServiceQuotaExceededExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingExceptionSchema = typeof ThrottlingExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationExceptionSchema = typeof ValidationExceptionSchema.infer

export const DeleteInsightResponseSchema = type({})

export type DeleteInsightResponseSchema = typeof DeleteInsightResponseSchema.infer

export const NumOpenReactiveInsightsSchema = type('number.integer')

export type NumOpenReactiveInsightsSchema = typeof NumOpenReactiveInsightsSchema.infer

export const NumOpenProactiveInsightsSchema = type('number.integer')

export type NumOpenProactiveInsightsSchema = typeof NumOpenProactiveInsightsSchema.infer

export const NumMetricsAnalyzedSchema = type('number.integer')

export type NumMetricsAnalyzedSchema = typeof NumMetricsAnalyzedSchema.infer

export const ResourceHoursSchema = type('number.integer')

export type ResourceHoursSchema = typeof ResourceHoursSchema.infer

export const AnalyzedResourceCountSchema = type('number.integer')

export type AnalyzedResourceCountSchema = typeof AnalyzedResourceCountSchema.infer

export const DescribeAccountHealthResponseSchema = type({
  OpenReactiveInsights: type(NumOpenReactiveInsightsSchema).and(
    type('unknown').describe(
      ' An integer that specifies the number of open reactive insights in your Amazon Web Services account. ',
    ),
  ),
  OpenProactiveInsights: type(NumOpenProactiveInsightsSchema).and(
    type('unknown').describe(
      ' An integer that specifies the number of open proactive insights in your Amazon Web Services account. ',
    ),
  ),
  MetricsAnalyzed: type(NumMetricsAnalyzedSchema).and(
    type('unknown').describe(
      ' An integer that specifies the number of metrics that have been analyzed in your Amazon Web Services account. ',
    ),
  ),
  ResourceHours: type(ResourceHoursSchema).and(
    type('unknown').describe(
      'The number of Amazon DevOps Guru resource analysis hours billed to the current Amazon Web Services account in the last hour. ',
    ),
  ),
  'AnalyzedResourceCount?': type(AnalyzedResourceCountSchema).and(
    type('unknown').describe(
      ' Number of resources that DevOps Guru is monitoring in your Amazon Web Services account. ',
    ),
  ),
})

export type DescribeAccountHealthResponseSchema = typeof DescribeAccountHealthResponseSchema.infer

export const NumReactiveInsightsSchema = type('number.integer')

export type NumReactiveInsightsSchema = typeof NumReactiveInsightsSchema.infer

export const NumProactiveInsightsSchema = type('number.integer')

export type NumProactiveInsightsSchema = typeof NumProactiveInsightsSchema.infer

export const MeanTimeToRecoverInMillisecondsSchema = type('number.integer')

export type MeanTimeToRecoverInMillisecondsSchema =
  typeof MeanTimeToRecoverInMillisecondsSchema.infer

export const DescribeAccountOverviewResponseSchema = type({
  ReactiveInsights: type(NumReactiveInsightsSchema).and(
    type('unknown').describe(
      ' An integer that specifies the number of open reactive insights in your Amazon Web Services account that were created during the time range passed in. ',
    ),
  ),
  ProactiveInsights: type(NumProactiveInsightsSchema).and(
    type('unknown').describe(
      ' An integer that specifies the number of open proactive insights in your Amazon Web Services account that were created during the time range passed in. ',
    ),
  ),
  MeanTimeToRecoverInMilliseconds: type(MeanTimeToRecoverInMillisecondsSchema).and(
    type('unknown').describe(
      ' The Mean Time to Recover (MTTR) for all closed insights that were created during the time range passed in. ',
    ),
  ),
})

export type DescribeAccountOverviewResponseSchema =
  typeof DescribeAccountOverviewResponseSchema.infer

export const AnomalyIdSchema = type('string')
  .and(/^[\w~.-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AnomalyIdSchema = typeof AnomalyIdSchema.infer

export const AnomalySeveritySchema = type("'LOW' | 'MEDIUM' | 'HIGH'")

export type AnomalySeveritySchema = typeof AnomalySeveritySchema.infer

export const AnomalyStatusSchema = type("'ONGOING' | 'CLOSED'")

export type AnomalyStatusSchema = typeof AnomalyStatusSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const AnomalyTimeRangeSchema = type({
  StartTime: type(TimestampSchema).and(
    type('unknown').describe(' The time when the anomalous behavior started. '),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the anomalous behavior ended. '),
  ),
}).describe(
  ' A time range that specifies when the observed unusual behavior in an anomaly started and ended. This is different from <code>AnomalyReportedTimeRange</code>, which specifies the time range when DevOps Guru opens and then closes an anomaly. ',
)

export type AnomalyTimeRangeSchema = typeof AnomalyTimeRangeSchema.infer

export const AnomalyReportedTimeRangeSchema = type({
  OpenTime: type(TimestampSchema).and(
    type('unknown').describe(' The time when an anomaly is opened. '),
  ),
  'CloseTime?': type(TimestampSchema).and(
    type('unknown').describe(' The time when an anomaly is closed. '),
  ),
}).describe(
  ' A time range that specifies when DevOps Guru opens and then closes an anomaly. This is different from <code>AnomalyTimeRange</code>, which specifies the time range when DevOps Guru actually observes the anomalous behavior. ',
)

export type AnomalyReportedTimeRangeSchema = typeof AnomalyReportedTimeRangeSchema.infer

export const PredictionTimeRangeSchema = type({
  StartTime: type(TimestampSchema).and(
    type('unknown').describe(
      ' The time range during which a metric limit is expected to be exceeded. This applies to proactive insights only. ',
    ),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The time when the behavior in a proactive insight is expected to end. ',
    ),
  ),
}).describe(
  ' The time range during which anomalous behavior in a proactive anomaly or an insight is expected to occur. ',
)

export type PredictionTimeRangeSchema = typeof PredictionTimeRangeSchema.infer

export const CloudWatchMetricsMetricNameSchema = type('string')

export type CloudWatchMetricsMetricNameSchema = typeof CloudWatchMetricsMetricNameSchema.infer

export const CloudWatchMetricsNamespaceSchema = type('string')

export type CloudWatchMetricsNamespaceSchema = typeof CloudWatchMetricsNamespaceSchema.infer

export const CloudWatchMetricsDimensionNameSchema = type('string')

export type CloudWatchMetricsDimensionNameSchema = typeof CloudWatchMetricsDimensionNameSchema.infer

export const CloudWatchMetricsDimensionValueSchema = type('string')

export type CloudWatchMetricsDimensionValueSchema =
  typeof CloudWatchMetricsDimensionValueSchema.infer

export const CloudWatchMetricsDimensionSchema = type({
  'Name?': type(CloudWatchMetricsDimensionNameSchema).and(
    type('unknown').describe(' The name of the CloudWatch dimension. '),
  ),
  'Value?': type(CloudWatchMetricsDimensionValueSchema).and(
    type('unknown').describe(' The value of the CloudWatch dimension. '),
  ),
}).describe(
  ' The dimension of an Amazon CloudWatch metric that is used when DevOps Guru analyzes the resources in your account for operational problems and anomalous behavior. A dimension is a name/value pair that is part of the identity of a metric. A metric can have up to 10 dimensions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Dimension">Dimensions</a> in the <i>Amazon CloudWatch User Guide</i>. ',
)

export type CloudWatchMetricsDimensionSchema = typeof CloudWatchMetricsDimensionSchema.infer

export const CloudWatchMetricsDimensionsSchema = type(CloudWatchMetricsDimensionSchema).array()

export type CloudWatchMetricsDimensionsSchema = typeof CloudWatchMetricsDimensionsSchema.infer

export const CloudWatchMetricsStatSchema = type(
  "'Sum' | 'Average' | 'SampleCount' | 'Minimum' | 'Maximum' | 'p99' | 'p90' | 'p50'",
)

export type CloudWatchMetricsStatSchema = typeof CloudWatchMetricsStatSchema.infer

export const CloudWatchMetricsUnitSchema = type('string')

export type CloudWatchMetricsUnitSchema = typeof CloudWatchMetricsUnitSchema.infer

export const CloudWatchMetricsPeriodSchema = type('number.integer')

export type CloudWatchMetricsPeriodSchema = typeof CloudWatchMetricsPeriodSchema.infer

export const MetricValueSchema = type('number')

export type MetricValueSchema = typeof MetricValueSchema.infer

export const TimestampMetricValuePairSchema = type({
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'A <code>Timestamp</code> that specifies the time the event occurred. ',
    ),
  ),
  'MetricValue?': type(MetricValueSchema).and(
    type('unknown').describe('Value of the anomalous metric data point at respective Timestamp.'),
  ),
}).describe('A pair that contains metric values at the respective timestamp.')

export type TimestampMetricValuePairSchema = typeof TimestampMetricValuePairSchema.infer

export const TimestampMetricValuePairListSchema = type(TimestampMetricValuePairSchema).array()

export type TimestampMetricValuePairListSchema = typeof TimestampMetricValuePairListSchema.infer

export const CloudWatchMetricDataStatusCodeSchema = type(
  "'Complete' | 'InternalError' | 'PartialData'",
)

export type CloudWatchMetricDataStatusCodeSchema = typeof CloudWatchMetricDataStatusCodeSchema.infer

export const CloudWatchMetricsDataSummarySchema = type({
  'TimestampMetricValuePairList?': type(TimestampMetricValuePairListSchema).and(
    type('unknown').describe(
      'This is a list of Amazon CloudWatch metric values at given timestamp.',
    ),
  ),
  'StatusCode?': type(CloudWatchMetricDataStatusCodeSchema).and(
    type('unknown').describe(
      'This is an enum of the status showing whether the metric value pair list has partial or complete data, or if there was an error.',
    ),
  ),
}).describe('Contains information about the analyzed metrics that displayed anomalous behavior. ')

export type CloudWatchMetricsDataSummarySchema = typeof CloudWatchMetricsDataSummarySchema.infer

export const CloudWatchMetricsDetailSchema = type({
  'MetricName?': type(CloudWatchMetricsMetricNameSchema).and(
    type('unknown').describe(' The name of the CloudWatch metric. '),
  ),
  'Namespace?': type(CloudWatchMetricsNamespaceSchema).and(
    type('unknown').describe(
      ' The namespace of the CloudWatch metric. A namespace is a container for CloudWatch metrics. ',
    ),
  ),
  'Dimensions?': type(CloudWatchMetricsDimensionsSchema).and(
    type('unknown').describe(' An array of CloudWatch dimensions associated with '),
  ),
  'Stat?': type(CloudWatchMetricsStatSchema).and(
    type('unknown').describe(
      ' The type of statistic associated with the CloudWatch metric. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic">Statistics</a> in the <i>Amazon CloudWatch User Guide</i>. ',
    ),
  ),
  'Unit?': type(CloudWatchMetricsUnitSchema).and(
    type('unknown').describe(
      ' The unit of measure used for the CloudWatch metric. For example, <code>Bytes</code>, <code>Seconds</code>, <code>Count</code>, and <code>Percent</code>. ',
    ),
  ),
  'Period?': type(CloudWatchMetricsPeriodSchema).and(
    type('unknown').describe(
      ' The length of time associated with the CloudWatch metric in number of seconds. ',
    ),
  ),
  'MetricDataSummary?': type(CloudWatchMetricsDataSummarySchema).and(
    type('unknown').describe('This object returns anomaly metric data.'),
  ),
}).describe(' Information about an Amazon CloudWatch metric. ')

export type CloudWatchMetricsDetailSchema = typeof CloudWatchMetricsDetailSchema.infer

export const CloudWatchMetricsDetailsSchema = type(CloudWatchMetricsDetailSchema).array()

export type CloudWatchMetricsDetailsSchema = typeof CloudWatchMetricsDetailsSchema.infer

export const PerformanceInsightsMetricDisplayNameSchema = type('string')

export type PerformanceInsightsMetricDisplayNameSchema =
  typeof PerformanceInsightsMetricDisplayNameSchema.infer

export const PerformanceInsightsMetricUnitSchema = type('string')

export type PerformanceInsightsMetricUnitSchema = typeof PerformanceInsightsMetricUnitSchema.infer

export const PerformanceInsightsMetricNameSchema = type('string')

export type PerformanceInsightsMetricNameSchema = typeof PerformanceInsightsMetricNameSchema.infer

export const PerformanceInsightsMetricGroupSchema = type('string')

export type PerformanceInsightsMetricGroupSchema = typeof PerformanceInsightsMetricGroupSchema.infer

export const PerformanceInsightsMetricDimensionSchema = type('string')

export type PerformanceInsightsMetricDimensionSchema =
  typeof PerformanceInsightsMetricDimensionSchema.infer

export const PerformanceInsightsMetricDimensionsSchema = type(
  PerformanceInsightsMetricDimensionSchema,
).array()

export type PerformanceInsightsMetricDimensionsSchema =
  typeof PerformanceInsightsMetricDimensionsSchema.infer

export const PerformanceInsightsMetricLimitIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 10',
)

export type PerformanceInsightsMetricLimitIntegerSchema =
  typeof PerformanceInsightsMetricLimitIntegerSchema.infer

export const PerformanceInsightsMetricDimensionGroupSchema = type({
  'Group?': type(PerformanceInsightsMetricGroupSchema).and(
    type('unknown').describe(
      '<p>The name of the dimension group. Its valid values are:</p> <ul> <li> <p> <code>db</code> - The name of the database to which the client is connected (only Aurora PostgreSQL, Amazon RDS PostgreSQL, Aurora MySQL, Amazon RDS MySQL, and MariaDB)</p> </li> <li> <p> <code>db.application</code> - The name of the application that is connected to the database (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.host</code> - The host name of the connected client (all engines)</p> </li> <li> <p> <code>db.session_type</code> - The type of the current session (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.sql</code> - The SQL that is currently executing (all engines)</p> </li> <li> <p> <code>db.sql_tokenized</code> - The SQL digest (all engines)</p> </li> <li> <p> <code>db.wait_event</code> - The event for which the database backend is waiting (all engines)</p> </li> <li> <p> <code>db.wait_event_type</code> - The type of event for which the database backend is waiting (all engines)</p> </li> <li> <p> <code>db.user</code> - The user logged in to the database (all engines)</p> </li> </ul>',
    ),
  ),
  'Dimensions?': type(PerformanceInsightsMetricDimensionsSchema).and(
    type('unknown').describe(
      '<p>A list of specific dimensions from a dimension group. If this parameter is not present, then it signifies that all of the dimensions in the group were requested or are present in the response.</p> <p>Valid values for elements in the <code>Dimensions</code> array are:</p> <ul> <li> <p> <code>db.application.name</code> - The name of the application that is connected to the database (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.host.id</code> - The host ID of the connected client (all engines)</p> </li> <li> <p> <code>db.host.name</code> - The host name of the connected client (all engines)</p> </li> <li> <p> <code>db.name</code> - The name of the database to which the client is connected (only Aurora PostgreSQL, Amazon RDS PostgreSQL, Aurora MySQL, Amazon RDS MySQL, and MariaDB)</p> </li> <li> <p> <code>db.session_type.name</code> - The type of the current session (only Aurora PostgreSQL and RDS PostgreSQL)</p> </li> <li> <p> <code>db.sql.id</code> - The SQL ID generated by Performance Insights (all engines)</p> </li> <li> <p> <code>db.sql.db_id</code> - The SQL ID generated by the database (all engines)</p> </li> <li> <p> <code>db.sql.statement</code> - The SQL text that is being executed (all engines)</p> </li> <li> <p> <code>db.sql.tokenized_id</code> </p> </li> <li> <p> <code>db.sql_tokenized.id</code> - The SQL digest ID generated by Performance Insights (all engines)</p> </li> <li> <p> <code>db.sql_tokenized.db_id</code> - SQL digest ID generated by the database (all engines)</p> </li> <li> <p> <code>db.sql_tokenized.statement</code> - The SQL digest text (all engines)</p> </li> <li> <p> <code>db.user.id</code> - The ID of the user logged in to the database (all engines)</p> </li> <li> <p> <code>db.user.name</code> - The name of the user logged in to the database (all engines)</p> </li> <li> <p> <code>db.wait_event.name</code> - The event for which the backend is waiting (all engines)</p> </li> <li> <p> <code>db.wait_event.type</code> - The type of event for which the backend is waiting (all engines)</p> </li> <li> <p> <code>db.wait_event_type.name</code> - The name of the event type for which the backend is waiting (all engines)</p> </li> </ul>',
    ),
  ),
  'Limit?': type(PerformanceInsightsMetricLimitIntegerSchema).and(
    type('unknown').describe('The maximum number of items to fetch for this dimension group.'),
  ),
}).describe(
  '<p>A logical grouping of Performance Insights metrics for a related subject area. For example, the <code>db.sql</code> dimension group consists of the following dimensions: <code>db.sql.id</code>, <code>db.sql.db_id</code>, <code>db.sql.statement</code>, and <code>db.sql.tokenized_id</code>.</p> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
)

export type PerformanceInsightsMetricDimensionGroupSchema =
  typeof PerformanceInsightsMetricDimensionGroupSchema.infer

export const PerformanceInsightsMetricFilterValueSchema = type('string')

export type PerformanceInsightsMetricFilterValueSchema =
  typeof PerformanceInsightsMetricFilterValueSchema.infer

export const PerformanceInsightsMetricFilterMapSchema = type({
  '[string]': PerformanceInsightsMetricFilterValueSchema,
})

export type PerformanceInsightsMetricFilterMapSchema =
  typeof PerformanceInsightsMetricFilterMapSchema.infer

export const PerformanceInsightsMetricQuerySchema = type({
  'Metric?': type(PerformanceInsightsMetricNameSchema).and(
    type('unknown').describe(
      '<p>The name of the meteric used used when querying an Performance Insights <code>GetResourceMetrics</code> API for anomaly metrics.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - a scaled representation of the number of active sessions for the database engine.</p> </li> <li> <p> <code>db.sampledload.avg</code> - the raw number of active sessions for the database engine.</p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
    ),
  ),
  'GroupBy?': type(PerformanceInsightsMetricDimensionGroupSchema).and(
    type('unknown').describe(
      'The specification for how to aggregate the data points from a Performance Insights <code>GetResourceMetrics</code> API query. The Performance Insights query returns all of the dimensions within that group, unless you provide the names of specific dimensions within that group. You can also request that Performance Insights return a limited number of values for a dimension.',
    ),
  ),
  'Filter?': type(PerformanceInsightsMetricFilterMapSchema).and(
    type('unknown').describe(
      '<p>One or more filters to apply to a Performance Insights <code>GetResourceMetrics</code> API query. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> parameter.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>A single query to be processed. Use these parameters to query the Performance Insights <code>GetResourceMetrics</code> API to retrieve the metrics for an anomaly. For more information, see <code> <a href="https://docs.aws.amazon.com/performance-insights/latest/APIReference/API_GetResourceMetrics.html">GetResourceMetrics</a> </code> in the <i>Amazon RDS Performance Insights API Reference</i>.</p> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
)

export type PerformanceInsightsMetricQuerySchema = typeof PerformanceInsightsMetricQuerySchema.infer

export const PerformanceInsightsReferenceNameSchema = type('string')

export type PerformanceInsightsReferenceNameSchema =
  typeof PerformanceInsightsReferenceNameSchema.infer

export const PerformanceInsightsValueDoubleSchema = type('number')

export type PerformanceInsightsValueDoubleSchema = typeof PerformanceInsightsValueDoubleSchema.infer

export const PerformanceInsightsReferenceScalarSchema = type({
  'Value?': type(PerformanceInsightsValueDoubleSchema).and(
    type('unknown').describe('The reference value.'),
  ),
}).describe(
  'A reference value to compare Performance Insights metrics against to determine if the metrics demonstrate anomalous behavior.',
)

export type PerformanceInsightsReferenceScalarSchema =
  typeof PerformanceInsightsReferenceScalarSchema.infer

export const PerformanceInsightsReferenceMetricSchema = type({
  'MetricQuery?': type(PerformanceInsightsMetricQuerySchema).and(
    type('unknown').describe('A query to be processed on the metric.'),
  ),
}).describe('Information about a reference metric used to evaluate Performance Insights.')

export type PerformanceInsightsReferenceMetricSchema =
  typeof PerformanceInsightsReferenceMetricSchema.infer

export const PerformanceInsightsReferenceComparisonValuesSchema = type({
  'ReferenceScalar?': type(PerformanceInsightsReferenceScalarSchema).and(
    type('unknown').describe(
      'A scalar value DevOps Guru for a metric that DevOps Guru compares to actual metric values. This reference value is used to determine if an actual metric value should be considered anomalous.',
    ),
  ),
  'ReferenceMetric?': type(PerformanceInsightsReferenceMetricSchema).and(
    type('unknown').describe(
      'A metric that DevOps Guru compares to actual metric values. This reference metric is used to determine if an actual metric should be considered anomalous.',
    ),
  ),
}).describe(
  'Reference scalar values and other metrics that DevOps Guru displays on a graph in its console along with the actual metrics it analyzed. Compare these reference values to your actual metrics to help you understand anomalous behavior that DevOps Guru detected.',
)

export type PerformanceInsightsReferenceComparisonValuesSchema =
  typeof PerformanceInsightsReferenceComparisonValuesSchema.infer

export const PerformanceInsightsReferenceDataSchema = type({
  'Name?': type(PerformanceInsightsReferenceNameSchema).and(
    type('unknown').describe('The name of the reference data.'),
  ),
  'ComparisonValues?': type(PerformanceInsightsReferenceComparisonValuesSchema).and(
    type('unknown').describe(
      'The specific reference values used to evaluate the Performance Insights. For more information, see <code> <a href="https://docs.aws.amazon.com/devops-guru/latest/APIReference/API_PerformanceInsightsReferenceComparisonValues.html">PerformanceInsightsReferenceComparisonValues</a> </code>. ',
    ),
  ),
}).describe(
  'Reference data used to evaluate Performance Insights to determine if its performance is anomalous or not.',
)

export type PerformanceInsightsReferenceDataSchema =
  typeof PerformanceInsightsReferenceDataSchema.infer

export const PerformanceInsightsReferenceDataListSchema = type(
  PerformanceInsightsReferenceDataSchema,
).array()

export type PerformanceInsightsReferenceDataListSchema =
  typeof PerformanceInsightsReferenceDataListSchema.infer

export const PerformanceInsightsStatTypeSchema = type('string')

export type PerformanceInsightsStatTypeSchema = typeof PerformanceInsightsStatTypeSchema.infer

export const PerformanceInsightsStatSchema = type({
  'Type?': type(PerformanceInsightsStatTypeSchema).and(
    type('unknown').describe('The statistic type.'),
  ),
  'Value?': type(PerformanceInsightsValueDoubleSchema).and(
    type('unknown').describe('The value of the statistic.'),
  ),
}).describe('A statistic in a Performance Insights collection.')

export type PerformanceInsightsStatSchema = typeof PerformanceInsightsStatSchema.infer

export const PerformanceInsightsStatsSchema = type(PerformanceInsightsStatSchema).array()

export type PerformanceInsightsStatsSchema = typeof PerformanceInsightsStatsSchema.infer

export const PerformanceInsightsMetricsDetailSchema = type({
  'MetricDisplayName?': type(PerformanceInsightsMetricDisplayNameSchema).and(
    type('unknown').describe('The name used for a specific Performance Insights metric.'),
  ),
  'Unit?': type(PerformanceInsightsMetricUnitSchema).and(
    type('unknown').describe(
      'The unit of measure for a metric. For example, a session or a process.',
    ),
  ),
  'MetricQuery?': type(PerformanceInsightsMetricQuerySchema).and(
    type('unknown').describe(
      'A single query to be processed for the metric. For more information, see <code> <a href="https://docs.aws.amazon.com/devops-guru/latest/APIReference/API_PerformanceInsightsMetricQuery.html">PerformanceInsightsMetricQuery</a> </code>.',
    ),
  ),
  'ReferenceData?': type(PerformanceInsightsReferenceDataListSchema).and(
    type('unknown').describe(
      ' For more information, see <code> <a href="https://docs.aws.amazon.com/devops-guru/latest/APIReference/API_PerformanceInsightsReferenceData.html">PerformanceInsightsReferenceData</a> </code>. ',
    ),
  ),
  'StatsAtAnomaly?': type(PerformanceInsightsStatsSchema).and(
    type('unknown').describe(
      'The metric statistics during the anomalous period detected by DevOps Guru;',
    ),
  ),
  'StatsAtBaseline?': type(PerformanceInsightsStatsSchema).and(
    type('unknown').describe(
      'Typical metric statistics that are not considered anomalous. When DevOps Guru analyzes metrics, it compares them to <code>StatsAtBaseline</code> to help determine if they are anomalous.',
    ),
  ),
}).describe(
  '<p>Details about Performance Insights metrics.</p> <p>Amazon RDS Performance Insights enables you to monitor and explore different dimensions of database load based on data captured from a running DB instance. DB load is measured as average active sessions. Performance Insights provides the data to API consumers as a two-dimensional time-series dataset. The time dimension provides DB load data for each time point in the queried time range. Each time point decomposes overall load in relation to the requested dimensions, measured at that time point. Examples include SQL, Wait event, User, and Host. </p> <ul> <li> <p>To learn more about Performance Insights and Amazon Aurora DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_PerfInsights.html"> Amazon Aurora User Guide</a>. </p> </li> <li> <p>To learn more about Performance Insights and Amazon RDS DB instances, go to the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Amazon RDS User Guide</a>. </p> </li> </ul>',
)

export type PerformanceInsightsMetricsDetailSchema =
  typeof PerformanceInsightsMetricsDetailSchema.infer

export const PerformanceInsightsMetricsDetailsSchema = type(
  PerformanceInsightsMetricsDetailSchema,
).array()

export type PerformanceInsightsMetricsDetailsSchema =
  typeof PerformanceInsightsMetricsDetailsSchema.infer

export const AnomalySourceDetailsSchema = type({
  'CloudWatchMetrics?': type(CloudWatchMetricsDetailsSchema).and(
    type('unknown').describe(
      'An array of <code>CloudWatchMetricsDetail</code> objects that contain information about analyzed CloudWatch metrics that show anomalous behavior. ',
    ),
  ),
  'PerformanceInsightsMetrics?': type(PerformanceInsightsMetricsDetailsSchema).and(
    type('unknown').describe(
      'An array of <code>PerformanceInsightsMetricsDetail</code> objects that contain information about analyzed Performance Insights metrics that show anomalous behavior.',
    ),
  ),
}).describe(
  ' Details about the source of the anomalous operational data that triggered the anomaly.',
)

export type AnomalySourceDetailsSchema = typeof AnomalySourceDetailsSchema.infer

export const InsightIdSchema = type('string')
  .and(/^[\w-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type InsightIdSchema = typeof InsightIdSchema.infer

export const StackNameSchema = type('string')
  .and(/^[a-zA-Z*]+[a-zA-Z0-9-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StackNameSchema = typeof StackNameSchema.infer

export const StackNamesSchema = type(StackNameSchema).array()

export type StackNamesSchema = typeof StackNamesSchema.infer

export const CloudFormationCollectionSchema = type({
  'StackNames?': type(StackNamesSchema).and(
    type('unknown').describe(' An array of CloudFormation stack names. '),
  ),
}).describe(
  ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
)

export type CloudFormationCollectionSchema = typeof CloudFormationCollectionSchema.infer

export const AppBoundaryKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AppBoundaryKeySchema = typeof AppBoundaryKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*|\*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagValuesSchema = type(TagValueSchema).array()

export type TagValuesSchema = typeof TagValuesSchema.infer

export const TagCollectionSchema = type({
  AppBoundaryKey: type(AppBoundaryKeySchema).and(
    type('unknown').describe(
      '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
    ),
  ),
  TagValues: type(TagValuesSchema).and(
    type('unknown').describe(
      "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
    ),
  ),
}).describe(
  '<p>A collection of Amazon Web Services tags.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
)

export type TagCollectionSchema = typeof TagCollectionSchema.infer

export const TagCollectionsSchema = type(TagCollectionSchema).array()

export type TagCollectionsSchema = typeof TagCollectionsSchema.infer

export const ResourceCollectionSchema = type({
  'CloudFormation?': type(CloudFormationCollectionSchema).and(
    type('unknown').describe(
      ' An array of the names of Amazon Web Services CloudFormation stacks. The stacks define Amazon Web Services resources that DevOps Guru analyzes. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
    ),
  ),
  'Tags?': type(TagCollectionsSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services tags that are used by resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
    ),
  ),
}).describe(
  ' A collection of Amazon Web Services resources supported by DevOps Guru. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
)

export type ResourceCollectionSchema = typeof ResourceCollectionSchema.infer

export const AnomalyLimitSchema = type('number')

export type AnomalyLimitSchema = typeof AnomalyLimitSchema.infer

export const AnomalySourceSchema = type('string')

export type AnomalySourceSchema = typeof AnomalySourceSchema.infer

export const ResourceNameSchema = type('string')

export type ResourceNameSchema = typeof ResourceNameSchema.infer

export const ResourceTypeSchema = type('string')
  .and(/^[a-zA-Z]+[a-zA-Z0-9-_:]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceTypeSchema = typeof ResourceTypeSchema.infer

export const AnomalySourceMetadataSchema = type({
  'Source?': type(AnomalySourceSchema).and(type('unknown').describe('The source of the anomaly.')),
  'SourceResourceName?': type(ResourceNameSchema).and(
    type('unknown').describe("The name of the anomaly's resource."),
  ),
  'SourceResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe("The anomaly's resource type."),
  ),
}).describe(
  'Metadata about the detection source that generates proactive anomalies. The anomaly is detected using analysis of the metric data&#x2028; over a period of time',
)

export type AnomalySourceMetadataSchema = typeof AnomalySourceMetadataSchema.infer

export const AnomalyResourceSchema = type({
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Amazon Web Services resource.'),
  ),
  'Type?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the Amazon Web Services resource.'),
  ),
}).describe(
  'The Amazon Web Services resources in which DevOps Guru detected unusual behavior that resulted in the generation of an anomaly. When DevOps Guru detects multiple related anomalies, it creates and insight with details about the anomalous behavior and suggestions about how to correct the problem.',
)

export type AnomalyResourceSchema = typeof AnomalyResourceSchema.infer

export const AnomalyResourcesSchema = type(AnomalyResourceSchema).array()

export type AnomalyResourcesSchema = typeof AnomalyResourcesSchema.infer

export const AnomalyDescriptionSchema = type('string')

export type AnomalyDescriptionSchema = typeof AnomalyDescriptionSchema.infer

export const ProactiveAnomalySchema = type({
  'Id?': type(AnomalyIdSchema).and(type('unknown').describe(' The ID of a proactive anomaly. ')),
  'Severity?': type(AnomalySeveritySchema).and(
    type('unknown').describe(
      'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
    ),
  ),
  'Status?': type(AnomalyStatusSchema).and(
    type('unknown').describe(' The status of a proactive anomaly. '),
  ),
  'UpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(" The time of the anomaly's most recent update. "),
  ),
  'AnomalyTimeRange?': AnomalyTimeRangeSchema,
  'AnomalyReportedTimeRange?': type(AnomalyReportedTimeRangeSchema).and(
    type('unknown').describe(
      ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
    ),
  ),
  'PredictionTimeRange?': PredictionTimeRangeSchema,
  'SourceDetails?': type(AnomalySourceDetailsSchema).and(
    type('unknown').describe(
      ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
    ),
  ),
  'AssociatedInsightId?': type(InsightIdSchema).and(
    type('unknown').describe(
      ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
    ),
  ),
  'ResourceCollection?': ResourceCollectionSchema,
  'Limit?': type(AnomalyLimitSchema).and(
    type('unknown').describe(
      ' A threshold that was exceeded by behavior in analyzed resources. Exceeding this threshold is related to the anomalous behavior that generated this anomaly. ',
    ),
  ),
  'SourceMetadata?': type(AnomalySourceMetadataSchema).and(
    type('unknown').describe('The metadata for the anomaly.'),
  ),
  'AnomalyResources?': type(AnomalyResourcesSchema).and(
    type('unknown').describe(
      'Information about a resource in which DevOps Guru detected anomalous behavior.',
    ),
  ),
  'Description?': type(AnomalyDescriptionSchema).and(
    type('unknown').describe(' A description of the proactive anomaly. '),
  ),
}).describe('Information about an anomaly. This object is returned by <code>ListAnomalies</code>.')

export type ProactiveAnomalySchema = typeof ProactiveAnomalySchema.infer

export const AnomalyTypeSchema = type("'CAUSAL' | 'CONTEXTUAL'")

export type AnomalyTypeSchema = typeof AnomalyTypeSchema.infer

export const AnomalyNameSchema = type('string')

export type AnomalyNameSchema = typeof AnomalyNameSchema.infer

export const ReactiveAnomalySchema = type({
  'Id?': type(AnomalyIdSchema).and(type('unknown').describe('The ID of the reactive anomaly. ')),
  'Severity?': type(AnomalySeveritySchema).and(
    type('unknown').describe(
      'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
    ),
  ),
  'Status?': type(AnomalyStatusSchema).and(
    type('unknown').describe(' The status of the anomaly. '),
  ),
  'AnomalyTimeRange?': AnomalyTimeRangeSchema,
  'AnomalyReportedTimeRange?': type(AnomalyReportedTimeRangeSchema).and(
    type('unknown').describe(
      ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
    ),
  ),
  'SourceDetails?': type(AnomalySourceDetailsSchema).and(
    type('unknown').describe(
      ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
    ),
  ),
  'AssociatedInsightId?': type(InsightIdSchema).and(
    type('unknown').describe(
      ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
    ),
  ),
  'ResourceCollection?': ResourceCollectionSchema,
  'Type?': type(AnomalyTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the reactive anomaly. It can be one of the following types.</p> <ul> <li> <p> <code>CAUSAL</code> - the anomaly can cause a new insight.</p> </li> <li> <p> <code>CONTEXTUAL</code> - the anomaly contains additional information about an insight or its causal anomaly.</p> </li> </ul>',
    ),
  ),
  'Name?': type(AnomalyNameSchema).and(
    type('unknown').describe('The name of the reactive anomaly.'),
  ),
  'Description?': type(AnomalyDescriptionSchema).and(
    type('unknown').describe('A description of the reactive anomaly.'),
  ),
  'CausalAnomalyId?': type(AnomalyIdSchema).and(
    type('unknown').describe(
      'The ID of the causal anomaly that is associated with this reactive anomaly. The ID of a `CAUSAL` anomaly is always `NULL`.',
    ),
  ),
  'AnomalyResources?': type(AnomalyResourcesSchema).and(
    type('unknown').describe(
      'The Amazon Web Services resources in which anomalous behavior was detected by DevOps Guru.',
    ),
  ),
}).describe(
  'Details about a reactive anomaly. This object is returned by <code>ListAnomalies</code>.',
)

export type ReactiveAnomalySchema = typeof ReactiveAnomalySchema.infer

export const DescribeAnomalyResponseSchema = type({
  'ProactiveAnomaly?': type(ProactiveAnomalySchema).and(
    type('unknown').describe(
      ' A <code>ProactiveAnomaly</code> object that represents the requested anomaly. ',
    ),
  ),
  'ReactiveAnomaly?': type(ReactiveAnomalySchema).and(
    type('unknown').describe(
      ' A <code>ReactiveAnomaly</code> object that represents the requested anomaly. ',
    ),
  ),
})

export type DescribeAnomalyResponseSchema = typeof DescribeAnomalyResponseSchema.infer

export const EventSourceOptInStatusSchema = type("'ENABLED' | 'DISABLED'")

export type EventSourceOptInStatusSchema = typeof EventSourceOptInStatusSchema.infer

export const AmazonCodeGuruProfilerIntegrationSchema = type({
  'Status?': type(EventSourceOptInStatusSchema).and(
    type('unknown').describe(
      'The status of the CodeGuru Profiler integration. Specifies if DevOps Guru is enabled to consume recommendations that are generated from Amazon CodeGuru Profiler.',
    ),
  ),
}).describe(
  "Information about your account's integration with Amazon CodeGuru Profiler. This returns whether DevOps Guru is configured to consume recommendations generated from Amazon CodeGuru Profiler.",
)

export type AmazonCodeGuruProfilerIntegrationSchema =
  typeof AmazonCodeGuruProfilerIntegrationSchema.infer

export const EventSourcesConfigSchema = type({
  'AmazonCodeGuruProfiler?': type(AmazonCodeGuruProfilerIntegrationSchema).and(
    type('unknown').describe(
      'Information about whether DevOps Guru is configured to consume recommendations which are generated from AWS CodeGuru Profiler.',
    ),
  ),
}).describe(
  'Information about the integration of DevOps Guru as consumer with another AWS service, such as AWS CodeGuru Profiler via EventBridge.',
)

export type EventSourcesConfigSchema = typeof EventSourcesConfigSchema.infer

export const DescribeEventSourcesConfigResponseSchema = type({
  'EventSources?': type(EventSourcesConfigSchema).and(
    type('unknown').describe('Lists the event sources in the configuration.'),
  ),
})

export type DescribeEventSourcesConfigResponseSchema =
  typeof DescribeEventSourcesConfigResponseSchema.infer

export const InsightFeedbackOptionSchema = type(
  "'VALID_COLLECTION' | 'RECOMMENDATION_USEFUL' | 'ALERT_TOO_SENSITIVE' | 'DATA_NOISY_ANOMALY' | 'DATA_INCORRECT'",
)

export type InsightFeedbackOptionSchema = typeof InsightFeedbackOptionSchema.infer

export const InsightFeedbackSchema = type({
  'Id?': type(InsightIdSchema).and(type('unknown').describe(' The insight feedback ID. ')),
  'Feedback?': type(InsightFeedbackOptionSchema).and(
    type('unknown').describe(' The feedback provided by the customer. '),
  ),
}).describe(' Information about insight feedback received from a customer. ')

export type InsightFeedbackSchema = typeof InsightFeedbackSchema.infer

export const DescribeFeedbackResponseSchema = type({ 'InsightFeedback?': InsightFeedbackSchema })

export type DescribeFeedbackResponseSchema = typeof DescribeFeedbackResponseSchema.infer

export const InsightNameSchema = type('string')
  .and(/^[\s\S]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 530 || ctx.mustBe('at most 530 characters'))

export type InsightNameSchema = typeof InsightNameSchema.infer

export const InsightStatusSchema = type("'ONGOING' | 'CLOSED'")

export type InsightStatusSchema = typeof InsightStatusSchema.infer

export const InsightTimeRangeSchema = type({
  StartTime: type(TimestampSchema).and(
    type('unknown').describe(' The time when the behavior described in an insight started. '),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe(' The time when the behavior described in an insight ended. '),
  ),
}).describe(
  ' A time ranged that specifies when the observed behavior in an insight started and ended. ',
)

export type InsightTimeRangeSchema = typeof InsightTimeRangeSchema.infer

export const SsmOpsItemIdSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SsmOpsItemIdSchema = typeof SsmOpsItemIdSchema.infer

export const InsightDescriptionSchema = type('string')

export type InsightDescriptionSchema = typeof InsightDescriptionSchema.infer

export const ProactiveInsightSchema = type({
  'Id?': type(InsightIdSchema).and(type('unknown').describe('The ID of the proactive insight. ')),
  'Name?': type(InsightNameSchema).and(
    type('unknown').describe('The name of the proactive insight. '),
  ),
  'Severity?': type(InsightSeveritySchema).and(
    type('unknown').describe(
      'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
    ),
  ),
  'Status?': type(InsightStatusSchema).and(
    type('unknown').describe('The status of the proactive insight. '),
  ),
  'InsightTimeRange?': InsightTimeRangeSchema,
  'PredictionTimeRange?': PredictionTimeRangeSchema,
  'ResourceCollection?': ResourceCollectionSchema,
  'SsmOpsItemId?': type(SsmOpsItemIdSchema).and(
    type('unknown').describe(
      ' The ID of the Amazon Web Services System Manager OpsItem created for this insight. You must enable the creation of OpstItems insights before they are created for each insight. ',
    ),
  ),
  'Description?': type(InsightDescriptionSchema).and(
    type('unknown').describe('Describes the proactive insight.'),
  ),
}).describe(
  'Details about a proactive insight. This object is returned by <code>ListInsights</code>.',
)

export type ProactiveInsightSchema = typeof ProactiveInsightSchema.infer

export const ReactiveInsightSchema = type({
  'Id?': type(InsightIdSchema).and(type('unknown').describe(' The ID of a reactive insight. ')),
  'Name?': type(InsightNameSchema).and(
    type('unknown').describe(' The name of a reactive insight. '),
  ),
  'Severity?': type(InsightSeveritySchema).and(
    type('unknown').describe(
      'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
    ),
  ),
  'Status?': type(InsightStatusSchema).and(
    type('unknown').describe(' The status of a reactive insight. '),
  ),
  'InsightTimeRange?': InsightTimeRangeSchema,
  'ResourceCollection?': ResourceCollectionSchema,
  'SsmOpsItemId?': type(SsmOpsItemIdSchema).and(
    type('unknown').describe(
      ' The ID of the Amazon Web Services System Manager OpsItem created for this insight. You must enable the creation of OpstItems insights before they are created for each insight. ',
    ),
  ),
  'Description?': type(InsightDescriptionSchema).and(
    type('unknown').describe('Describes the reactive insight.'),
  ),
}).describe(
  ' Information about a reactive insight. This object is returned by <code>ListInsights</code>. ',
)

export type ReactiveInsightSchema = typeof ReactiveInsightSchema.infer

export const DescribeInsightResponseSchema = type({
  'ProactiveInsight?': type(ProactiveInsightSchema).and(
    type('unknown').describe(
      ' A <code>ProactiveInsight</code> object that represents the requested insight. ',
    ),
  ),
  'ReactiveInsight?': type(ReactiveInsightSchema).and(
    type('unknown').describe(
      ' A <code>ReactiveInsight</code> object that represents the requested insight. ',
    ),
  ),
})

export type DescribeInsightResponseSchema = typeof DescribeInsightResponseSchema.infer

export const DescribeOrganizationHealthResponseSchema = type({
  OpenReactiveInsights: type(NumOpenReactiveInsightsSchema).and(
    type('unknown').describe(
      'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
    ),
  ),
  OpenProactiveInsights: type(NumOpenProactiveInsightsSchema).and(
    type('unknown').describe(
      'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
    ),
  ),
  MetricsAnalyzed: type(NumMetricsAnalyzedSchema).and(
    type('unknown').describe(
      'An integer that specifies the number of metrics that have been analyzed in your organization.',
    ),
  ),
  ResourceHours: type(ResourceHoursSchema).and(
    type('unknown').describe(
      'The number of Amazon DevOps Guru resource analysis hours billed to the current Amazon Web Services account in the last hour. ',
    ),
  ),
})

export type DescribeOrganizationHealthResponseSchema =
  typeof DescribeOrganizationHealthResponseSchema.infer

export const AwsAccountIdSchema = type('string')
  .and(/^\d{12}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AwsAccountIdSchema = typeof AwsAccountIdSchema.infer

export const OrganizationalUnitIdSchema = type('string')
  .and(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/)
  .narrow((data, ctx) => [...data].length <= 68 || ctx.mustBe('at most 68 characters'))

export type OrganizationalUnitIdSchema = typeof OrganizationalUnitIdSchema.infer

export const DescribeOrganizationOverviewResponseSchema = type({
  ReactiveInsights: type(NumReactiveInsightsSchema).and(
    type('unknown').describe(
      'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
    ),
  ),
  ProactiveInsights: type(NumProactiveInsightsSchema).and(
    type('unknown').describe(
      'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
    ),
  ),
})

export type DescribeOrganizationOverviewResponseSchema =
  typeof DescribeOrganizationOverviewResponseSchema.infer

export const InsightHealthSchema = type({
  'OpenProactiveInsights?': type(NumOpenProactiveInsightsSchema).and(
    type('unknown').describe(' The number of open proactive insights. '),
  ),
  'OpenReactiveInsights?': type(NumOpenReactiveInsightsSchema).and(
    type('unknown').describe(' The number of open reactive insights. '),
  ),
  'MeanTimeToRecoverInMilliseconds?': type(MeanTimeToRecoverInMillisecondsSchema).and(
    type('unknown').describe(' The Meant Time to Recover (MTTR) for the insight. '),
  ),
}).describe(
  ' Information about the number of open reactive and proactive insights that can be used to gauge the health of your system. ',
)

export type InsightHealthSchema = typeof InsightHealthSchema.infer

export const CloudFormationHealthSchema = type({
  'StackName?': type(StackNameSchema).and(
    type('unknown').describe(' The name of the CloudFormation stack. '),
  ),
  'Insight?': type(InsightHealthSchema).and(
    type('unknown').describe(
      ' Information about the health of the Amazon Web Services resources in your account that are specified by an Amazon Web Services CloudFormation stack, including the number of open proactive, open reactive insights, and the Mean Time to Recover (MTTR) of closed insights. ',
    ),
  ),
  'AnalyzedResourceCount?': type(AnalyzedResourceCountSchema).and(
    type('unknown').describe(
      ' Number of resources that DevOps Guru is monitoring in your account that are specified by an Amazon Web Services CloudFormation stack. ',
    ),
  ),
}).describe(
  ' Information about the health of Amazon Web Services resources in your account that are specified by an Amazon Web Services CloudFormation stack. ',
)

export type CloudFormationHealthSchema = typeof CloudFormationHealthSchema.infer

export const CloudFormationHealthsSchema = type(CloudFormationHealthSchema).array()

export type CloudFormationHealthsSchema = typeof CloudFormationHealthsSchema.infer

export const ServiceNameSchema = type.enumerated(
  'API_GATEWAY',
  'APPLICATION_ELB',
  'AUTO_SCALING_GROUP',
  'CLOUD_FRONT',
  'DYNAMO_DB',
  'EC2',
  'ECS',
  'EKS',
  'ELASTIC_BEANSTALK',
  'ELASTI_CACHE',
  'ELB',
  'ES',
  'KINESIS',
  'LAMBDA',
  'NAT_GATEWAY',
  'NETWORK_ELB',
  'RDS',
  'REDSHIFT',
  'ROUTE_53',
  'S3',
  'SAGE_MAKER',
  'SNS',
  'SQS',
  'STEP_FUNCTIONS',
  'SWF',
)

export type ServiceNameSchema = typeof ServiceNameSchema.infer

export const ServiceInsightHealthSchema = type({
  'OpenProactiveInsights?': type(NumOpenProactiveInsightsSchema).and(
    type('unknown').describe(
      'The number of open proactive insights in the Amazon Web Services service',
    ),
  ),
  'OpenReactiveInsights?': type(NumOpenReactiveInsightsSchema).and(
    type('unknown').describe(
      'The number of open reactive insights in the Amazon Web Services service',
    ),
  ),
}).describe(
  'Contains the number of open proactive and reactive insights in an analyzed Amazon Web Services service.',
)

export type ServiceInsightHealthSchema = typeof ServiceInsightHealthSchema.infer

export const ServiceHealthSchema = type({
  'ServiceName?': type(ServiceNameSchema).and(
    type('unknown').describe('The name of the Amazon Web Services service.'),
  ),
  'Insight?': type(ServiceInsightHealthSchema).and(
    type('unknown').describe(
      'Represents the health of an Amazon Web Services service. This is a <code>ServiceInsightHealth</code> that contains the number of open proactive and reactive insights for this service.',
    ),
  ),
  'AnalyzedResourceCount?': type(AnalyzedResourceCountSchema).and(
    type('unknown').describe(
      ' Number of resources that DevOps Guru is monitoring in an analyzed Amazon Web Services service. ',
    ),
  ),
}).describe('Represents the health of an Amazon Web Services service.')

export type ServiceHealthSchema = typeof ServiceHealthSchema.infer

export const ServiceHealthsSchema = type(ServiceHealthSchema).array()

export type ServiceHealthsSchema = typeof ServiceHealthsSchema.infer

export const AccountInsightHealthSchema = type({
  'OpenProactiveInsights?': type(NumOpenProactiveInsightsSchema).and(
    type('unknown').describe(
      'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
    ),
  ),
  'OpenReactiveInsights?': type(NumOpenReactiveInsightsSchema).and(
    type('unknown').describe(
      'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
    ),
  ),
}).describe(
  ' Information about the number of open reactive and proactive insights that can be used to gauge the health of your system. ',
)

export type AccountInsightHealthSchema = typeof AccountInsightHealthSchema.infer

export const AccountHealthSchema = type({
  'AccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account. '),
  ),
  'Insight?': type(AccountInsightHealthSchema).and(
    type('unknown').describe(
      ' Information about the health of the Amazon Web Services resources in your account, including the number of open proactive, open reactive insights, and the Mean Time to Recover (MTTR) of closed insights. ',
    ),
  ),
}).describe(
  ' Returns the number of open reactive insights, the number of open proactive insights, and the number of metrics analyzed in your Amazon Web Services account. Use these numbers to gauge the health of operations in your Amazon Web Services account. ',
)

export type AccountHealthSchema = typeof AccountHealthSchema.infer

export const AccountHealthsSchema = type(AccountHealthSchema).array()

export type AccountHealthsSchema = typeof AccountHealthsSchema.infer

export const UuidNextTokenSchema = type('string')
  .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type UuidNextTokenSchema = typeof UuidNextTokenSchema.infer

export const TagHealthSchema = type({
  'AppBoundaryKey?': type(AppBoundaryKeySchema).and(
    type('unknown').describe(
      '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
    ),
  ),
  'TagValue?': type(TagValueSchema).and(
    type('unknown').describe(
      "<p>The value in an Amazon Web Services tag.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
    ),
  ),
  'Insight?': type(InsightHealthSchema).and(
    type('unknown').describe(
      'Information about the health of the Amazon Web Services resources in your account that are specified by an Amazon Web Services tag, including the number of open proactive, open reactive insights, and the Mean Time to Recover (MTTR) of closed insights. ',
    ),
  ),
  'AnalyzedResourceCount?': type(AnalyzedResourceCountSchema).and(
    type('unknown').describe(
      ' Number of resources that DevOps Guru is monitoring in your account that are specified by an Amazon Web Services tag. ',
    ),
  ),
}).describe(
  ' Information about the health of Amazon Web Services resources in your account that are specified by an Amazon Web Services tag <i>key</i>. ',
)

export type TagHealthSchema = typeof TagHealthSchema.infer

export const TagHealthsSchema = type(TagHealthSchema).array()

export type TagHealthsSchema = typeof TagHealthsSchema.infer

export const DescribeOrganizationResourceCollectionHealthResponseSchema = type({
  'CloudFormation?': type(CloudFormationHealthsSchema).and(
    type('unknown').describe(
      'The returned <code>CloudFormationHealthOverview</code> object that contains an <code>InsightHealthOverview</code> object with the requested system health information.',
    ),
  ),
  'Service?': type(ServiceHealthsSchema).and(
    type('unknown').describe(
      'An array of <code>ServiceHealth</code> objects that describes the health of the Amazon Web Services services associated with the resources in the collection.',
    ),
  ),
  'Account?': type(AccountHealthsSchema).and(
    type('unknown').describe("The name of the organization's account."),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
  'Tags?': type(TagHealthsSchema).and(
    type('unknown').describe(
      '<p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
    ),
  ),
})

export type DescribeOrganizationResourceCollectionHealthResponseSchema =
  typeof DescribeOrganizationResourceCollectionHealthResponseSchema.infer

export const DescribeResourceCollectionHealthResponseSchema = type({
  'CloudFormation?': type(CloudFormationHealthsSchema).and(
    type('unknown').describe(
      ' The returned <code>CloudFormationHealthOverview</code> object that contains an <code>InsightHealthOverview</code> object with the requested system health information. ',
    ),
  ),
  'Service?': type(ServiceHealthsSchema).and(
    type('unknown').describe(
      'An array of <code>ServiceHealth</code> objects that describes the health of the Amazon Web Services services associated with the resources in the collection.',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
  'Tags?': type(TagHealthsSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services tags that are used by resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
    ),
  ),
})

export type DescribeResourceCollectionHealthResponseSchema =
  typeof DescribeResourceCollectionHealthResponseSchema.infer

export const OptInStatusSchema = type("'ENABLED' | 'DISABLED'").describe(
  ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
)

export type OptInStatusSchema = typeof OptInStatusSchema.infer

export const OpsCenterIntegrationSchema = type({
  'OptInStatus?': type(OptInStatusSchema).and(
    type('unknown').describe(
      ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
    ),
  ),
}).describe(
  ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. ',
)

export type OpsCenterIntegrationSchema = typeof OpsCenterIntegrationSchema.infer

export const LogsAnomalyDetectionIntegrationSchema = type({
  'OptInStatus?': type(OptInStatusSchema).and(
    type('unknown').describe(
      'Specifies if DevOps Guru is configured to perform log anomaly detection on CloudWatch log groups.',
    ),
  ),
}).describe(
  ' Information about the integration of DevOps Guru with CloudWatch log groups for log anomaly detection. ',
)

export type LogsAnomalyDetectionIntegrationSchema =
  typeof LogsAnomalyDetectionIntegrationSchema.infer

export const ServiceIntegrationConfigSchema = type({
  'OpsCenter?': type(OpsCenterIntegrationSchema).and(
    type('unknown').describe(
      ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. ',
    ),
  ),
  'LogsAnomalyDetection?': type(LogsAnomalyDetectionIntegrationSchema).and(
    type('unknown').describe(
      ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
    ),
  ),
}).describe(
  ' Information about the integration of DevOps Guru with another Amazon Web Services service, such as Amazon Web Services Systems Manager. ',
)

export type ServiceIntegrationConfigSchema = typeof ServiceIntegrationConfigSchema.infer

export const DescribeServiceIntegrationResponseSchema = type({
  'ServiceIntegration?': ServiceIntegrationConfigSchema,
})

export type DescribeServiceIntegrationResponseSchema =
  typeof DescribeServiceIntegrationResponseSchema.infer

export const CostEstimationStackNamesSchema = type(type(StackNameSchema).array()).and(
  type('unknown[] == 1'),
)

export type CostEstimationStackNamesSchema = typeof CostEstimationStackNamesSchema.infer

export const CloudFormationCostEstimationResourceCollectionFilterSchema = type({
  'StackNames?': type(CostEstimationStackNamesSchema).and(
    type('unknown').describe(
      'An array of CloudFormation stack names. Its size is fixed at 1 item.',
    ),
  ),
}).describe(
  'Information about an Amazon Web Services CloudFormation stack used to create a monthly cost estimate for DevOps Guru to analyze Amazon Web Services resources. The maximum number of stacks you can specify for a cost estimate is one. The estimate created is for the cost to analyze the Amazon Web Services resources defined by the stack. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
)

export type CloudFormationCostEstimationResourceCollectionFilterSchema =
  typeof CloudFormationCostEstimationResourceCollectionFilterSchema.infer

export const CostEstimationTagValuesSchema = type(type(TagValueSchema).array()).and(
  type('unknown[] == 1'),
)

export type CostEstimationTagValuesSchema = typeof CostEstimationTagValuesSchema.infer

export const TagCostEstimationResourceCollectionFilterSchema = type({
  AppBoundaryKey: type(AppBoundaryKeySchema).and(
    type('unknown').describe(
      '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
    ),
  ),
  TagValues: type(CostEstimationTagValuesSchema).and(
    type('unknown').describe(
      "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
    ),
  ),
}).describe(
  'Information about a collection of Amazon Web Services resources that are identified by an Amazon Web Services tag. This collection of resources is used to create a monthly cost estimate for DevOps Guru to analyze Amazon Web Services resources. The maximum number of tags you can specify for a cost estimate is one. The estimate created is for the cost to analyze the Amazon Web Services resources defined by the tag. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
)

export type TagCostEstimationResourceCollectionFilterSchema =
  typeof TagCostEstimationResourceCollectionFilterSchema.infer

export const TagCostEstimationResourceCollectionFiltersSchema = type(
  TagCostEstimationResourceCollectionFilterSchema,
).array()

export type TagCostEstimationResourceCollectionFiltersSchema =
  typeof TagCostEstimationResourceCollectionFiltersSchema.infer

export const CostEstimationResourceCollectionFilterSchema = type({
  'CloudFormation?': type(CloudFormationCostEstimationResourceCollectionFilterSchema).and(
    type('unknown').describe(
      'An object that specifies the CloudFormation stack that defines the Amazon Web Services resources used to create a monthly estimate for DevOps Guru.',
    ),
  ),
  'Tags?': type(TagCostEstimationResourceCollectionFiltersSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services tags used to filter the resource collection that is used for a cost estimate.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
    ),
  ),
}).describe(
  'Information about a filter used to specify which Amazon Web Services resources are analyzed to create a monthly DevOps Guru cost estimate. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>. ',
)

export type CostEstimationResourceCollectionFilterSchema =
  typeof CostEstimationResourceCollectionFilterSchema.infer

export const CostEstimationStatusSchema = type("'ONGOING' | 'COMPLETED'")

export type CostEstimationStatusSchema = typeof CostEstimationStatusSchema.infer

export const CostEstimationServiceResourceStateSchema = type("'ACTIVE' | 'INACTIVE'")

export type CostEstimationServiceResourceStateSchema =
  typeof CostEstimationServiceResourceStateSchema.infer

export const CostEstimationServiceResourceCountSchema = type('number.integer')

export type CostEstimationServiceResourceCountSchema =
  typeof CostEstimationServiceResourceCountSchema.infer

export const CostSchema = type('number')

export type CostSchema = typeof CostSchema.infer

export const ServiceResourceCostSchema = type({
  'Type?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the Amazon Web Services resource.'),
  ),
  'State?': type(CostEstimationServiceResourceStateSchema).and(
    type('unknown').describe(
      'The state of the resource. The resource is <code>ACTIVE</code> if it produces metrics, events, or logs within an hour, otherwise it is <code>INACTIVE</code>. You pay for the number of active Amazon Web Services resource hours analyzed for each resource. Inactive resources are not charged. ',
    ),
  ),
  'Count?': type(CostEstimationServiceResourceCountSchema).and(
    type('unknown').describe(
      'The number of active resources analyzed for this service to create a monthly cost estimate.',
    ),
  ),
  'UnitCost?': type(CostSchema).and(
    type('unknown').describe(
      'The price per hour to analyze the resources in the service. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>.',
    ),
  ),
  'Cost?': type(CostSchema).and(
    type('unknown').describe(
      'The total estimated monthly cost to analyze the active resources for this resource.',
    ),
  ),
}).describe(
  'An object that contains information about the estimated monthly cost to analyze an Amazon Web Services resource. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>.',
)

export type ServiceResourceCostSchema = typeof ServiceResourceCostSchema.infer

export const ServiceResourceCostsSchema = type(ServiceResourceCostSchema).array()

export type ServiceResourceCostsSchema = typeof ServiceResourceCostsSchema.infer

export const CostEstimationTimeRangeSchema = type({
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The start time of the cost estimation.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The end time of the cost estimation.'),
  ),
}).describe('The time range of a cost estimation.')

export type CostEstimationTimeRangeSchema = typeof CostEstimationTimeRangeSchema.infer

export const GetCostEstimationResponseSchema = type({
  'ResourceCollection?': type(CostEstimationResourceCollectionFilterSchema).and(
    type('unknown').describe(
      'The collection of the Amazon Web Services resources used to create your monthly DevOps Guru cost estimate.',
    ),
  ),
  'Status?': type(CostEstimationStatusSchema).and(
    type('unknown').describe(
      "The status of creating this cost estimate. If it's still in progress, the status <code>ONGOING</code> is returned. If it is finished, the status <code>COMPLETED</code> is returned.",
    ),
  ),
  'Costs?': type(ServiceResourceCostsSchema).and(
    type('unknown').describe(
      'An array of <code>ResourceCost</code> objects that each contains details about the monthly cost estimate to analyze one of your Amazon Web Services resources.',
    ),
  ),
  'TimeRange?': type(CostEstimationTimeRangeSchema).and(
    type('unknown').describe('The start and end time of the cost estimation.'),
  ),
  'TotalCost?': type(CostSchema).and(
    type('unknown').describe(
      'The estimated monthly cost to analyze the Amazon Web Services resources. This value is the sum of the estimated costs to analyze each resource in the <code>Costs</code> object in this response.',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type GetCostEstimationResponseSchema = typeof GetCostEstimationResponseSchema.infer

export const CloudFormationCollectionFilterSchema = type({
  'StackNames?': type(StackNamesSchema).and(
    type('unknown').describe(' An array of CloudFormation stack names. '),
  ),
}).describe(
  ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
)

export type CloudFormationCollectionFilterSchema = typeof CloudFormationCollectionFilterSchema.infer

export const TagCollectionFilterSchema = type({
  AppBoundaryKey: type(AppBoundaryKeySchema).and(
    type('unknown').describe(
      '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
    ),
  ),
  TagValues: type(TagValuesSchema).and(
    type('unknown').describe(
      "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
    ),
  ),
}).describe(
  'A collection of Amazon Web Services tags used to filter insights. This is used to return insights generated from only resources that contain the tags in the tag collection.',
)

export type TagCollectionFilterSchema = typeof TagCollectionFilterSchema.infer

export const TagCollectionFiltersSchema = type(TagCollectionFilterSchema).array()

export type TagCollectionFiltersSchema = typeof TagCollectionFiltersSchema.infer

export const ResourceCollectionFilterSchema = type({
  'CloudFormation?': type(CloudFormationCollectionFilterSchema).and(
    type('unknown').describe(
      ' Information about Amazon Web Services CloudFormation stacks. You can use up to 500 stacks to specify which Amazon Web Services resources in your account to analyze. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacks.html">Stacks</a> in the <i>Amazon Web Services CloudFormation User Guide</i>. ',
    ),
  ),
  'Tags?': type(TagCollectionFiltersSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services tags used to filter the resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
    ),
  ),
}).describe(
  ' Information about a filter used to specify which Amazon Web Services resources are analyzed for anomalous behavior by DevOps Guru. ',
)

export type ResourceCollectionFilterSchema = typeof ResourceCollectionFilterSchema.infer

export const GetResourceCollectionResponseSchema = type({
  'ResourceCollection?': type(ResourceCollectionFilterSchema).and(
    type('unknown').describe(
      ' The requested list of Amazon Web Services resource collections. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type GetResourceCollectionResponseSchema = typeof GetResourceCollectionResponseSchema.infer

export const ProactiveAnomalySummarySchema = type({
  'Id?': type(AnomalyIdSchema).and(type('unknown').describe('The ID of the anomaly.')),
  'Severity?': type(AnomalySeveritySchema).and(
    type('unknown').describe(
      'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
    ),
  ),
  'Status?': type(AnomalyStatusSchema).and(type('unknown').describe('The status of the anomaly.')),
  'UpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(" The time of the anomaly's most recent update. "),
  ),
  'AnomalyTimeRange?': AnomalyTimeRangeSchema,
  'AnomalyReportedTimeRange?': type(AnomalyReportedTimeRangeSchema).and(
    type('unknown').describe(
      ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
    ),
  ),
  'PredictionTimeRange?': PredictionTimeRangeSchema,
  'SourceDetails?': type(AnomalySourceDetailsSchema).and(
    type('unknown').describe(
      ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
    ),
  ),
  'AssociatedInsightId?': type(InsightIdSchema).and(
    type('unknown').describe(
      ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
    ),
  ),
  'ResourceCollection?': ResourceCollectionSchema,
  'Limit?': type(AnomalyLimitSchema).and(
    type('unknown').describe(
      ' A threshold that was exceeded by behavior in analyzed resources. Exceeding this threshold is related to the anomalous behavior that generated this anomaly. ',
    ),
  ),
  'SourceMetadata?': type(AnomalySourceMetadataSchema).and(
    type('unknown').describe('The metadata of the source which detects proactive anomalies.'),
  ),
  'AnomalyResources?': type(AnomalyResourcesSchema).and(
    type('unknown').describe(
      'Information about a resource in which DevOps Guru detected anomalous behavior.',
    ),
  ),
  'Description?': type(AnomalyDescriptionSchema).and(
    type('unknown').describe(' A description of the proactive anomaly. '),
  ),
}).describe(
  'Details about a proactive anomaly. This object is returned by <code>DescribeAnomaly.</code> ',
)

export type ProactiveAnomalySummarySchema = typeof ProactiveAnomalySummarySchema.infer

export const ProactiveAnomaliesSchema = type(ProactiveAnomalySummarySchema).array()

export type ProactiveAnomaliesSchema = typeof ProactiveAnomaliesSchema.infer

export const ReactiveAnomalySummarySchema = type({
  'Id?': type(AnomalyIdSchema).and(type('unknown').describe(' The ID of the reactive anomaly. ')),
  'Severity?': type(AnomalySeveritySchema).and(
    type('unknown').describe(
      'The severity of the anomaly. The severity of anomalies that generate an insight determine that insight\'s severity. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
    ),
  ),
  'Status?': type(AnomalyStatusSchema).and(
    type('unknown').describe(' The status of the reactive anomaly. '),
  ),
  'AnomalyTimeRange?': AnomalyTimeRangeSchema,
  'AnomalyReportedTimeRange?': type(AnomalyReportedTimeRangeSchema).and(
    type('unknown').describe(
      ' An <code>AnomalyReportedTimeRange</code> object that specifies the time range between when the anomaly is opened and the time when it is closed. ',
    ),
  ),
  'SourceDetails?': type(AnomalySourceDetailsSchema).and(
    type('unknown').describe(
      ' Details about the source of the analyzed operational data that triggered the anomaly. The one supported source is Amazon CloudWatch metrics. ',
    ),
  ),
  'AssociatedInsightId?': type(InsightIdSchema).and(
    type('unknown').describe(
      ' The ID of the insight that contains this anomaly. An insight is composed of related anomalies. ',
    ),
  ),
  'ResourceCollection?': ResourceCollectionSchema,
  'Type?': type(AnomalyTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the reactive anomaly. It can be one of the following types.</p> <ul> <li> <p> <code>CAUSAL</code> - the anomaly can cause a new insight.</p> </li> <li> <p> <code>CONTEXTUAL</code> - the anomaly contains additional information about an insight or its causal anomaly.</p> </li> </ul>',
    ),
  ),
  'Name?': type(AnomalyNameSchema).and(
    type('unknown').describe('The name of the reactive anomaly.'),
  ),
  'Description?': type(AnomalyDescriptionSchema).and(
    type('unknown').describe('A description of the reactive anomaly.'),
  ),
  'CausalAnomalyId?': type(AnomalyIdSchema).and(
    type('unknown').describe(
      'The ID of the causal anomaly that is associated with this reactive anomaly. The ID of a `CAUSAL` anomaly is always `NULL`.',
    ),
  ),
  'AnomalyResources?': type(AnomalyResourcesSchema).and(
    type('unknown').describe(
      'The Amazon Web Services resources in which anomalous behavior was detected by DevOps Guru.',
    ),
  ),
}).describe(
  'Details about a reactive anomaly. This object is returned by <code>DescribeAnomaly.</code> ',
)

export type ReactiveAnomalySummarySchema = typeof ReactiveAnomalySummarySchema.infer

export const ReactiveAnomaliesSchema = type(ReactiveAnomalySummarySchema).array()

export type ReactiveAnomaliesSchema = typeof ReactiveAnomaliesSchema.infer

export const ListAnomaliesForInsightResponseSchema = type({
  'ProactiveAnomalies?': type(ProactiveAnomaliesSchema).and(
    type('unknown').describe(
      ' An array of <code>ProactiveAnomalySummary</code> objects that represent the requested anomalies ',
    ),
  ),
  'ReactiveAnomalies?': type(ReactiveAnomaliesSchema).and(
    type('unknown').describe(
      ' An array of <code>ReactiveAnomalySummary</code> objects that represent the requested anomalies ',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListAnomaliesForInsightResponseSchema =
  typeof ListAnomaliesForInsightResponseSchema.infer

export const ServiceNamesSchema = type(ServiceNameSchema).array()

export type ServiceNamesSchema = typeof ServiceNamesSchema.infer

export const ServiceCollectionSchema = type({
  'ServiceNames?': type(ServiceNamesSchema).and(
    type('unknown').describe(
      'An array of strings that each specifies the name of an Amazon Web Services service.',
    ),
  ),
}).describe('A collection of the names of Amazon Web Services services.')

export type ServiceCollectionSchema = typeof ServiceCollectionSchema.infer

export const LogGroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogGroupNameSchema = typeof LogGroupNameSchema.infer

export const NumberOfLogLinesScannedSchema = type('number.integer')

export type NumberOfLogLinesScannedSchema = typeof NumberOfLogLinesScannedSchema.infer

export const LogStreamNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogStreamNameSchema = typeof LogStreamNameSchema.infer

export const LogAnomalyTypeSchema = type(
  "'KEYWORD' | 'KEYWORD_TOKEN' | 'FORMAT' | 'HTTP_CODE' | 'BLOCK_FORMAT' | 'NUMERICAL_POINT' | 'NUMERICAL_NAN' | 'NEW_FIELD_NAME'",
)

export type LogAnomalyTypeSchema = typeof LogAnomalyTypeSchema.infer

export const LogAnomalyTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type LogAnomalyTokenSchema = typeof LogAnomalyTokenSchema.infer

export const LogEventIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogEventIdSchema = typeof LogEventIdSchema.infer

export const ExplanationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ExplanationSchema = typeof ExplanationSchema.infer

export const NumberOfLogLinesOccurrencesSchema = type('number.integer')

export type NumberOfLogLinesOccurrencesSchema = typeof NumberOfLogLinesOccurrencesSchema.infer

export const LogAnomalyClassSchema = type({
  'LogStreamName?': type(LogStreamNameSchema).and(
    type('unknown').describe(
      ' The name of the Amazon CloudWatch log stream that the anomalous log event belongs to. A log stream is a sequence of log events that share the same source. ',
    ),
  ),
  'LogAnomalyType?': type(LogAnomalyTypeSchema).and(
    type('unknown').describe(' The type of log anomaly that has been detected. '),
  ),
  'LogAnomalyToken?': type(LogAnomalyTokenSchema).and(
    type('unknown').describe(
      ' The token where the anomaly was detected. This may refer to an exception or another location, or it may be blank for log anomalies such as format anomalies. ',
    ),
  ),
  'LogEventId?': type(LogEventIdSchema).and(type('unknown').describe(' The ID of the log event. ')),
  'Explanation?': type(ExplanationSchema).and(
    type('unknown').describe(' The explanation for why the log event is considered an anomaly. '),
  ),
  'NumberOfLogLinesOccurrences?': type(NumberOfLogLinesOccurrencesSchema).and(
    type('unknown').describe(' The number of log lines where this anomalous log event occurs. '),
  ),
  'LogEventTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(' The time of the first occurrence of the anomalous log event. '),
  ),
}).describe(' Information about an anomalous log event found within a log group. ')

export type LogAnomalyClassSchema = typeof LogAnomalyClassSchema.infer

export const LogAnomalyClassesSchema = type(type(LogAnomalyClassSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type LogAnomalyClassesSchema = typeof LogAnomalyClassesSchema.infer

export const LogAnomalyShowcaseSchema = type({
  'LogAnomalyClasses?': type(LogAnomalyClassesSchema).and(
    type('unknown').describe(' A list of anomalous log events that may be related. '),
  ),
}).describe(' A cluster of similar anomalous log events found within a log group. ')

export type LogAnomalyShowcaseSchema = typeof LogAnomalyShowcaseSchema.infer

export const LogAnomalyShowcasesSchema = type(type(LogAnomalyShowcaseSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type LogAnomalyShowcasesSchema = typeof LogAnomalyShowcasesSchema.infer

export const AnomalousLogGroupSchema = type({
  'LogGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(' The name of the CloudWatch log group. '),
  ),
  'ImpactStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The time the anomalous log events began. The impact start time indicates the time of the first log anomaly event that occurs. ',
    ),
  ),
  'ImpactEndTime?': type(TimestampSchema).and(
    type('unknown').describe(' The time the anomalous log events stopped. '),
  ),
  'NumberOfLogLinesScanned?': type(NumberOfLogLinesScannedSchema).and(
    type('unknown').describe(
      ' The number of log lines that were scanned for anomalous log events. ',
    ),
  ),
  'LogAnomalyShowcases?': type(LogAnomalyShowcasesSchema).and(
    type('unknown').describe(
      ' The log anomalies in the log group. Each log anomaly displayed represents a cluster of similar anomalous log events. ',
    ),
  ),
}).describe(
  ' An Amazon CloudWatch log group that contains log anomalies and is used to generate an insight. ',
)

export type AnomalousLogGroupSchema = typeof AnomalousLogGroupSchema.infer

export const AnomalousLogGroupsSchema = type(AnomalousLogGroupSchema).array()

export type AnomalousLogGroupsSchema = typeof AnomalousLogGroupsSchema.infer

export const ListAnomalousLogGroupsResponseSchema = type({
  InsightId: type(InsightIdSchema).and(
    type('unknown').describe(' The ID of the insight containing the log groups. '),
  ),
  AnomalousLogGroups: type(AnomalousLogGroupsSchema).and(
    type('unknown').describe(
      ' The list of Amazon CloudWatch log groups that are related to an insight. ',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListAnomalousLogGroupsResponseSchema = typeof ListAnomalousLogGroupsResponseSchema.infer

export const EventIdSchema = type('string')

export type EventIdSchema = typeof EventIdSchema.infer

export const EventSourceSchema = type('string')
  .and(/^[a-z]+[a-z0-9]*\.amazonaws\.com|aws\.events$/)
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type EventSourceSchema = typeof EventSourceSchema.infer

export const EventNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type EventNameSchema = typeof EventNameSchema.infer

export const EventDataSourceSchema = type("'AWS_CLOUD_TRAIL' | 'AWS_CODE_DEPLOY'")

export type EventDataSourceSchema = typeof EventDataSourceSchema.infer

export const EventClassSchema = type(
  "'INFRASTRUCTURE' | 'DEPLOYMENT' | 'SECURITY_CHANGE' | 'CONFIG_CHANGE' | 'SCHEMA_CHANGE'",
)

export type EventClassSchema = typeof EventClassSchema.infer

export const EventResourceTypeSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type EventResourceTypeSchema = typeof EventResourceTypeSchema.infer

export const EventResourceNameSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type EventResourceNameSchema = typeof EventResourceNameSchema.infer

export const EventResourceArnSchema = type('string')
  .and(/^arn:aws[-a-z]*:[a-z0-9-]*:[a-z0-9-]*:\d{12}:.*$/)
  .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type EventResourceArnSchema = typeof EventResourceArnSchema.infer

export const EventResourceSchema = type({
  'Type?': type(EventResourceTypeSchema).and(
    type('unknown').describe(' The type of resource that emitted an event. '),
  ),
  'Name?': type(EventResourceNameSchema).and(
    type('unknown').describe(' The name of the resource that emitted an event. '),
  ),
  'Arn?': type(EventResourceArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the resource that emitted an event. ',
    ),
  ),
}).describe(
  ' The Amazon Web Services resource that emitted an event. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
)

export type EventResourceSchema = typeof EventResourceSchema.infer

export const EventResourcesSchema = type(EventResourceSchema).array()

export type EventResourcesSchema = typeof EventResourcesSchema.infer

export const EventSchema = type({
  'ResourceCollection?': ResourceCollectionSchema,
  'Id?': type(EventIdSchema).and(type('unknown').describe(' The ID of the event. ')),
  'Time?': type(TimestampSchema).and(
    type('unknown').describe(
      ' A <code>Timestamp</code> that specifies the time the event occurred. ',
    ),
  ),
  'EventSource?': type(EventSourceSchema).and(
    type('unknown').describe(' The Amazon Web Services source that emitted the event. '),
  ),
  'Name?': type(EventNameSchema).and(type('unknown').describe(' The name of the event. ')),
  'DataSource?': type(EventDataSourceSchema).and(
    type('unknown').describe(
      ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, where DevOps Guru analysis found the event. ',
    ),
  ),
  'EventClass?': type(EventClassSchema).and(
    type('unknown').describe(
      ' The class of the event. The class specifies what the event is related to, such as an infrastructure change, a deployment, or a schema change. ',
    ),
  ),
  'Resources?': type(EventResourcesSchema).and(
    type('unknown').describe(
      ' An <code>EventResource</code> object that contains information about the resource that emitted the event. ',
    ),
  ),
}).describe(
  ' An Amazon Web Services resource event. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
)

export type EventSchema = typeof EventSchema.infer

export const EventsSchema = type(EventSchema).array()

export type EventsSchema = typeof EventsSchema.infer

export const ListEventsResponseSchema = type({
  Events: type(EventsSchema).and(type('unknown').describe(' A list of the requested events. ')),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListEventsResponseSchema = typeof ListEventsResponseSchema.infer

export const EventTimeRangeSchema = type({
  FromTime: type(TimestampSchema).and(
    type('unknown').describe(' The time when the event started. '),
  ),
  ToTime: type(TimestampSchema).and(type('unknown').describe(' The time when the event ended. ')),
}).describe(
  ' The time range during which an Amazon Web Services event occurred. Amazon Web Services resource events and metrics are analyzed by DevOps Guru to find anomalous behavior and provide recommendations to improve your operational solutions. ',
)

export type EventTimeRangeSchema = typeof EventTimeRangeSchema.infer

export const ResourceArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceArnSchema = typeof ResourceArnSchema.infer

export const AssociatedResourceArnsSchema = type(ResourceArnSchema).array()

export type AssociatedResourceArnsSchema = typeof AssociatedResourceArnsSchema.infer

export const ProactiveInsightSummarySchema = type({
  'Id?': type(InsightIdSchema).and(type('unknown').describe('The ID of the proactive insight. ')),
  'Name?': type(InsightNameSchema).and(
    type('unknown').describe('The name of the proactive insight. '),
  ),
  'Severity?': type(InsightSeveritySchema).and(
    type('unknown').describe(
      'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
    ),
  ),
  'Status?': type(InsightStatusSchema).and(
    type('unknown').describe('The status of the proactive insight. '),
  ),
  'InsightTimeRange?': InsightTimeRangeSchema,
  'PredictionTimeRange?': PredictionTimeRangeSchema,
  'ResourceCollection?': ResourceCollectionSchema,
  'ServiceCollection?': type(ServiceCollectionSchema).and(
    type('unknown').describe('A collection of the names of Amazon Web Services services.'),
  ),
  'AssociatedResourceArns?': type(AssociatedResourceArnsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the Amazon Web Services resources that generated this insight.',
    ),
  ),
}).describe(
  'Details about a proactive insight. This object is returned by <code>DescribeInsight.</code> ',
)

export type ProactiveInsightSummarySchema = typeof ProactiveInsightSummarySchema.infer

export const ProactiveInsightsSchema = type(ProactiveInsightSummarySchema).array()

export type ProactiveInsightsSchema = typeof ProactiveInsightsSchema.infer

export const ReactiveInsightSummarySchema = type({
  'Id?': type(InsightIdSchema).and(type('unknown').describe(' The ID of a reactive summary. ')),
  'Name?': type(InsightNameSchema).and(
    type('unknown').describe(' The name of a reactive insight. '),
  ),
  'Severity?': type(InsightSeveritySchema).and(
    type('unknown').describe(
      'The severity of the insight. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
    ),
  ),
  'Status?': type(InsightStatusSchema).and(
    type('unknown').describe(' The status of a reactive insight. '),
  ),
  'InsightTimeRange?': InsightTimeRangeSchema,
  'ResourceCollection?': ResourceCollectionSchema,
  'ServiceCollection?': type(ServiceCollectionSchema).and(
    type('unknown').describe('A collection of the names of Amazon Web Services services.'),
  ),
  'AssociatedResourceArns?': type(AssociatedResourceArnsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the Amazon Web Services resources that generated this insight.',
    ),
  ),
}).describe(
  ' Information about a reactive insight. This object is returned by <code>DescribeInsight.</code> ',
)

export type ReactiveInsightSummarySchema = typeof ReactiveInsightSummarySchema.infer

export const ReactiveInsightsSchema = type(ReactiveInsightSummarySchema).array()

export type ReactiveInsightsSchema = typeof ReactiveInsightsSchema.infer

export const ListInsightsResponseSchema = type({
  'ProactiveInsights?': type(ProactiveInsightsSchema).and(
    type('unknown').describe(' The returned list of proactive insights. '),
  ),
  'ReactiveInsights?': type(ReactiveInsightsSchema).and(
    type('unknown').describe(' The returned list of reactive insights. '),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListInsightsResponseSchema = typeof ListInsightsResponseSchema.infer

export const InsightTypeSchema = type("'REACTIVE' | 'PROACTIVE'")

export type InsightTypeSchema = typeof InsightTypeSchema.infer

export const ListInsightsOngoingStatusFilterSchema = type({
  Type: type(InsightTypeSchema).and(
    type('unknown').describe(
      ' Use to filter for either <code>REACTIVE</code> or <code>PROACTIVE</code> insights. ',
    ),
  ),
}).describe(' Used to filter for insights that have the status <code>ONGOING</code>. ')

export type ListInsightsOngoingStatusFilterSchema =
  typeof ListInsightsOngoingStatusFilterSchema.infer

export const EndTimeRangeSchema = type({
  'FromTime?': type(TimestampSchema).and(
    type('unknown').describe(' The earliest end time in the time range. '),
  ),
  'ToTime?': type(TimestampSchema).and(
    type('unknown').describe(' The latest end time in the time range. '),
  ),
}).describe(
  ' A range of time that specifies when anomalous behavior in an anomaly or insight ended. ',
)

export type EndTimeRangeSchema = typeof EndTimeRangeSchema.infer

export const ListInsightsClosedStatusFilterSchema = type({
  Type: type(InsightTypeSchema).and(
    type('unknown').describe(
      ' Use to filter for either <code>REACTIVE</code> or <code>PROACTIVE</code> insights. ',
    ),
  ),
  EndTimeRange: type(EndTimeRangeSchema).and(
    type('unknown').describe(
      ' A time range used to specify when the behavior of the filtered insights ended. ',
    ),
  ),
}).describe(' Used to filter for insights that have the status <code>CLOSED</code>. ')

export type ListInsightsClosedStatusFilterSchema = typeof ListInsightsClosedStatusFilterSchema.infer

export const StartTimeRangeSchema = type({
  'FromTime?': type(TimestampSchema).and(
    type('unknown').describe(' The start time of the time range. '),
  ),
  'ToTime?': type(TimestampSchema).and(
    type('unknown').describe(' The end time of the time range. '),
  ),
}).describe(' A time range used to specify when the behavior of an insight or anomaly started. ')

export type StartTimeRangeSchema = typeof StartTimeRangeSchema.infer

export const ListInsightsAnyStatusFilterSchema = type({
  Type: type(InsightTypeSchema).and(
    type('unknown').describe(
      ' Use to filter for either <code>REACTIVE</code> or <code>PROACTIVE</code> insights. ',
    ),
  ),
  StartTimeRange: type(StartTimeRangeSchema).and(
    type('unknown').describe(
      ' A time range used to specify when the behavior of the filtered insights started. ',
    ),
  ),
}).describe(' Used to filter for insights that have any status. ')

export type ListInsightsAnyStatusFilterSchema = typeof ListInsightsAnyStatusFilterSchema.infer

export const MonitoredResourceNameSchema = type('string')
  .and(/[\.\-_\/#A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type MonitoredResourceNameSchema = typeof MonitoredResourceNameSchema.infer

export const ResourcePermissionSchema = type("'FULL_PERMISSION' | 'MISSING_PERMISSION'")

export type ResourcePermissionSchema = typeof ResourcePermissionSchema.infer

export const MonitoredResourceIdentifierSchema = type({
  'MonitoredResourceName?': type(MonitoredResourceNameSchema).and(
    type('unknown').describe(' The name of the resource being monitored. '),
  ),
  'Type?': type(ResourceTypeSchema).and(
    type('unknown').describe(' The type of resource being monitored. '),
  ),
  'ResourcePermission?': type(ResourcePermissionSchema).and(
    type('unknown').describe(' The permission status of a resource. '),
  ),
  'LastUpdated?': type(TimestampSchema).and(
    type('unknown').describe(' The time at which DevOps Guru last updated this resource. '),
  ),
  'ResourceCollection?': ResourceCollectionSchema,
}).describe(
  ' Information about the resource that is being monitored, including the name of the resource, the type of resource, and whether or not permission is given to DevOps Guru to access that resource. ',
)

export type MonitoredResourceIdentifierSchema = typeof MonitoredResourceIdentifierSchema.infer

export const MonitoredResourceIdentifiersSchema = type(MonitoredResourceIdentifierSchema).array()

export type MonitoredResourceIdentifiersSchema = typeof MonitoredResourceIdentifiersSchema.infer

export const ListMonitoredResourcesResponseSchema = type({
  MonitoredResourceIdentifiers: type(MonitoredResourceIdentifiersSchema).and(
    type('unknown').describe(
      ' Information about the resource that is being monitored, including the name of the resource, the type of resource, and whether or not permission is given to DevOps Guru to access that resource. ',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListMonitoredResourcesResponseSchema = typeof ListMonitoredResourcesResponseSchema.infer

export const ResourceTypeFilterSchema = type.enumerated(
  'LOG_GROUPS',
  'CLOUDFRONT_DISTRIBUTION',
  'DYNAMODB_TABLE',
  'EC2_NAT_GATEWAY',
  'ECS_CLUSTER',
  'ECS_SERVICE',
  'EKS_CLUSTER',
  'ELASTIC_BEANSTALK_ENVIRONMENT',
  'ELASTIC_LOAD_BALANCER_LOAD_BALANCER',
  'ELASTIC_LOAD_BALANCING_V2_LOAD_BALANCER',
  'ELASTIC_LOAD_BALANCING_V2_TARGET_GROUP',
  'ELASTICACHE_CACHE_CLUSTER',
  'ELASTICSEARCH_DOMAIN',
  'KINESIS_STREAM',
  'LAMBDA_FUNCTION',
  'OPEN_SEARCH_SERVICE_DOMAIN',
  'RDS_DB_INSTANCE',
  'RDS_DB_CLUSTER',
  'REDSHIFT_CLUSTER',
  'ROUTE53_HOSTED_ZONE',
  'ROUTE53_HEALTH_CHECK',
  'S3_BUCKET',
  'SAGEMAKER_ENDPOINT',
  'SNS_TOPIC',
  'SQS_QUEUE',
  'STEP_FUNCTIONS_ACTIVITY',
  'STEP_FUNCTIONS_STATE_MACHINE',
)

export type ResourceTypeFilterSchema = typeof ResourceTypeFilterSchema.infer

export const ResourceTypeFiltersSchema = type(ResourceTypeFilterSchema).array()

export type ResourceTypeFiltersSchema = typeof ResourceTypeFiltersSchema.infer

export const NotificationChannelConfigSchema = type({
  Sns: type(SnsChannelConfigSchema).and(
    type('unknown').describe(
      '<p> Information about a notification channel configured in DevOps Guru to send notifications when insights are created. </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
    ),
  ),
  'Filters?': type(NotificationFilterConfigSchema).and(
    type('unknown').describe(
      ' The filter configurations for the Amazon SNS notification topic you use with DevOps Guru. If you do not provide filter configurations, the default configurations are to receive notifications for all message types of <code>High</code> or <code>Medium</code> severity. ',
    ),
  ),
}).describe(
  ' Information about notification channels you have configured with DevOps Guru. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS).',
)

export type NotificationChannelConfigSchema = typeof NotificationChannelConfigSchema.infer

export const NotificationChannelSchema = type({
  'Id?': type(NotificationChannelIdSchema).and(
    type('unknown').describe(' The ID of a notification channel. '),
  ),
  'Config?': type(NotificationChannelConfigSchema).and(
    type('unknown').describe(
      ' A <code>NotificationChannelConfig</code> object that contains information about configured notification channels. ',
    ),
  ),
}).describe(
  '<p> Information about a notification channel. A notification channel is used to notify you when DevOps Guru creates an insight. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). </p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. DevOps Guru only supports standard SNS topics. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-required-permissions.html">Permissions for cross account Amazon SNS topics</a>.</p> <p>If you use an Amazon SNS topic in another account, you must attach a policy to it that grants DevOps Guru permission to it notifications. DevOps Guru adds the required policy on your behalf to send notifications using Amazon SNS in your account. For more information, see Permissions for cross account Amazon SNS topics.</p> <p>If you use an Amazon SNS topic that is encrypted by an Amazon Web Services Key Management Service customer-managed key (CMK), then you must add permissions to the CMK. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/sns-kms-permissions.html">Permissions for Amazon Web Services KMS–encrypted Amazon SNS topics</a>.</p>',
)

export type NotificationChannelSchema = typeof NotificationChannelSchema.infer

export const ChannelsSchema = type(NotificationChannelSchema).array()

export type ChannelsSchema = typeof ChannelsSchema.infer

export const ListNotificationChannelsResponseSchema = type({
  'Channels?': type(ChannelsSchema).and(
    type('unknown').describe(' An array that contains the requested notification channels. '),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListNotificationChannelsResponseSchema =
  typeof ListNotificationChannelsResponseSchema.infer

export const ProactiveOrganizationInsightSummarySchema = type({
  'Id?': type(InsightIdSchema).and(type('unknown').describe('The ID of the insight summary.')),
  'AccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account.'),
  ),
  'OrganizationalUnitId?': type(OrganizationalUnitIdSchema).and(
    type('unknown').describe('The ID of the organizational unit.'),
  ),
  'Name?': type(InsightNameSchema).and(
    type('unknown').describe('The name of the insight summary.'),
  ),
  'Severity?': type(InsightSeveritySchema).and(
    type('unknown').describe(
      ' An array of severity values used to search for insights. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
    ),
  ),
  'Status?': type(InsightStatusSchema).and(
    type('unknown').describe(' An array of status values used to search for insights. '),
  ),
  'InsightTimeRange?': InsightTimeRangeSchema,
  'PredictionTimeRange?': PredictionTimeRangeSchema,
  'ResourceCollection?': ResourceCollectionSchema,
  'ServiceCollection?': ServiceCollectionSchema,
}).describe(
  'Details about a proactive insight. This object is returned by <code>DescribeInsight</code>.',
)

export type ProactiveOrganizationInsightSummarySchema =
  typeof ProactiveOrganizationInsightSummarySchema.infer

export const ProactiveOrganizationInsightsSchema = type(
  ProactiveOrganizationInsightSummarySchema,
).array()

export type ProactiveOrganizationInsightsSchema = typeof ProactiveOrganizationInsightsSchema.infer

export const ReactiveOrganizationInsightSummarySchema = type({
  'Id?': type(InsightIdSchema).and(type('unknown').describe('The ID of the insight summary.')),
  'AccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account. '),
  ),
  'OrganizationalUnitId?': type(OrganizationalUnitIdSchema).and(
    type('unknown').describe('The ID of the organizational unit.'),
  ),
  'Name?': type(InsightNameSchema).and(
    type('unknown').describe('The name of the insight summary.'),
  ),
  'Severity?': type(InsightSeveritySchema).and(
    type('unknown').describe(
      ' An array of severity values used to search for insights. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/working-with-insights.html#understanding-insights-severities">Understanding insight severities</a> in the <i>Amazon DevOps Guru User Guide</i>.',
    ),
  ),
  'Status?': type(InsightStatusSchema).and(
    type('unknown').describe(' An array of status values used to search for insights. '),
  ),
  'InsightTimeRange?': InsightTimeRangeSchema,
  'ResourceCollection?': ResourceCollectionSchema,
  'ServiceCollection?': ServiceCollectionSchema,
}).describe(
  'Information about a reactive insight. This object is returned by <code>DescribeInsight</code>.',
)

export type ReactiveOrganizationInsightSummarySchema =
  typeof ReactiveOrganizationInsightSummarySchema.infer

export const ReactiveOrganizationInsightsSchema = type(
  ReactiveOrganizationInsightSummarySchema,
).array()

export type ReactiveOrganizationInsightsSchema = typeof ReactiveOrganizationInsightsSchema.infer

export const ListOrganizationInsightsResponseSchema = type({
  'ProactiveInsights?': type(ProactiveOrganizationInsightsSchema).and(
    type('unknown').describe(
      'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
    ),
  ),
  'ReactiveInsights?': type(ReactiveOrganizationInsightsSchema).and(
    type('unknown').describe(
      'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListOrganizationInsightsResponseSchema =
  typeof ListOrganizationInsightsResponseSchema.infer

export const RecommendationDescriptionSchema = type('string')

export type RecommendationDescriptionSchema = typeof RecommendationDescriptionSchema.infer

export const RecommendationLinkSchema = type('string')

export type RecommendationLinkSchema = typeof RecommendationLinkSchema.infer

export const RecommendationNameSchema = type('string')

export type RecommendationNameSchema = typeof RecommendationNameSchema.infer

export const RecommendationReasonSchema = type('string')

export type RecommendationReasonSchema = typeof RecommendationReasonSchema.infer

export const RecommendationRelatedEventNameSchema = type('string')

export type RecommendationRelatedEventNameSchema = typeof RecommendationRelatedEventNameSchema.infer

export const RecommendationRelatedEventResourceNameSchema = type('string')

export type RecommendationRelatedEventResourceNameSchema =
  typeof RecommendationRelatedEventResourceNameSchema.infer

export const RecommendationRelatedEventResourceTypeSchema = type('string')

export type RecommendationRelatedEventResourceTypeSchema =
  typeof RecommendationRelatedEventResourceTypeSchema.infer

export const RecommendationRelatedEventResourceSchema = type({
  'Name?': type(RecommendationRelatedEventResourceNameSchema).and(
    type('unknown').describe(
      ' The name of the resource that emitted the event. This corresponds to the <code>Name</code> field in an <code>EventResource</code> object. ',
    ),
  ),
  'Type?': type(RecommendationRelatedEventResourceTypeSchema).and(
    type('unknown').describe(
      ' The type of the resource that emitted the event. This corresponds to the <code>Type</code> field in an <code>EventResource</code> object. ',
    ),
  ),
}).describe(
  ' Information about an Amazon Web Services resource that emitted and event that is related to a recommendation in an insight. ',
)

export type RecommendationRelatedEventResourceSchema =
  typeof RecommendationRelatedEventResourceSchema.infer

export const RecommendationRelatedEventResourcesSchema = type(
  RecommendationRelatedEventResourceSchema,
).array()

export type RecommendationRelatedEventResourcesSchema =
  typeof RecommendationRelatedEventResourcesSchema.infer

export const RecommendationRelatedEventSchema = type({
  'Name?': type(RecommendationRelatedEventNameSchema).and(
    type('unknown').describe(
      ' The name of the event. This corresponds to the <code>Name</code> field in an <code>Event</code> object. ',
    ),
  ),
  'Resources?': type(RecommendationRelatedEventResourcesSchema).and(
    type('unknown').describe(
      ' A <code>ResourceCollection</code> object that contains arrays of the names of Amazon Web Services CloudFormation stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
    ),
  ),
}).describe(' Information about an event that is related to a recommendation. ')

export type RecommendationRelatedEventSchema = typeof RecommendationRelatedEventSchema.infer

export const RecommendationRelatedEventsSchema = type(RecommendationRelatedEventSchema).array()

export type RecommendationRelatedEventsSchema = typeof RecommendationRelatedEventsSchema.infer

export const RecommendationRelatedAnomalyResourceNameSchema = type('string')

export type RecommendationRelatedAnomalyResourceNameSchema =
  typeof RecommendationRelatedAnomalyResourceNameSchema.infer

export const RecommendationRelatedAnomalyResourceTypeSchema = type('string')

export type RecommendationRelatedAnomalyResourceTypeSchema =
  typeof RecommendationRelatedAnomalyResourceTypeSchema.infer

export const RecommendationRelatedAnomalyResourceSchema = type({
  'Name?': type(RecommendationRelatedAnomalyResourceNameSchema).and(
    type('unknown').describe(' The name of the resource. '),
  ),
  'Type?': type(RecommendationRelatedAnomalyResourceTypeSchema).and(
    type('unknown').describe(
      ' The type of the resource. Resource types take the same form that is used by Amazon Web Services CloudFormation resource type identifiers, <code>service-provider::service-name::data-type-name</code>. For example, <code>AWS::RDS::DBCluster</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-template-resource-type-ref.html">Amazon Web Services resource and property types reference</a> in the <i>Amazon Web Services CloudFormation User Guide</i>.',
    ),
  ),
}).describe(' Information about a resource in which DevOps Guru detected anomalous behavior. ')

export type RecommendationRelatedAnomalyResourceSchema =
  typeof RecommendationRelatedAnomalyResourceSchema.infer

export const RecommendationRelatedAnomalyResourcesSchema = type(
  RecommendationRelatedAnomalyResourceSchema,
).array()

export type RecommendationRelatedAnomalyResourcesSchema =
  typeof RecommendationRelatedAnomalyResourcesSchema.infer

export const RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema = type('string')

export type RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema =
  typeof RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema.infer

export const RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema = type('string')

export type RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema =
  typeof RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema.infer

export const RecommendationRelatedCloudWatchMetricsSourceDetailSchema = type({
  'MetricName?': type(RecommendationRelatedCloudWatchMetricsSourceMetricNameSchema).and(
    type('unknown').describe('The name of the CloudWatch metric.'),
  ),
  'Namespace?': type(RecommendationRelatedCloudWatchMetricsSourceNamespaceSchema).and(
    type('unknown').describe(
      'The namespace of the CloudWatch metric. A namespace is a container for CloudWatch metrics.',
    ),
  ),
}).describe(
  ' Information about an Amazon CloudWatch metric that is analyzed by DevOps Guru. It is one of many analyzed metrics that are used to generate insights. ',
)

export type RecommendationRelatedCloudWatchMetricsSourceDetailSchema =
  typeof RecommendationRelatedCloudWatchMetricsSourceDetailSchema.infer

export const RecommendationRelatedCloudWatchMetricsSourceDetailsSchema = type(
  RecommendationRelatedCloudWatchMetricsSourceDetailSchema,
).array()

export type RecommendationRelatedCloudWatchMetricsSourceDetailsSchema =
  typeof RecommendationRelatedCloudWatchMetricsSourceDetailsSchema.infer

export const RecommendationRelatedAnomalySourceDetailSchema = type({
  'CloudWatchMetrics?': type(RecommendationRelatedCloudWatchMetricsSourceDetailsSchema).and(
    type('unknown').describe(
      ' An array of <code>CloudWatchMetricsDetail</code> objects that contains information about the analyzed metrics that displayed anomalous behavior. ',
    ),
  ),
}).describe(
  ' Contains an array of <code>RecommendationRelatedCloudWatchMetricsSourceDetail</code> objects that contain the name and namespace of an Amazon CloudWatch metric. ',
)

export type RecommendationRelatedAnomalySourceDetailSchema =
  typeof RecommendationRelatedAnomalySourceDetailSchema.infer

export const RelatedAnomalySourceDetailsSchema = type(
  RecommendationRelatedAnomalySourceDetailSchema,
).array()

export type RelatedAnomalySourceDetailsSchema = typeof RelatedAnomalySourceDetailsSchema.infer

export const RecommendationRelatedAnomalySchema = type({
  'Resources?': type(RecommendationRelatedAnomalyResourcesSchema).and(
    type('unknown').describe(
      ' An array of objects that represent resources in which DevOps Guru detected anomalous behavior. Each object contains the name and type of the resource. ',
    ),
  ),
  'SourceDetails?': type(RelatedAnomalySourceDetailsSchema).and(
    type('unknown').describe(
      ' Information about where the anomalous behavior related the recommendation was found. For example, details in Amazon CloudWatch metrics. ',
    ),
  ),
  'AnomalyId?': type(AnomalyIdSchema).and(
    type('unknown').describe(
      'The ID of an anomaly that generated the insight with this recommendation.',
    ),
  ),
}).describe(' Information about an anomaly that is related to a recommendation. ')

export type RecommendationRelatedAnomalySchema = typeof RecommendationRelatedAnomalySchema.infer

export const RecommendationRelatedAnomaliesSchema = type(RecommendationRelatedAnomalySchema).array()

export type RecommendationRelatedAnomaliesSchema = typeof RecommendationRelatedAnomaliesSchema.infer

export const RecommendationCategorySchema = type('string')

export type RecommendationCategorySchema = typeof RecommendationCategorySchema.infer

export const RecommendationSchema = type({
  'Description?': type(RecommendationDescriptionSchema).and(
    type('unknown').describe(' A description of the problem. '),
  ),
  'Link?': type(RecommendationLinkSchema).and(
    type('unknown').describe(' A hyperlink to information to help you address the problem. '),
  ),
  'Name?': type(RecommendationNameSchema).and(
    type('unknown').describe(' The name of the recommendation. '),
  ),
  'Reason?': type(RecommendationReasonSchema).and(
    type('unknown').describe(
      ' The reason DevOps Guru flagged the anomalous behavior as a problem. ',
    ),
  ),
  'RelatedEvents?': type(RecommendationRelatedEventsSchema).and(
    type('unknown').describe(
      " Events that are related to the problem. Use these events to learn more about what's happening and to help address the issue. ",
    ),
  ),
  'RelatedAnomalies?': type(RecommendationRelatedAnomaliesSchema).and(
    type('unknown').describe(
      " Anomalies that are related to the problem. Use these Anomalies to learn more about what's happening and to help address the issue. ",
    ),
  ),
  'Category?': type(RecommendationCategorySchema).and(
    type('unknown').describe('The category type of the recommendation.'),
  ),
}).describe(
  ' Recommendation information to help you remediate detected anomalous behavior that generated an insight. ',
)

export type RecommendationSchema = typeof RecommendationSchema.infer

export const RecommendationsSchema = type(type(RecommendationSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type RecommendationsSchema = typeof RecommendationsSchema.infer

export const ListRecommendationsResponseSchema = type({
  'Recommendations?': type(RecommendationsSchema).and(
    type('unknown').describe(' An array of the requested recommendations. '),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListRecommendationsResponseSchema = typeof ListRecommendationsResponseSchema.infer

export const PutFeedbackResponseSchema = type({})

export type PutFeedbackResponseSchema = typeof PutFeedbackResponseSchema.infer

export const RemoveNotificationChannelResponseSchema = type({})

export type RemoveNotificationChannelResponseSchema =
  typeof RemoveNotificationChannelResponseSchema.infer

export const SearchInsightsResponseSchema = type({
  'ProactiveInsights?': type(ProactiveInsightsSchema).and(
    type('unknown').describe(' The returned proactive insights. '),
  ),
  'ReactiveInsights?': type(ReactiveInsightsSchema).and(
    type('unknown').describe(' The returned reactive insights. '),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type SearchInsightsResponseSchema = typeof SearchInsightsResponseSchema.infer

export const InsightStatusesSchema = type(type(InsightStatusSchema).array()).and(
  type('0 <= unknown[] <= 2'),
)

export type InsightStatusesSchema = typeof InsightStatusesSchema.infer

export const SearchOrganizationInsightsResponseSchema = type({
  'ProactiveInsights?': type(ProactiveInsightsSchema).and(
    type('unknown').describe(
      'An integer that specifies the number of open proactive insights in your Amazon Web Services account.',
    ),
  ),
  'ReactiveInsights?': type(ReactiveInsightsSchema).and(
    type('unknown').describe(
      'An integer that specifies the number of open reactive insights in your Amazon Web Services account.',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type SearchOrganizationInsightsResponseSchema =
  typeof SearchOrganizationInsightsResponseSchema.infer

export const StartCostEstimationResponseSchema = type({})

export type StartCostEstimationResponseSchema = typeof StartCostEstimationResponseSchema.infer

export const UpdateEventSourcesConfigResponseSchema = type({})

export type UpdateEventSourcesConfigResponseSchema =
  typeof UpdateEventSourcesConfigResponseSchema.infer

export const UpdateResourceCollectionResponseSchema = type({})

export type UpdateResourceCollectionResponseSchema =
  typeof UpdateResourceCollectionResponseSchema.infer

export const UpdateStackNamesSchema = type(type(StackNameSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type UpdateStackNamesSchema = typeof UpdateStackNamesSchema.infer

export const UpdateCloudFormationCollectionFilterSchema = type({
  'StackNames?': type(UpdateStackNamesSchema).and(
    type('unknown').describe(
      ' An array of the names of the Amazon Web Services CloudFormation stacks to update. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
    ),
  ),
}).describe(
  ' Contains the names of Amazon Web Services CloudFormation stacks used to update a collection of stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks.',
)

export type UpdateCloudFormationCollectionFilterSchema =
  typeof UpdateCloudFormationCollectionFilterSchema.infer

export const UpdateTagValuesSchema = type(type(TagValueSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type UpdateTagValuesSchema = typeof UpdateTagValuesSchema.infer

export const UpdateTagCollectionFilterSchema = type({
  AppBoundaryKey: type(AppBoundaryKeySchema).and(
    type('unknown').describe(
      '<p>An Amazon Web Services tag <i>key</i> that is used to identify the Amazon Web Services resources that DevOps Guru analyzes. All Amazon Web Services resources in your account and Region tagged with this <i>key</i> make up your DevOps Guru application and analysis boundary.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
    ),
  ),
  TagValues: type(UpdateTagValuesSchema).and(
    type('unknown').describe(
      "<p>The values in an Amazon Web Services tag collection.</p> <p>The tag's <i>value</i> is an optional field used to associate a string with the tag <i>key</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). The <i>key</i> and <i>value</i> are the tag's <i>key</i> pair. Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive. You can specify a maximum of 256 characters for a tag value.</p>",
    ),
  ),
}).describe(
  'A new collection of Amazon Web Services resources that are defined by an Amazon Web Services tag or tag <i>key</i>/<i>value</i> pair.',
)

export type UpdateTagCollectionFilterSchema = typeof UpdateTagCollectionFilterSchema.infer

export const UpdateTagCollectionFiltersSchema = type(UpdateTagCollectionFilterSchema).array()

export type UpdateTagCollectionFiltersSchema = typeof UpdateTagCollectionFiltersSchema.infer

export const UpdateServiceIntegrationResponseSchema = type({})

export type UpdateServiceIntegrationResponseSchema =
  typeof UpdateServiceIntegrationResponseSchema.infer

export const OpsCenterIntegrationConfigSchema = type({
  'OptInStatus?': type(OptInStatusSchema).and(
    type('unknown').describe(
      ' Specifies if DevOps Guru is enabled to create an Amazon Web Services Systems Manager OpsItem for each created insight. ',
    ),
  ),
}).describe(
  ' Information about whether DevOps Guru is configured to create an OpsItem in Amazon Web Services Systems Manager OpsCenter for each created insight. You can use this to update the configuration.',
)

export type OpsCenterIntegrationConfigSchema = typeof OpsCenterIntegrationConfigSchema.infer

export const LogsAnomalyDetectionIntegrationConfigSchema = type({
  'OptInStatus?': type(OptInStatusSchema).and(
    type('unknown').describe(
      'Specifies if DevOps Guru is configured to perform log anomaly detection on CloudWatch log groups.',
    ),
  ),
}).describe(
  ' Information about the integration of DevOps Guru with CloudWatch log groups for log anomaly detection. You can use this to update the configuration. ',
)

export type LogsAnomalyDetectionIntegrationConfigSchema =
  typeof LogsAnomalyDetectionIntegrationConfigSchema.infer

export const AccountIdListSchema = type(type(AwsAccountIdSchema).array()).and(
  type('0 <= unknown[] <= 5'),
)

export type AccountIdListSchema = typeof AccountIdListSchema.infer

export const AddNotificationChannelRequestSchema = type({
  Config: type(NotificationChannelConfigSchema).and(
    type('unknown').describe(
      ' A <code>NotificationChannelConfig</code> object that specifies what type of notification channel to add. The one supported notification channel is Amazon Simple Notification Service (Amazon SNS). ',
    ),
  ),
})

export type AddNotificationChannelRequestSchema = typeof AddNotificationChannelRequestSchema.infer

export const ClientTokenSchema = type('string')
  .and(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ClientTokenSchema = typeof ClientTokenSchema.infer

export const DeleteInsightRequestSchema = type({})

export type DeleteInsightRequestSchema = typeof DeleteInsightRequestSchema.infer

export const DescribeAccountHealthRequestSchema = type({})

export type DescribeAccountHealthRequestSchema = typeof DescribeAccountHealthRequestSchema.infer

export const DescribeAccountOverviewRequestSchema = type({
  FromTime: type(TimestampSchema).and(
    type('unknown').describe(
      ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
    ),
  ),
  'ToTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
    ),
  ),
})

export type DescribeAccountOverviewRequestSchema = typeof DescribeAccountOverviewRequestSchema.infer

export const DescribeAnomalyRequestSchema = type({})

export type DescribeAnomalyRequestSchema = typeof DescribeAnomalyRequestSchema.infer

export const DescribeEventSourcesConfigRequestSchema = type({})

export type DescribeEventSourcesConfigRequestSchema =
  typeof DescribeEventSourcesConfigRequestSchema.infer

export const DescribeFeedbackRequestSchema = type({
  'InsightId?': type(InsightIdSchema).and(
    type('unknown').describe(' The ID of the insight for which the feedback was provided. '),
  ),
})

export type DescribeFeedbackRequestSchema = typeof DescribeFeedbackRequestSchema.infer

export const DescribeInsightRequestSchema = type({})

export type DescribeInsightRequestSchema = typeof DescribeInsightRequestSchema.infer

export const OrganizationalUnitIdListSchema = type(type(OrganizationalUnitIdSchema).array()).and(
  type('0 <= unknown[] <= 5'),
)

export type OrganizationalUnitIdListSchema = typeof OrganizationalUnitIdListSchema.infer

export const DescribeOrganizationHealthRequestSchema = type({
  'AccountIds?': type(AccountIdListSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account.'),
  ),
  'OrganizationalUnitIds?': type(OrganizationalUnitIdListSchema).and(
    type('unknown').describe('The ID of the organizational unit.'),
  ),
})

export type DescribeOrganizationHealthRequestSchema =
  typeof DescribeOrganizationHealthRequestSchema.infer

export const DescribeOrganizationOverviewRequestSchema = type({
  FromTime: type(TimestampSchema).and(
    type('unknown').describe(
      ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
    ),
  ),
  'ToTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
    ),
  ),
  'AccountIds?': type(AccountIdListSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account.'),
  ),
  'OrganizationalUnitIds?': type(OrganizationalUnitIdListSchema).and(
    type('unknown').describe('The ID of the organizational unit.'),
  ),
})

export type DescribeOrganizationOverviewRequestSchema =
  typeof DescribeOrganizationOverviewRequestSchema.infer

export const OrganizationResourceCollectionTypeSchema = type(
  "'AWS_CLOUD_FORMATION' | 'AWS_SERVICE' | 'AWS_ACCOUNT' | 'AWS_TAGS'",
)

export type OrganizationResourceCollectionTypeSchema =
  typeof OrganizationResourceCollectionTypeSchema.infer

export const OrganizationResourceCollectionMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 500',
)

export type OrganizationResourceCollectionMaxResultsSchema =
  typeof OrganizationResourceCollectionMaxResultsSchema.infer

export const DescribeOrganizationResourceCollectionHealthRequestSchema = type({
  OrganizationResourceCollectionType: type(OrganizationResourceCollectionTypeSchema).and(
    type('unknown').describe(
      ' An Amazon Web Services resource collection type. This type specifies how analyzed Amazon Web Services resources are defined. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
    ),
  ),
  'AccountIds?': type(AccountIdListSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account.'),
  ),
  'OrganizationalUnitIds?': type(OrganizationalUnitIdListSchema).and(
    type('unknown').describe('The ID of the organizational unit.'),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
  'MaxResults?': type(OrganizationResourceCollectionMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
    ),
  ),
})

export type DescribeOrganizationResourceCollectionHealthRequestSchema =
  typeof DescribeOrganizationResourceCollectionHealthRequestSchema.infer

export const ResourceCollectionTypeSchema = type(
  "'AWS_CLOUD_FORMATION' | 'AWS_SERVICE' | 'AWS_TAGS'",
)

export type ResourceCollectionTypeSchema = typeof ResourceCollectionTypeSchema.infer

export const DescribeResourceCollectionHealthRequestSchema = type({})

export type DescribeResourceCollectionHealthRequestSchema =
  typeof DescribeResourceCollectionHealthRequestSchema.infer

export const DescribeServiceIntegrationRequestSchema = type({})

export type DescribeServiceIntegrationRequestSchema =
  typeof DescribeServiceIntegrationRequestSchema.infer

export const GetCostEstimationRequestSchema = type({})

export type GetCostEstimationRequestSchema = typeof GetCostEstimationRequestSchema.infer

export const GetResourceCollectionRequestSchema = type({})

export type GetResourceCollectionRequestSchema = typeof GetResourceCollectionRequestSchema.infer

export const ListAnomaliesForInsightFiltersSchema = type({
  'ServiceCollection?': ServiceCollectionSchema,
}).describe(' Specifies one or more service names that are used to list anomalies. ')

export type ListAnomaliesForInsightFiltersSchema = typeof ListAnomaliesForInsightFiltersSchema.infer

export const ListAnomaliesForInsightMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 500',
)

export type ListAnomaliesForInsightMaxResultsSchema =
  typeof ListAnomaliesForInsightMaxResultsSchema.infer

export const ListAnomaliesForInsightRequestSchema = type({
  'StartTimeRange?': type(StartTimeRangeSchema).and(
    type('unknown').describe(
      ' A time range used to specify when the requested anomalies started. All returned anomalies started during this time range. ',
    ),
  ),
  'MaxResults?': type(ListAnomaliesForInsightMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
  'AccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account. '),
  ),
  'Filters?': type(ListAnomaliesForInsightFiltersSchema).and(
    type('unknown').describe(
      ' Specifies one or more service names that are used to list anomalies. ',
    ),
  ),
})

export type ListAnomaliesForInsightRequestSchema = typeof ListAnomaliesForInsightRequestSchema.infer

export const ListAnomalousLogGroupsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 200',
)

export type ListAnomalousLogGroupsMaxResultsSchema =
  typeof ListAnomalousLogGroupsMaxResultsSchema.infer

export const ListAnomalousLogGroupsRequestSchema = type({
  InsightId: type(InsightIdSchema).and(
    type('unknown').describe(' The ID of the insight containing the log groups. '),
  ),
  'MaxResults?': type(ListAnomalousLogGroupsMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type ListAnomalousLogGroupsRequestSchema = typeof ListAnomalousLogGroupsRequestSchema.infer

export const ListEventsFiltersSchema = type({
  'InsightId?': type(InsightIdSchema).and(
    type('unknown').describe(
      ' An ID of an insight that is related to the events you want to filter for. ',
    ),
  ),
  'EventTimeRange?': type(EventTimeRangeSchema).and(
    type('unknown').describe(
      ' A time range during which you want the filtered events to have occurred. ',
    ),
  ),
  'EventClass?': type(EventClassSchema).and(
    type('unknown').describe(
      ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
    ),
  ),
  'EventSource?': type(EventSourceSchema).and(
    type('unknown').describe(
      ' The Amazon Web Services source that emitted the events you want to filter for. ',
    ),
  ),
  'DataSource?': type(EventDataSourceSchema).and(
    type('unknown').describe(
      ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
    ),
  ),
  'ResourceCollection?': ResourceCollectionSchema,
}).describe(
  ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
)

export type ListEventsFiltersSchema = typeof ListEventsFiltersSchema.infer

export const ListEventsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 200')

export type ListEventsMaxResultsSchema = typeof ListEventsMaxResultsSchema.infer

export const ListEventsRequestSchema = type({
  Filters: type(ListEventsFiltersSchema).and(
    type('unknown').describe(
      ' A <code>ListEventsFilters</code> object used to specify which events to return. ',
    ),
  ),
  'MaxResults?': type(ListEventsMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
  'AccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account. '),
  ),
})

export type ListEventsRequestSchema = typeof ListEventsRequestSchema.infer

export const ListInsightsAccountIdListSchema = type(type(AwsAccountIdSchema).array()).and(
  type('0 <= unknown[] <= 1'),
)

export type ListInsightsAccountIdListSchema = typeof ListInsightsAccountIdListSchema.infer

export const ListInsightsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListInsightsMaxResultsSchema = typeof ListInsightsMaxResultsSchema.infer

export const ListInsightsOrganizationalUnitIdListSchema = type(
  type(OrganizationalUnitIdSchema).array(),
).and(type('0 <= unknown[] <= 1'))

export type ListInsightsOrganizationalUnitIdListSchema =
  typeof ListInsightsOrganizationalUnitIdListSchema.infer

export const ListInsightsStatusFilterSchema = type({
  'Ongoing?': type(ListInsightsOngoingStatusFilterSchema).and(
    type('unknown').describe(
      ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
    ),
  ),
  'Closed?': type(ListInsightsClosedStatusFilterSchema).and(
    type('unknown').describe(
      ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
    ),
  ),
  'Any?': type(ListInsightsAnyStatusFilterSchema).and(
    type('unknown').describe(
      ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
    ),
  ),
}).describe(' A filter used by <code>ListInsights</code> to specify which insights to return. ')

export type ListInsightsStatusFilterSchema = typeof ListInsightsStatusFilterSchema.infer

export const ListInsightsRequestSchema = type({
  StatusFilter: type(ListInsightsStatusFilterSchema).and(
    type('unknown').describe(
      ' A filter used to filter the returned insights by their status. You can specify one status filter. ',
    ),
  ),
  'MaxResults?': type(ListInsightsMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type ListInsightsRequestSchema = typeof ListInsightsRequestSchema.infer

export const ListMonitoredResourcesFiltersSchema = type({
  ResourcePermission: type(ResourcePermissionSchema).and(
    type('unknown').describe(' The permission status of a resource. '),
  ),
  ResourceTypeFilters: type(ResourceTypeFiltersSchema).and(
    type('unknown').describe(
      ' The type of resource that you wish to retrieve, such as log groups. ',
    ),
  ),
}).describe(
  ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
)

export type ListMonitoredResourcesFiltersSchema = typeof ListMonitoredResourcesFiltersSchema.infer

export const ListMonitoredResourcesMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
)

export type ListMonitoredResourcesMaxResultsSchema =
  typeof ListMonitoredResourcesMaxResultsSchema.infer

export const ListMonitoredResourcesRequestSchema = type({
  'Filters?': type(ListMonitoredResourcesFiltersSchema).and(
    type('unknown').describe(
      ' Filters to determine which monitored resources you want to retrieve. You can filter by resource type or resource permission status. ',
    ),
  ),
  'MaxResults?': type(ListMonitoredResourcesMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type ListMonitoredResourcesRequestSchema = typeof ListMonitoredResourcesRequestSchema.infer

export const ListNotificationChannelsRequestSchema = type({
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type ListNotificationChannelsRequestSchema =
  typeof ListNotificationChannelsRequestSchema.infer

export const ListOrganizationInsightsRequestSchema = type({
  StatusFilter: ListInsightsStatusFilterSchema,
  'MaxResults?': type(ListInsightsMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
    ),
  ),
  'AccountIds?': type(ListInsightsAccountIdListSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account. '),
  ),
  'OrganizationalUnitIds?': type(ListInsightsOrganizationalUnitIdListSchema).and(
    type('unknown').describe('The ID of the organizational unit.'),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type ListOrganizationInsightsRequestSchema =
  typeof ListOrganizationInsightsRequestSchema.infer

export const LocaleSchema = type(
  "'DE_DE' | 'EN_US' | 'EN_GB' | 'ES_ES' | 'FR_FR' | 'IT_IT' | 'JA_JP' | 'KO_KR' | 'PT_BR' | 'ZH_CN' | 'ZH_TW'",
)

export type LocaleSchema = typeof LocaleSchema.infer

export const ListRecommendationsRequestSchema = type({
  InsightId: type(InsightIdSchema).and(
    type('unknown').describe(' The ID of the requested insight. '),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
  'Locale?': type(LocaleSchema).and(
    type('unknown').describe('A locale that specifies the language to use for recommendations.'),
  ),
  'AccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account. '),
  ),
})

export type ListRecommendationsRequestSchema = typeof ListRecommendationsRequestSchema.infer

export const PerformanceInsightsMetricFilterKeySchema = type('string')

export type PerformanceInsightsMetricFilterKeySchema =
  typeof PerformanceInsightsMetricFilterKeySchema.infer

export const PutFeedbackRequestSchema = type({
  'InsightFeedback?': type(InsightFeedbackSchema).and(
    type('unknown').describe(
      ' The feedback from customers is about the recommendations in this insight. ',
    ),
  ),
})

export type PutFeedbackRequestSchema = typeof PutFeedbackRequestSchema.infer

export const RemoveNotificationChannelRequestSchema = type({})

export type RemoveNotificationChannelRequestSchema =
  typeof RemoveNotificationChannelRequestSchema.infer

export const SearchInsightsAccountIdListSchema = type(type(AwsAccountIdSchema).array()).and(
  type('unknown[] == 1'),
)

export type SearchInsightsAccountIdListSchema = typeof SearchInsightsAccountIdListSchema.infer

export const SearchInsightsFiltersSchema = type({
  'Severities?': type(InsightSeveritiesSchema).and(
    type('unknown').describe(' An array of severity values used to search for insights. '),
  ),
  'Statuses?': type(InsightStatusesSchema).and(
    type('unknown').describe(' An array of status values used to search for insights. '),
  ),
  'ResourceCollection?': ResourceCollectionSchema,
  'ServiceCollection?': type(ServiceCollectionSchema).and(
    type('unknown').describe('A collection of the names of Amazon Web Services services.'),
  ),
}).describe(
  'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
)

export type SearchInsightsFiltersSchema = typeof SearchInsightsFiltersSchema.infer

export const SearchInsightsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type SearchInsightsMaxResultsSchema = typeof SearchInsightsMaxResultsSchema.infer

export const SearchInsightsRequestSchema = type({
  StartTimeRange: type(StartTimeRangeSchema).and(
    type('unknown').describe(
      ' The start of the time range passed in. Returned insights occurred after this time. ',
    ),
  ),
  'Filters?': type(SearchInsightsFiltersSchema).and(
    type('unknown').describe(
      ' A <code>SearchInsightsFilters</code> object that is used to set the severity and status filters on your insight search. ',
    ),
  ),
  'MaxResults?': type(SearchInsightsMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
  Type: type(InsightTypeSchema).and(
    type('unknown').describe(
      ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
    ),
  ),
})

export type SearchInsightsRequestSchema = typeof SearchInsightsRequestSchema.infer

export const SearchOrganizationInsightsFiltersSchema = type({
  'Severities?': type(InsightSeveritiesSchema).and(
    type('unknown').describe(' An array of severity values used to search for insights. '),
  ),
  'Statuses?': type(InsightStatusesSchema).and(
    type('unknown').describe(' An array of status values used to search for insights. '),
  ),
  'ResourceCollection?': ResourceCollectionSchema,
  'ServiceCollection?': ServiceCollectionSchema,
}).describe(
  ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
)

export type SearchOrganizationInsightsFiltersSchema =
  typeof SearchOrganizationInsightsFiltersSchema.infer

export const SearchOrganizationInsightsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type SearchOrganizationInsightsMaxResultsSchema =
  typeof SearchOrganizationInsightsMaxResultsSchema.infer

export const SearchOrganizationInsightsRequestSchema = type({
  AccountIds: type(SearchInsightsAccountIdListSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account. '),
  ),
  StartTimeRange: StartTimeRangeSchema,
  'Filters?': type(SearchOrganizationInsightsFiltersSchema).and(
    type('unknown').describe(
      ' A <code>SearchOrganizationInsightsFilters</code> object that is used to set the severity and status filters on your insight search. ',
    ),
  ),
  'MaxResults?': type(SearchOrganizationInsightsMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
    ),
  ),
  'NextToken?': type(UuidNextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
  Type: type(InsightTypeSchema).and(
    type('unknown').describe(
      ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
    ),
  ),
})

export type SearchOrganizationInsightsRequestSchema =
  typeof SearchOrganizationInsightsRequestSchema.infer

export const StartCostEstimationRequestSchema = type({
  ResourceCollection: type(CostEstimationResourceCollectionFilterSchema).and(
    type('unknown').describe(
      'The collection of Amazon Web Services resources used to create a monthly DevOps Guru cost estimate.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The idempotency token used to identify each cost estimate request.'),
  ),
})

export type StartCostEstimationRequestSchema = typeof StartCostEstimationRequestSchema.infer

export const UpdateEventSourcesConfigRequestSchema = type({
  'EventSources?': type(EventSourcesConfigSchema).and(
    type('unknown').describe(
      'Configuration information about the integration of DevOps Guru as the Consumer via EventBridge with another AWS Service.',
    ),
  ),
})

export type UpdateEventSourcesConfigRequestSchema =
  typeof UpdateEventSourcesConfigRequestSchema.infer

export const UpdateResourceCollectionActionSchema = type("'ADD' | 'REMOVE'")

export type UpdateResourceCollectionActionSchema = typeof UpdateResourceCollectionActionSchema.infer

export const UpdateResourceCollectionFilterSchema = type({
  'CloudFormation?': type(UpdateCloudFormationCollectionFilterSchema).and(
    type('unknown').describe(
      ' A collection of Amazon Web Services CloudFormation stacks. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
    ),
  ),
  'Tags?': type(UpdateTagCollectionFiltersSchema).and(
    type('unknown').describe(
      '<p>The updated Amazon Web Services tags used to filter the resources in the resource collection.</p> <p>Tags help you identify and organize your Amazon Web Services resources. Many Amazon Web Services services support tagging, so you can assign the same tag to resources from different services to indicate that the resources are related. For example, you can assign the same tag to an Amazon DynamoDB table resource that you assign to an Lambda function. For more information about using tags, see the <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging best practices</a> whitepaper. </p> <p>Each Amazon Web Services tag has two parts. </p> <ul> <li> <p>A tag <i>key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag <i>keys</i> are case-sensitive.</p> </li> <li> <p>An optional field known as a tag <i>value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag <i>value</i> is the same as using an empty string. Like tag <i>keys</i>, tag <i>values</i> are case-sensitive.</p> </li> </ul> <p>Together these are known as <i>key</i>-<i>value</i> pairs.</p> <important> <p>The string used for a <i>key</i> in a tag that you use to define your resource coverage must begin with the prefix <code>Devops-guru-</code>. The tag <i>key</i> might be <code>DevOps-Guru-deployment-application</code> or <code>devops-guru-rds-application</code>. When you create a <i>key</i>, the case of characters in the <i>key</i> can be whatever you choose. After you create a <i>key</i>, it is case-sensitive. For example, DevOps Guru works with a <i>key</i> named <code>devops-guru-rds</code> and a <i>key</i> named <code>DevOps-Guru-RDS</code>, and these act as two different <i>keys</i>. Possible <i>key</i>/<i>value</i> pairs in your application might be <code>Devops-Guru-production-application/RDS</code> or <code>Devops-Guru-production-application/containers</code>.</p> </important>',
    ),
  ),
}).describe(' Contains information used to update a collection of Amazon Web Services resources. ')

export type UpdateResourceCollectionFilterSchema = typeof UpdateResourceCollectionFilterSchema.infer

export const UpdateResourceCollectionRequestSchema = type({
  Action: type(UpdateResourceCollectionActionSchema).and(
    type('unknown').describe(
      ' Specifies if the resource collection in the request is added or deleted to the resource collection. ',
    ),
  ),
  ResourceCollection: UpdateResourceCollectionFilterSchema,
})

export type UpdateResourceCollectionRequestSchema =
  typeof UpdateResourceCollectionRequestSchema.infer

export const UpdateServiceIntegrationConfigSchema = type({
  'OpsCenter?': OpsCenterIntegrationConfigSchema,
  'LogsAnomalyDetection?': type(LogsAnomalyDetectionIntegrationConfigSchema).and(
    type('unknown').describe(
      ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
    ),
  ),
}).describe(
  ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
)

export type UpdateServiceIntegrationConfigSchema = typeof UpdateServiceIntegrationConfigSchema.infer

export const UpdateServiceIntegrationRequestSchema = type({
  ServiceIntegration: type(UpdateServiceIntegrationConfigSchema).and(
    type('unknown').describe(
      ' An <code>IntegratedServiceConfig</code> object used to specify the integrated service you want to update, and whether you want to update it to enabled or disabled. ',
    ),
  ),
})

export type UpdateServiceIntegrationRequestSchema =
  typeof UpdateServiceIntegrationRequestSchema.infer
