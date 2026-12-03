import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV1betaName: oc
    .route({
      method: 'GET',
      path: '/v1beta/{name}',
      tags: ['properties'],
      description:
        'Gets configuration metadata about a specific audience export. This method can be used to understand an audience export after it has been created. See [Creating an Audience Export](https://developers.google.com/analytics/devguides/reporting/data/v1/audience-list-basics) for an introduction to Audience Exports with examples. Audience Export APIs have some methods at alpha and other methods at beta stability. The intention is to advance methods to beta stability after some feedback and adoption. To give your feedback on this API, complete the [Google Analytics Audience Export API Feedback](https://forms.gle/EeA5u5LW6PEggtCEA) form.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(AudienceExportSchema),
  postV1betaNameQuery: oc
    .route({
      method: 'POST',
      path: '/v1beta/{name}:query',
      tags: ['properties'],
      description:
        'Retrieves an audience export of users. After creating an audience, the users are not immediately available for exporting. First, a request to `CreateAudienceExport` is necessary to create an audience export of users, and then second, this method is used to retrieve the users in the audience export. See [Creating an Audience Export](https://developers.google.com/analytics/devguides/reporting/data/v1/audience-list-basics) for an introduction to Audience Exports with examples. Audiences in Google Analytics 4 allow you to segment your users in the ways that are important to your business. To learn more, see https://support.google.com/analytics/answer/9267572. Audience Export APIs have some methods at alpha and other methods at beta stability. The intention is to advance methods to beta stability after some feedback and adoption. To give your feedback on this API, complete the [Google Analytics Audience Export API Feedback](https://forms.gle/EeA5u5LW6PEggtCEA) form.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
            ),
          ),
        ),
      }),
    )
    .output(QueryAudienceExportResponseSchema),
  getV1betaParentAudienceExports: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/audienceExports',
      tags: ['properties'],
      description:
        'Lists all audience exports for a property. This method can be used for you to find and reuse existing audience exports rather than creating unnecessary new audience exports. The same audience can have multiple audience exports that represent the export of users that were in an audience on different days. See [Creating an Audience Export](https://developers.google.com/analytics/devguides/reporting/data/v1/audience-list-basics) for an introduction to Audience Exports with examples. Audience Export APIs have some methods at alpha and other methods at beta stability. The intention is to advance methods to beta stability after some feedback and adoption. To give your feedback on this API, complete the [Google Analytics Audience Export API Feedback](https://forms.gle/EeA5u5LW6PEggtCEA) form.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListAudienceExportsResponseSchema),
  postV1betaParentAudienceExports: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/audienceExports',
      tags: ['properties'],
      description:
        "Creates an audience export for later retrieval. This method quickly returns the audience export's resource name and initiates a long running asynchronous request to form an audience export. To export the users in an audience export, first create the audience export through this method and then send the audience resource name to the `QueryAudienceExport` method. See [Creating an Audience Export](https://developers.google.com/analytics/devguides/reporting/data/v1/audience-list-basics) for an introduction to Audience Exports with examples. An audience export is a snapshot of the users currently in the audience at the time of audience export creation. Creating audience exports for one audience on different days will return different results as users enter and exit the audience. Audiences in Google Analytics 4 allow you to segment your users in the ways that are important to your business. To learn more, see https://support.google.com/analytics/answer/9267572. Audience exports contain the users in each audience. Audience Export APIs have some methods at alpha and other methods at beta stability. The intention is to advance methods to beta stability after some feedback and adoption. To give your feedback on this API, complete the [Google Analytics Audience Export API Feedback](https://forms.gle/EeA5u5LW6PEggtCEA) form.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        audience: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The audience resource name. This resource name identifies the audience being listed and is shared between the Analytics Data & Admin APIs. Format: `properties/{property}/audiences/{audience}`',
            ),
          ),
        ),
        audienceDisplayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The descriptive display name for this audience. For example, "Purchasers".',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        beginCreatingTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when CreateAudienceExport was called and the AudienceExport began the `CREATING` state.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        creationQuotaTokensCharged: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Output only. The total quota tokens charged during creation of the AudienceExport. Because this token count is based on activity from the `CREATING` state, this tokens charged will be fixed once an AudienceExport enters the `ACTIVE` or `FAILED` states.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.array(V1betaAudienceDimensionSchema),
            v.description(
              'Required. The dimensions requested and displayed in the query response.',
            ),
          ),
        ),
        errorMessage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Error message is populated when an audience export fails during creation. A common reason for such a failure is quota exhaustion.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Identifier. The audience export resource name assigned during creation. This resource name identifies this `AudienceExport`. Format: `properties/{property}/audienceExports/{audience_export}`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        percentageCompleted: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Output only. The percentage completed for this audience export ranging between 0 to 100.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        rowCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. The total number of rows in the AudienceExport result.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'FAILED']),
            v.description('Output only. The current state for this AudienceExport.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1betaPropertyBatchRunPivotReports: oc
    .route({
      method: 'POST',
      path: '/v1beta/{property}:batchRunPivotReports',
      tags: ['properties'],
      description:
        'Returns multiple pivot reports in a batch. All reports must be for the same GA4 Property.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        property: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requests: v.optional(
          v.pipe(
            v.array(RunPivotReportRequestSchema),
            v.description(
              'Individual requests. Each request has a separate pivot report response. Each batch request is allowed up to 5 requests.',
            ),
          ),
        ),
      }),
    )
    .output(BatchRunPivotReportsResponseSchema),
  postV1betaPropertyBatchRunReports: oc
    .route({
      method: 'POST',
      path: '/v1beta/{property}:batchRunReports',
      tags: ['properties'],
      description:
        'Returns multiple reports in a batch. All reports must be for the same GA4 Property.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        property: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requests: v.optional(
          v.pipe(
            v.array(RunReportRequestSchema),
            v.description(
              'Individual requests. Each request has a separate report response. Each batch request is allowed up to 5 requests.',
            ),
          ),
        ),
      }),
    )
    .output(BatchRunReportsResponseSchema),
  postV1betaPropertyCheckCompatibility: oc
    .route({
      method: 'POST',
      path: '/v1beta/{property}:checkCompatibility',
      tags: ['properties'],
      description:
        "This compatibility method lists dimensions and metrics that can be added to a report request and maintain compatibility. This method fails if the request's dimensions and metrics are incompatible. In Google Analytics, reports fail if they request incompatible dimensions and/or metrics; in that case, you will need to remove dimensions and/or metrics from the incompatible report until the report is compatible. The Realtime and Core reports have different compatibility rules. This method checks compatibility for Core reports.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        property: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        compatibilityFilter: v.optional(
          v.pipe(
            v.picklist(['COMPATIBILITY_UNSPECIFIED', 'COMPATIBLE', 'INCOMPATIBLE']),
            v.description(
              'Filters the dimensions and metrics in the response to just this compatibility. Commonly used as `”compatibilityFilter”: “COMPATIBLE”` to only return compatible dimensions & metrics.',
            ),
          ),
        ),
        dimensionFilter: v.optional(FilterExpressionSchema),
        dimensions: v.optional(
          v.pipe(
            v.array(DimensionSchema),
            v.description(
              'The dimensions in this report. `dimensions` should be the same value as in your `runReport` request.',
            ),
          ),
        ),
        metricFilter: v.optional(FilterExpressionSchema),
        metrics: v.optional(
          v.pipe(
            v.array(MetricSchema),
            v.description(
              'The metrics in this report. `metrics` should be the same value as in your `runReport` request.',
            ),
          ),
        ),
      }),
    )
    .output(CheckCompatibilityResponseSchema),
  postV1betaPropertyRunPivotReport: oc
    .route({
      method: 'POST',
      path: '/v1beta/{property}:runPivotReport',
      tags: ['properties'],
      description:
        'Returns a customized pivot report of your Google Analytics event data. Pivot reports are more advanced and expressive formats than regular reports. In a pivot report, dimensions are only visible if they are included in a pivot. Multiple pivots can be specified to further dissect your data.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        property: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        cohortSpec: v.optional(CohortSpecSchema),
        currencyCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
            ),
          ),
        ),
        dateRanges: v.optional(
          v.pipe(
            v.array(DateRangeSchema),
            v.description(
              'The date range to retrieve event data for the report. If multiple date ranges are specified, event data from each date range is used in the report. A special dimension with field name "dateRange" can be included in a Pivot\'s field names; if included, the report compares between date ranges. In a cohort request, this `dateRanges` must be unspecified.',
            ),
          ),
        ),
        dimensionFilter: v.optional(FilterExpressionSchema),
        dimensions: v.optional(
          v.pipe(
            v.array(DimensionSchema),
            v.description(
              'The dimensions requested. All defined dimensions must be used by one of the following: dimension_expression, dimension_filter, pivots, order_bys.',
            ),
          ),
        ),
        keepEmptyRows: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
            ),
          ),
        ),
        metricFilter: v.optional(FilterExpressionSchema),
        metrics: v.optional(
          v.pipe(
            v.array(MetricSchema),
            v.description(
              'The metrics requested, at least one metric needs to be specified. All defined metrics must be used by one of the following: metric_expression, metric_filter, order_bys.',
            ),
          ),
        ),
        pivots: v.optional(
          v.pipe(
            v.array(PivotSchema),
            v.description(
              "Describes the visual format of the report's dimensions in columns or rows. The union of the fieldNames (dimension names) in all pivots must be a subset of dimension names defined in Dimensions. No two pivots can share a dimension. A dimension is only visible if it appears in a pivot.",
            ),
          ),
        ),
        returnPropertyQuota: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
            ),
          ),
        ),
      }),
    )
    .output(RunPivotReportResponseSchema),
  postV1betaPropertyRunRealtimeReport: oc
    .route({
      method: 'POST',
      path: '/v1beta/{property}:runRealtimeReport',
      tags: ['properties'],
      description:
        'Returns a customized report of realtime event data for your property. Events appear in realtime reports seconds after they have been sent to the Google Analytics. Realtime reports show events and usage data for the periods of time ranging from the present moment to 30 minutes ago (up to 60 minutes for Google Analytics 360 properties). For a guide to constructing realtime requests & understanding responses, see [Creating a Realtime Report](https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-basics).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        property: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dimensionFilter: v.optional(FilterExpressionSchema),
        dimensions: v.optional(
          v.pipe(
            v.array(DimensionSchema),
            v.description('The dimensions requested and displayed.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value.",
            ),
          ),
        ),
        metricAggregations: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'METRIC_AGGREGATION_UNSPECIFIED',
                'TOTAL',
                'MINIMUM',
                'MAXIMUM',
                'COUNT',
              ]),
            ),
            v.description(
              'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
            ),
          ),
        ),
        metricFilter: v.optional(FilterExpressionSchema),
        metrics: v.optional(
          v.pipe(v.array(MetricSchema), v.description('The metrics requested and displayed.')),
        ),
        minuteRanges: v.optional(
          v.pipe(
            v.array(MinuteRangeSchema),
            v.description(
              'The minute ranges of event data to read. If unspecified, one minute range for the last 30 minutes will be used. If multiple minute ranges are requested, each response row will contain a zero based minute range index. If two minute ranges overlap, the event data for the overlapping minutes is included in the response rows for both minute ranges.',
            ),
          ),
        ),
        orderBys: v.optional(
          v.pipe(
            v.array(OrderBySchema),
            v.description('Specifies how rows are ordered in the response.'),
          ),
        ),
        returnPropertyQuota: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Toggles whether to return the current state of this Analytics Property's Realtime quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
            ),
          ),
        ),
      }),
    )
    .output(RunRealtimeReportResponseSchema),
  postV1betaPropertyRunReport: oc
    .route({
      method: 'POST',
      path: '/v1beta/{property}:runReport',
      tags: ['properties'],
      description:
        'Returns a customized report of your Google Analytics event data. Reports contain statistics derived from data collected by the Google Analytics tracking code. The data returned from the API is as a table with columns for the requested dimensions and metrics. Metrics are individual measurements of user activity on your property, such as active users or event count. Dimensions break down metrics across some common criteria, such as country or event name. For a guide to constructing requests & understanding responses, see [Creating a Report](https://developers.google.com/analytics/devguides/reporting/data/v1/basics).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        property: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        cohortSpec: v.optional(CohortSpecSchema),
        currencyCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A currency code in ISO4217 format, such as "AED", "USD", "JPY". If the field is empty, the report uses the property\'s default currency.',
            ),
          ),
        ),
        dateRanges: v.optional(
          v.pipe(
            v.array(DateRangeSchema),
            v.description(
              'Date ranges of data to read. If multiple date ranges are requested, each response row will contain a zero based date range index. If two date ranges overlap, the event data for the overlapping days is included in the response rows for both date ranges. In a cohort request, this `dateRanges` must be unspecified.',
            ),
          ),
        ),
        dimensionFilter: v.optional(FilterExpressionSchema),
        dimensions: v.optional(
          v.pipe(
            v.array(DimensionSchema),
            v.description('The dimensions requested and displayed.'),
          ),
        ),
        keepEmptyRows: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If false or unspecified, each row with all metrics equal to 0 will not be returned. If true, these rows will be returned if they are not separately removed by a filter. Regardless of this `keep_empty_rows` setting, only data recorded by the Google Analytics (GA4) property can be displayed in a report. For example if a property never logs a `purchase` event, then a query for the `eventName` dimension and `eventCount` metric will not have a row eventName: "purchase" and eventCount: 0.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The number of rows to return. If unspecified, 10,000 rows are returned. The API returns a maximum of 250,000 rows per request, no matter how many you ask for. `limit` must be positive. The API can also return fewer rows than the requested `limit`, if there aren't as many dimension values as the `limit`. For instance, there are fewer than 300 possible values for the dimension `country`, so when reporting on only `country`, you can't get more than 300 rows, even if you set `limit` to a higher value. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).",
            ),
          ),
        ),
        metricAggregations: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'METRIC_AGGREGATION_UNSPECIFIED',
                'TOTAL',
                'MINIMUM',
                'MAXIMUM',
                'COUNT',
              ]),
            ),
            v.description(
              'Aggregation of metrics. Aggregated metric values will be shown in rows where the dimension_values are set to "RESERVED_(MetricAggregation)".',
            ),
          ),
        ),
        metricFilter: v.optional(FilterExpressionSchema),
        metrics: v.optional(
          v.pipe(v.array(MetricSchema), v.description('The metrics requested and displayed.')),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The row count of the start row. The first row is counted as row 0. When paging, the first request does not specify offset; or equivalently, sets offset to 0; the first request returns the first `limit` of rows. The second request sets offset to the `limit` of the first request; the second request returns the second `limit` of rows. To learn more about this pagination parameter, see [Pagination](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#pagination).',
            ),
          ),
        ),
        orderBys: v.optional(
          v.pipe(
            v.array(OrderBySchema),
            v.description('Specifies how rows are ordered in the response.'),
          ),
        ),
        returnPropertyQuota: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Toggles whether to return the current state of this Analytics Property's quota. Quota is returned in [PropertyQuota](#PropertyQuota).",
            ),
          ),
        ),
      }),
    )
    .output(RunReportResponseSchema),
}
