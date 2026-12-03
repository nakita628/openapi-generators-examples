import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AudienceExportSchema,
  BatchRunPivotReportsResponseSchema,
  BatchRunReportsResponseSchema,
  CheckCompatibilityResponseSchema,
  CohortSpecSchema,
  DateRangeSchema,
  DimensionSchema,
  FilterExpressionSchema,
  ListAudienceExportsResponseSchema,
  MetricSchema,
  MinuteRangeSchema,
  OperationSchema,
  OrderBySchema,
  PivotSchema,
  QueryAudienceExportResponseSchema,
  RunPivotReportRequestSchema,
  RunPivotReportResponseSchema,
  RunRealtimeReportResponseSchema,
  RunReportRequestSchema,
  RunReportResponseSchema,
  V1betaAudienceDimensionSchema,
} from '../components'

const t = initTRPC.create()

export const v1betaRouter = t.router({
  getV1betaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudienceExportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          limit: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Optional. The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryAudienceExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentAudienceExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAudienceExportsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentAudienceExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          audience: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The audience resource name. This resource name identifies the audience being listed and is shared between the Analytics Data & Admin APIs. Format: `properties/{property}/audiences/{audience}`',
            }),
          ),
          audienceDisplayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The descriptive display name for this audience. For example, "Purchasers".',
              readOnly: true,
            }),
          ),
          beginCreatingTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The time when CreateAudienceExport was called and the AudienceExport began the `CREATING` state.',
              readOnly: true,
            }),
          ),
          creationQuotaTokensCharged: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Output only. The total quota tokens charged during creation of the AudienceExport. Because this token count is based on activity from the `CREATING` state, this tokens charged will be fixed once an AudienceExport enters the `ACTIVE` or `FAILED` states.',
              readOnly: true,
            }),
          ),
          dimensions: Schema.optionalKey(
            Schema.Array(V1betaAudienceDimensionSchema).annotate({
              description:
                'Required. The dimensions requested and displayed in the query response.',
            }),
          ),
          errorMessage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Error message is populated when an audience export fails during creation. A common reason for such a failure is quota exhaustion.',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Identifier. The audience export resource name assigned during creation. This resource name identifies this `AudienceExport`. Format: `properties/{property}/audienceExports/{audience_export}`',
              readOnly: true,
            }),
          ),
          percentageCompleted: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Output only. The percentage completed for this audience export ranging between 0 to 100.',
              readOnly: true,
            }),
          ),
          rowCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Output only. The total number of rows in the AudienceExport result.',
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'FAILED']).annotate({
              description: 'Output only. The current state for this AudienceExport.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyBatchRunPivotReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          property: Schema.String,
          requests: Schema.optionalKey(
            Schema.Array(RunPivotReportRequestSchema).annotate({
              description:
                'Individual requests. Each request has a separate pivot report response. Each batch request is allowed up to 5 requests.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchRunPivotReportsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyBatchRunReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          property: Schema.String,
          requests: Schema.optionalKey(
            Schema.Array(RunReportRequestSchema).annotate({
              description:
                'Individual requests. Each request has a separate report response. Each batch request is allowed up to 5 requests.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchRunReportsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyCheckCompatibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          property: Schema.String,
          compatibilityFilter: Schema.optionalKey(
            Schema.Literals(['COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE']).annotate({
              description:
                'Filters the dimensions and metrics in the response to just this compatibility. Commonly used as `”compatibilityFilter”: “COMPATIBLE”` to only return compatible dimensions & metrics.',
            }),
          ),
          dimensionFilter: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description:
                'The filter clause of dimensions. `dimensionFilter` should be the same value as in your `runReport` request.',
            }),
          ),
          dimensions: Schema.optionalKey(
            Schema.Array(DimensionSchema).annotate({
              description:
                'The dimensions in this report. `dimensions` should be the same value as in your `runReport` request.',
            }),
          ),
          metricFilter: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description:
                'The filter clause of metrics. `metricFilter` should be the same value as in your `runReport` request',
            }),
          ),
          metrics: Schema.optionalKey(
            Schema.Array(MetricSchema).annotate({
              description:
                'The metrics in this report. `metrics` should be the same value as in your `runReport` request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckCompatibilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyRunPivotReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          property: Schema.String,
          cohortSpec: Schema.optionalKey(
            CohortSpecSchema.annotate({
              description:
                "Cohort group associated with this request. If there is a cohort group in the request the 'cohort' dimension must be present.",
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
            }),
          ),
          dateRanges: Schema.optionalKey(
            Schema.Array(DateRangeSchema).annotate({
              description:
                'The date range to retrieve event data for the report. If multiple date ranges are specified, event data from each date range is used in the report. A special dimension with field name "dateRange" can be included in a Pivot\'s field names; if included, the report compares between date ranges. In a cohort request, this `dateRanges` must be unspecified.',
            }),
          ),
          dimensionFilter: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description:
                'The filter clause of dimensions. Dimensions must be requested to be used in this filter. Metrics cannot be used in this filter.',
            }),
          ),
          dimensions: Schema.optionalKey(
            Schema.Array(DimensionSchema).annotate({
              description:
                'The dimensions requested. All defined dimensions must be used by one of the following: dimension_expression, dimension_filter, pivots, order_bys.',
            }),
          ),
          keepEmptyRows: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
            }),
          ),
          metricFilter: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description:
                'The filter clause of metrics. Applied at post aggregation phase, similar to SQL having-clause. Metrics must be requested to be used in this filter. Dimensions cannot be used in this filter.',
            }),
          ),
          metrics: Schema.optionalKey(
            Schema.Array(MetricSchema).annotate({
              description:
                'The metrics requested, at least one metric needs to be specified. All defined metrics must be used by one of the following: metric_expression, metric_filter, order_bys.',
            }),
          ),
          pivots: Schema.optionalKey(
            Schema.Array(PivotSchema).annotate({
              description:
                "Describes the visual format of the report's dimensions in columns or rows. The union of the fieldNames (dimension names) in all pivots must be a subset of dimension names defined in Dimensions. No two pivots can share a dimension. A dimension is only visible if it appears in a pivot.",
            }),
          ),
          returnPropertyQuota: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RunPivotReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyRunRealtimeReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          property: Schema.String,
          dimensionFilter: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description:
                'The filter clause of dimensions. Metrics cannot be used in this filter.',
            }),
          ),
          dimensions: Schema.optionalKey(
            Schema.Array(DimensionSchema).annotate({
              description: 'The dimensions requested and displayed.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value.",
            }),
          ),
          metricAggregations: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'METRIC_AGGREGATION_UNSPECIFIED',
                'TOTAL',
                'MINIMUM',
                'MAXIMUM',
                'COUNT',
              ]),
            ).annotate({
              description:
                'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
            }),
          ),
          metricFilter: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description:
                'The filter clause of metrics. Applied at post aggregation phase, similar to SQL having-clause. Dimensions cannot be used in this filter.',
            }),
          ),
          metrics: Schema.optionalKey(
            Schema.Array(MetricSchema).annotate({
              description: 'The metrics requested and displayed.',
            }),
          ),
          minuteRanges: Schema.optionalKey(
            Schema.Array(MinuteRangeSchema).annotate({
              description:
                'The minute ranges of event data to read. If unspecified, one minute range for the last 30 minutes will be used. If multiple minute ranges are requested, each response row will contain a zero based minute range index. If two minute ranges overlap, the event data for the overlapping minutes is included in the response rows for both minute ranges.',
            }),
          ),
          orderBys: Schema.optionalKey(
            Schema.Array(OrderBySchema).annotate({
              description: 'Specifies how rows are ordered in the response.',
            }),
          ),
          returnPropertyQuota: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Toggles whether to return the current state of this Analytics Property's Realtime quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RunRealtimeReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaPropertyRunReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          property: Schema.String,
          cohortSpec: Schema.optionalKey(
            CohortSpecSchema.annotate({
              description:
                "Cohort group associated with this request. If there is a cohort group in the request the 'cohort' dimension must be present.",
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
            }),
          ),
          dateRanges: Schema.optionalKey(
            Schema.Array(DateRangeSchema).annotate({
              description:
                'Date ranges of data to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the event data for the overlapping days is included in the response rows for both date ranges. In a cohort request, this `dateRanges` must be unspecified.',
            }),
          ),
          dimensionFilter: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description:
                'Dimension filters let you ask for only specific dimension values in the report. To learn more, see [Fundamentals of Dimension Filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters) for examples. Metrics cannot be used in this filter.',
            }),
          ),
          dimensions: Schema.optionalKey(
            Schema.Array(DimensionSchema).annotate({
              description: 'The dimensions requested and displayed.',
            }),
          ),
          keepEmptyRows: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
            }),
          ),
          metricAggregations: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'METRIC_AGGREGATION_UNSPECIFIED',
                'TOTAL',
                'MINIMUM',
                'MAXIMUM',
                'COUNT',
              ]),
            ).annotate({
              description:
                'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
            }),
          ),
          metricFilter: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description:
                "The filter clause of metrics. Applied after aggregating the report's rows, similar to SQL having-clause. Dimensions cannot be used in this filter.",
            }),
          ),
          metrics: Schema.optionalKey(
            Schema.Array(MetricSchema).annotate({
              description: 'The metrics requested and displayed.',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
            }),
          ),
          orderBys: Schema.optionalKey(
            Schema.Array(OrderBySchema).annotate({
              description: 'Specifies how rows are ordered in the response.',
            }),
          ),
          returnPropertyQuota: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RunReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
