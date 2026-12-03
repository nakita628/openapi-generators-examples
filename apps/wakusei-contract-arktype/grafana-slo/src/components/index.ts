import { type } from 'arktype'

export const ApiErrorResponseSchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  error: 'string',
  '+': 'reject',
})

export type ApiErrorResponseSchema = typeof ApiErrorResponseSchema.infer

export const ApiReportCreateResponseSchema = type({
  message: 'string',
  uuid: 'string',
  '+': 'reject',
})

export type ApiReportCreateResponseSchema = typeof ApiReportCreateResponseSchema.infer

export const ReportV1LabelSchema = type({ key: 'string', value: 'string', '+': 'reject' })

export type ReportV1LabelSchema = typeof ReportV1LabelSchema.infer

export const ReportV1ReportSloSchema = type({ sloUuid: 'string', '+': 'reject' })

export type ReportV1ReportSloSchema = typeof ReportV1ReportSloSchema.infer

export const ReportV1ReportDefinitionSloListSchema = type({
  slos: type(ReportV1ReportSloSchema).array(),
  '+': 'reject',
})

export type ReportV1ReportDefinitionSloListSchema =
  typeof ReportV1ReportDefinitionSloListSchema.infer

export const ReportV1ReportSchema = type({
  description: 'string',
  'labels?': type(ReportV1LabelSchema).array(),
  name: 'string',
  reportDefinition: ReportV1ReportDefinitionSloListSchema,
  timeSpan: 'string',
  uuid: 'string',
  '+': 'reject',
})

export type ReportV1ReportSchema = typeof ReportV1ReportSchema.infer

export const ApiReportListResponseSchema = type({
  reports: type(ReportV1ReportSchema).array(),
  '+': 'reject',
})

export type ApiReportListResponseSchema = typeof ApiReportListResponseSchema.infer

export const ApiSLOCreateResponseSchema = type({ message: 'string', uuid: 'string', '+': 'reject' })

export type ApiSLOCreateResponseSchema = typeof ApiSLOCreateResponseSchema.infer

export const SloV00AdvancedOptionsSchema = type({
  'minFailures?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type SloV00AdvancedOptionsSchema = typeof SloV00AdvancedOptionsSchema.infer

export const SloV00LabelSchema = type({ key: 'string', value: 'string', '+': 'reject' })

export type SloV00LabelSchema = typeof SloV00LabelSchema.infer

export const SloV00AlertEnrichmentSchema = type({ type: 'string', '+': 'reject' })

export type SloV00AlertEnrichmentSchema = typeof SloV00AlertEnrichmentSchema.infer

export const SloV00AlertingMetadataSchema = type({
  'annotations?': type(SloV00LabelSchema).array(),
  'enrichments?': type(SloV00AlertEnrichmentSchema).array(),
  'labels?': type(SloV00LabelSchema).array(),
  '+': 'reject',
})

export type SloV00AlertingMetadataSchema = typeof SloV00AlertingMetadataSchema.infer

export const SloV00AlertingSchema = type({
  'advancedOptions?': SloV00AdvancedOptionsSchema,
  'annotations?': type(SloV00LabelSchema).array(),
  'fastBurn?': SloV00AlertingMetadataSchema,
  'labels?': type(SloV00LabelSchema).array(),
  'slowBurn?': SloV00AlertingMetadataSchema,
  '+': 'reject',
})

export type SloV00AlertingSchema = typeof SloV00AlertingSchema.infer

export const SloV00DestinationDatasourceSchema = type({
  'type?': 'string',
  'uid?': 'string',
  '+': 'reject',
})

export type SloV00DestinationDatasourceSchema = typeof SloV00DestinationDatasourceSchema.infer

export const SloV00FolderSchema = type({ 'uid?': 'string', '+': 'reject' })

export type SloV00FolderSchema = typeof SloV00FolderSchema.infer

export const SloV00ObjectiveSchema = type({ value: 'number', window: 'string', '+': 'reject' })

export type SloV00ObjectiveSchema = typeof SloV00ObjectiveSchema.infer

export const SloV00MetricDefSchema = type({
  prometheusMetric: 'string',
  'type?': 'string',
  '+': 'reject',
})

export type SloV00MetricDefSchema = typeof SloV00MetricDefSchema.infer

export const SloV00FailureRatioQuerySchema = type({
  failureMetric: SloV00MetricDefSchema,
  'groupByLabels?': 'string[]',
  'sourceDatasourceUid?': 'string',
  totalMetric: SloV00MetricDefSchema,
  '+': 'reject',
})

export type SloV00FailureRatioQuerySchema = typeof SloV00FailureRatioQuerySchema.infer

export const SloV00ThresholdSchema = type({
  operator: "'<' | '<=' | '==' | '!=' | '>=' | '>'",
  value: 'number',
  '+': 'reject',
})

export type SloV00ThresholdSchema = typeof SloV00ThresholdSchema.infer

export const SloV00FailureThresholdQuerySchema = type({
  failureThresholdExpression: 'string',
  'groupByLabels?': 'string[]',
  'sourceDatasourceUid?': 'string',
  threshold: SloV00ThresholdSchema,
  '+': 'reject',
})

export type SloV00FailureThresholdQuerySchema = typeof SloV00FailureThresholdQuerySchema.infer

export const SloV00FreeformQuerySchema = type({
  query: 'string',
  'sourceDatasourceUid?': 'string',
  '+': 'reject',
})

export type SloV00FreeformQuerySchema = typeof SloV00FreeformQuerySchema.infer

export const SloV00GrafanaQueriesSchema = type({
  grafanaQueries: type(type({ '[string]': 'unknown' })).array(),
  '+': 'reject',
})

export type SloV00GrafanaQueriesSchema = typeof SloV00GrafanaQueriesSchema.infer

export const SloV00RatioQuerySchema = type({
  'groupByLabels?': 'string[]',
  'sourceDatasourceUid?': 'string',
  successMetric: SloV00MetricDefSchema,
  totalMetric: SloV00MetricDefSchema,
  '+': 'reject',
})

export type SloV00RatioQuerySchema = typeof SloV00RatioQuerySchema.infer

export const SloV00ThresholdQuerySchema = type({
  'groupByLabels?': 'string[]',
  'sourceDatasourceUid?': 'string',
  threshold: SloV00ThresholdSchema,
  thresholdExpression: 'string',
  '+': 'reject',
})

export type SloV00ThresholdQuerySchema = typeof SloV00ThresholdQuerySchema.infer

export const SloV00QuerySchema = type({
  'failureRatio?': SloV00FailureRatioQuerySchema,
  'failureThreshold?': SloV00FailureThresholdQuerySchema,
  'freeform?': SloV00FreeformQuerySchema,
  'grafanaQueries?': SloV00GrafanaQueriesSchema,
  'ratio?': SloV00RatioQuerySchema,
  'threshold?': SloV00ThresholdQuerySchema,
  type: "'freeform' | 'ratio' | 'threshold' | 'failureThreshold'",
  '+': 'reject',
})

export type SloV00QuerySchema = typeof SloV00QuerySchema.infer

export const SloV00DashboardRefSchema = type({ UID: 'string', '+': 'reject' })

export type SloV00DashboardRefSchema = typeof SloV00DashboardRefSchema.infer

export const SloV00MaintenanceEventSchema = type({
  'endTimeIso8601?': 'string',
  name: 'string',
  startTimeIso8601: 'string',
  '+': 'reject',
})

export type SloV00MaintenanceEventSchema = typeof SloV00MaintenanceEventSchema.infer

export const SloV00StatusSchema = type({
  'message?': 'string',
  type: "'created' | 'creating' | 'deleting' | 'error' | 'unknown' | 'updated' | 'updating'",
  '+': 'reject',
})

export type SloV00StatusSchema = typeof SloV00StatusSchema.infer

export const SloV00ReadOnlySchema = type({
  'allowedActions?': 'string[]',
  creationTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'drillDownDashboardRef?': SloV00DashboardRefSchema,
  'maintenanceEvents?': type(SloV00MaintenanceEventSchema).array(),
  'parsesAsRatio?': 'boolean',
  'provenance?': 'string',
  'sourceDatasource?': SloV00DestinationDatasourceSchema,
  'status?': SloV00StatusSchema,
  '+': 'reject',
})

export type SloV00ReadOnlySchema = typeof SloV00ReadOnlySchema.infer

export const SloV00SloSchema = type({
  'alerting?': SloV00AlertingSchema,
  'customDashboardUid?': 'string',
  description: 'string',
  'destinationDatasource?': SloV00DestinationDatasourceSchema,
  'folder?': SloV00FolderSchema,
  'labels?': type(SloV00LabelSchema).array(),
  name: 'string',
  objectives: type(SloV00ObjectiveSchema).array(),
  query: SloV00QuerySchema,
  'readOnly?': SloV00ReadOnlySchema,
  'searchExpression?': 'string',
  uuid: 'string',
  '+': 'reject',
})

export type SloV00SloSchema = typeof SloV00SloSchema.infer

export const ApiSLOListResponseSchema = type({ slos: type(SloV00SloSchema).array(), '+': 'reject' })

export type ApiSLOListResponseSchema = typeof ApiSLOListResponseSchema.infer
