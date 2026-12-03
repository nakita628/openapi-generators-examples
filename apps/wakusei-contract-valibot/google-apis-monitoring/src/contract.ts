import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ColumnLayoutSchema,
  DashboardFilterSchema,
  DashboardSchema,
  EmptySchema,
  GridLayoutSchema,
  HttpBodySchema,
  ListDashboardsResponseSchema,
  ListMetricsScopesByMonitoredProjectResponseSchema,
  MosaicLayoutSchema,
  OperationSchema,
  RowLayoutSchema,
} from './components'

export const contract = {
  getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProject: oc
    .route({
      method: 'GET',
      path: '/v1/locations/global/metricsScopes:listMetricsScopesByMonitoredProject',
      tags: ['locations'],
      description:
        'Returns a list of every Metrics Scope that a specific MonitoredProject has been added to. The metrics scope representing the specified monitored project will always be the first entry in the response.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
        monitoredResourceContainer: v.optional(v.string()),
      }),
    )
    .output(ListMetricsScopesByMonitoredProjectResponseSchema),
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Fetches a specific dashboard.This method requires the monitoring.dashboards.get permission on the specified dashboard. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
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
    .output(DashboardSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Deletes an existing custom dashboard.This method requires the monitoring.dashboards.delete permission on the specified dashboard. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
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
    .output(EmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Replaces an existing custom dashboard with a new definition.This method requires the monitoring.dashboards.update permission on the specified dashboard. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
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
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        columnLayout: v.optional(ColumnLayoutSchema),
        dashboardFilters: v.optional(
          v.pipe(
            v.array(DashboardFilterSchema),
            v.description(
              'Filters to reduce the amount of data charted based on the filter criteria.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Required. The mutable, human-readable name.')),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
            ),
          ),
        ),
        gridLayout: v.optional(GridLayoutSchema),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Labels applied to the dashboard'),
          ),
        ),
        mosaicLayout: v.optional(MosaicLayoutSchema),
        rowLayout: v.optional(RowLayoutSchema),
      }),
    )
    .output(DashboardSchema),
  getV1NameLocationLocationPrometheusApiV1LabelLabelValues: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/location/{location}/prometheus/api/v1/label/{label}/values',
      tags: ['projects'],
      description: 'Lists possible values for a given label name.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        location: v.string(),
        label: v.string(),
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
        end: v.optional(v.string()),
        match: v.optional(v.string()),
        start: v.optional(v.string()),
      }),
    )
    .output(HttpBodySchema),
  postV1NameLocationLocationPrometheusApiV1Labels: oc
    .route({
      method: 'POST',
      path: '/v1/{name}/location/{location}/prometheus/api/v1/labels',
      tags: ['projects'],
      description: 'Lists labels for metrics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        location: v.string(),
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
        end: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
            ),
          ),
        ),
        match: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A list of matchers encoded in the Prometheus label matcher format to constrain the values to series that satisfy them.',
            ),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(HttpBodySchema),
  getV1NameLocationLocationPrometheusApiV1Metadata: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/location/{location}/prometheus/api/v1/metadata',
      tags: ['projects'],
      description: 'Lists metadata for metrics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        location: v.string(),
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
        limit: v.optional(v.string()),
        metric: v.optional(v.string()),
      }),
    )
    .output(HttpBodySchema),
  postV1NameLocationLocationPrometheusApiV1Query: oc
    .route({
      method: 'POST',
      path: '/v1/{name}/location/{location}/prometheus/api/v1/query',
      tags: ['projects'],
      description: 'Evaluate a PromQL query at a single point in time.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        location: v.string(),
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
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
            ),
          ),
        ),
        time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The single point in time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
            ),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
            ),
          ),
        ),
      }),
    )
    .output(HttpBodySchema),
  postV1NameLocationLocationPrometheusApiV1QueryExemplars: oc
    .route({
      method: 'POST',
      path: '/v1/{name}/location/{location}/prometheus/api/v1/query_exemplars',
      tags: ['projects'],
      description: 'Lists exemplars relevant to a given PromQL query,',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        location: v.string(),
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
        end: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
            ),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(HttpBodySchema),
  postV1NameLocationLocationPrometheusApiV1QueryRange: oc
    .route({
      method: 'POST',
      path: '/v1/{name}/location/{location}/prometheus/api/v1/query_range',
      tags: ['projects'],
      description: 'Evaluate a PromQL query with start, end time range.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        location: v.string(),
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
        end: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
            ),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
            ),
          ),
        ),
        step: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resolution of query result. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
            ),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
            ),
          ),
        ),
      }),
    )
    .output(HttpBodySchema),
  postV1NameLocationLocationPrometheusApiV1Series: oc
    .route({
      method: 'POST',
      path: '/v1/{name}/location/{location}/prometheus/api/v1/series',
      tags: ['projects'],
      description: 'Lists metadata for metrics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        location: v.string(),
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
        end: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
            ),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
            ),
          ),
        ),
      }),
    )
    .output(HttpBodySchema),
  getV1ParentDashboards: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/dashboards',
      tags: ['projects'],
      description:
        'Lists the existing dashboards.This method requires the monitoring.dashboards.list permission on the specified project. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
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
    .output(ListDashboardsResponseSchema),
  postV1ParentDashboards: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/dashboards',
      tags: ['projects'],
      description:
        'Creates a new custom dashboard. For examples on how you can use this API to create dashboards, see Managing dashboards by API (https://cloud.google.com/monitoring/dashboards/api-dashboard). This method requires the monitoring.dashboards.create permission on the specified project. For more information about permissions, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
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
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        columnLayout: v.optional(ColumnLayoutSchema),
        dashboardFilters: v.optional(
          v.pipe(
            v.array(DashboardFilterSchema),
            v.description(
              'Filters to reduce the amount of data charted based on the filter criteria.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Required. The mutable, human-readable name.')),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
            ),
          ),
        ),
        gridLayout: v.optional(GridLayoutSchema),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Labels applied to the dashboard'),
          ),
        ),
        mosaicLayout: v.optional(MosaicLayoutSchema),
        name: v.optional(
          v.pipe(v.string(), v.description('Identifier. The resource name of the dashboard.')),
        ),
        rowLayout: v.optional(RowLayoutSchema),
      }),
    )
    .output(DashboardSchema),
  postV1ParentProjects: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/projects',
      tags: ['locations'],
      description:
        'Adds a MonitoredProject with the given project ID to the specified Metrics Scope.',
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
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when this MonitoredProject was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The resource name of the MonitoredProject. On input, the resource name includes the scoping project ID and monitored project ID. On output, it contains the equivalent project numbers. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}/projects/{MONITORED_PROJECT_ID_OR_NUMBER}',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
}
