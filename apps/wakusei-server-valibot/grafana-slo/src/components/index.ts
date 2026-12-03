import * as v from 'valibot'

export const ApiErrorResponseSchema = v.strictObject({
  code: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  error: v.string(),
})

export type ApiErrorResponseSchema = v.InferOutput<typeof ApiErrorResponseSchema>

export const ApiReportCreateResponseSchema = v.strictObject({
  message: v.string(),
  uuid: v.string(),
})

export type ApiReportCreateResponseSchema = v.InferOutput<typeof ApiReportCreateResponseSchema>

export const ReportV1LabelSchema = v.strictObject({ key: v.string(), value: v.string() })

export type ReportV1LabelSchema = v.InferOutput<typeof ReportV1LabelSchema>

export const ReportV1ReportSloSchema = v.strictObject({ sloUuid: v.string() })

export type ReportV1ReportSloSchema = v.InferOutput<typeof ReportV1ReportSloSchema>

export const ReportV1ReportDefinitionSloListSchema = v.strictObject({
  slos: v.array(ReportV1ReportSloSchema),
})

export type ReportV1ReportDefinitionSloListSchema = v.InferOutput<
  typeof ReportV1ReportDefinitionSloListSchema
>

export const ReportV1ReportSchema = v.strictObject({
  description: v.string(),
  labels: v.optional(v.array(ReportV1LabelSchema)),
  name: v.string(),
  reportDefinition: ReportV1ReportDefinitionSloListSchema,
  timeSpan: v.string(),
  uuid: v.string(),
})

export type ReportV1ReportSchema = v.InferOutput<typeof ReportV1ReportSchema>

export const ApiReportListResponseSchema = v.strictObject({
  reports: v.array(ReportV1ReportSchema),
})

export type ApiReportListResponseSchema = v.InferOutput<typeof ApiReportListResponseSchema>

export const ApiSLOCreateResponseSchema = v.strictObject({ message: v.string(), uuid: v.string() })

export type ApiSLOCreateResponseSchema = v.InferOutput<typeof ApiSLOCreateResponseSchema>

export const SloV00AdvancedOptionsSchema = v.partial(
  v.strictObject({
    minFailures: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SloV00AdvancedOptionsSchema = v.InferOutput<typeof SloV00AdvancedOptionsSchema>

export const SloV00LabelSchema = v.strictObject({ key: v.string(), value: v.string() })

export type SloV00LabelSchema = v.InferOutput<typeof SloV00LabelSchema>

export const SloV00AlertEnrichmentSchema = v.strictObject({ type: v.string() })

export type SloV00AlertEnrichmentSchema = v.InferOutput<typeof SloV00AlertEnrichmentSchema>

export const SloV00AlertingMetadataSchema = v.partial(
  v.strictObject({
    annotations: v.array(SloV00LabelSchema),
    enrichments: v.array(SloV00AlertEnrichmentSchema),
    labels: v.array(SloV00LabelSchema),
  }),
)

export type SloV00AlertingMetadataSchema = v.InferOutput<typeof SloV00AlertingMetadataSchema>

export const SloV00AlertingSchema = v.partial(
  v.strictObject({
    advancedOptions: SloV00AdvancedOptionsSchema,
    annotations: v.array(SloV00LabelSchema),
    fastBurn: SloV00AlertingMetadataSchema,
    labels: v.array(SloV00LabelSchema),
    slowBurn: SloV00AlertingMetadataSchema,
  }),
)

export type SloV00AlertingSchema = v.InferOutput<typeof SloV00AlertingSchema>

export const SloV00DestinationDatasourceSchema = v.partial(
  v.strictObject({ type: v.string(), uid: v.string() }),
)

export type SloV00DestinationDatasourceSchema = v.InferOutput<
  typeof SloV00DestinationDatasourceSchema
>

export const SloV00FolderSchema = v.partial(v.strictObject({ uid: v.string() }))

export type SloV00FolderSchema = v.InferOutput<typeof SloV00FolderSchema>

export const SloV00ObjectiveSchema = v.strictObject({ value: v.number(), window: v.string() })

export type SloV00ObjectiveSchema = v.InferOutput<typeof SloV00ObjectiveSchema>

export const SloV00MetricDefSchema = v.strictObject({
  prometheusMetric: v.string(),
  type: v.optional(v.string()),
})

export type SloV00MetricDefSchema = v.InferOutput<typeof SloV00MetricDefSchema>

export const SloV00FailureRatioQuerySchema = v.strictObject({
  failureMetric: SloV00MetricDefSchema,
  groupByLabels: v.optional(v.array(v.string())),
  sourceDatasourceUid: v.optional(v.string()),
  totalMetric: SloV00MetricDefSchema,
})

export type SloV00FailureRatioQuerySchema = v.InferOutput<typeof SloV00FailureRatioQuerySchema>

export const SloV00ThresholdSchema = v.strictObject({
  operator: v.picklist(['<', '<=', '==', '!=', '>=', '>']),
  value: v.number(),
})

export type SloV00ThresholdSchema = v.InferOutput<typeof SloV00ThresholdSchema>

export const SloV00FailureThresholdQuerySchema = v.strictObject({
  failureThresholdExpression: v.string(),
  groupByLabels: v.optional(v.array(v.string())),
  sourceDatasourceUid: v.optional(v.string()),
  threshold: SloV00ThresholdSchema,
})

export type SloV00FailureThresholdQuerySchema = v.InferOutput<
  typeof SloV00FailureThresholdQuerySchema
>

export const SloV00FreeformQuerySchema = v.strictObject({
  query: v.string(),
  sourceDatasourceUid: v.optional(v.string()),
})

export type SloV00FreeformQuerySchema = v.InferOutput<typeof SloV00FreeformQuerySchema>

export const SloV00GrafanaQueriesSchema = v.strictObject({
  grafanaQueries: v.array(v.record(v.string(), v.any())),
})

export type SloV00GrafanaQueriesSchema = v.InferOutput<typeof SloV00GrafanaQueriesSchema>

export const SloV00RatioQuerySchema = v.strictObject({
  groupByLabels: v.optional(v.array(v.string())),
  sourceDatasourceUid: v.optional(v.string()),
  successMetric: SloV00MetricDefSchema,
  totalMetric: SloV00MetricDefSchema,
})

export type SloV00RatioQuerySchema = v.InferOutput<typeof SloV00RatioQuerySchema>

export const SloV00ThresholdQuerySchema = v.strictObject({
  groupByLabels: v.optional(v.array(v.string())),
  sourceDatasourceUid: v.optional(v.string()),
  threshold: SloV00ThresholdSchema,
  thresholdExpression: v.string(),
})

export type SloV00ThresholdQuerySchema = v.InferOutput<typeof SloV00ThresholdQuerySchema>

export const SloV00QuerySchema = v.strictObject({
  failureRatio: v.optional(SloV00FailureRatioQuerySchema),
  failureThreshold: v.optional(SloV00FailureThresholdQuerySchema),
  freeform: v.optional(SloV00FreeformQuerySchema),
  grafanaQueries: v.optional(SloV00GrafanaQueriesSchema),
  ratio: v.optional(SloV00RatioQuerySchema),
  threshold: v.optional(SloV00ThresholdQuerySchema),
  type: v.picklist(['freeform', 'ratio', 'threshold', 'failureThreshold']),
})

export type SloV00QuerySchema = v.InferOutput<typeof SloV00QuerySchema>

export const SloV00DashboardRefSchema = v.strictObject({ UID: v.string() })

export type SloV00DashboardRefSchema = v.InferOutput<typeof SloV00DashboardRefSchema>

export const SloV00MaintenanceEventSchema = v.strictObject({
  endTimeIso8601: v.optional(v.string()),
  name: v.string(),
  startTimeIso8601: v.string(),
})

export type SloV00MaintenanceEventSchema = v.InferOutput<typeof SloV00MaintenanceEventSchema>

export const SloV00StatusSchema = v.strictObject({
  message: v.optional(v.string()),
  type: v.picklist(['created', 'creating', 'deleting', 'error', 'unknown', 'updated', 'updating']),
})

export type SloV00StatusSchema = v.InferOutput<typeof SloV00StatusSchema>

export const SloV00ReadOnlySchema = v.strictObject({
  allowedActions: v.optional(v.array(v.string())),
  creationTimestamp: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  drillDownDashboardRef: v.optional(SloV00DashboardRefSchema),
  maintenanceEvents: v.optional(v.array(SloV00MaintenanceEventSchema)),
  parsesAsRatio: v.optional(v.boolean()),
  provenance: v.optional(v.string()),
  sourceDatasource: v.optional(SloV00DestinationDatasourceSchema),
  status: v.optional(SloV00StatusSchema),
})

export type SloV00ReadOnlySchema = v.InferOutput<typeof SloV00ReadOnlySchema>

export const SloV00SloSchema = v.strictObject({
  alerting: v.optional(SloV00AlertingSchema),
  customDashboardUid: v.optional(v.string()),
  description: v.string(),
  destinationDatasource: v.optional(SloV00DestinationDatasourceSchema),
  folder: v.optional(SloV00FolderSchema),
  labels: v.optional(v.array(SloV00LabelSchema)),
  name: v.string(),
  objectives: v.array(SloV00ObjectiveSchema),
  query: SloV00QuerySchema,
  readOnly: v.optional(SloV00ReadOnlySchema),
  searchExpression: v.optional(v.string()),
  uuid: v.string(),
})

export type SloV00SloSchema = v.InferOutput<typeof SloV00SloSchema>

export const ApiSLOListResponseSchema = v.strictObject({ slos: v.array(SloV00SloSchema) })

export type ApiSLOListResponseSchema = v.InferOutput<typeof ApiSLOListResponseSchema>
