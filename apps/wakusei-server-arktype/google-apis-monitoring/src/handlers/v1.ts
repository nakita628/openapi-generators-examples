import { os } from '@orpc/server'
import { type } from 'arktype'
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
} from '../components'

export const getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProject = os
  .route({
    method: 'GET',
    path: '/v1/locations/global/metricsScopes:listMetricsScopesByMonitoredProject',
    tags: ['locations'],
    description:
      'Returns a list of every Metrics Scope that a specific MonitoredProject has been added to. The metrics scope representing the specified monitored project will always be the first entry in the response.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'monitoredResourceContainer?': type('string'),
    }),
  )
  .output(ListMetricsScopesByMonitoredProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Fetches a specific dashboard.This method requires the monitoring.dashboards.get permission on the specified dashboard. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(DashboardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Deletes an existing custom dashboard.This method requires the monitoring.dashboards.delete permission on the specified dashboard. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Replaces an existing custom dashboard with a new definition.This method requires the monitoring.dashboards.update permission on the specified dashboard. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'columnLayout?': ColumnLayoutSchema,
      'dashboardFilters?': type(DashboardFilterSchema)
        .array()
        .describe('Filters to reduce the amount of data charted based on the filter criteria.'),
      'displayName?': type('string').describe('Required. The mutable, human-readable name.'),
      'etag?': type('string').describe(
        'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
      ),
      'gridLayout?': GridLayoutSchema,
      'labels?': type({ '[string]': 'string' }).describe('Labels applied to the dashboard'),
      'mosaicLayout?': MosaicLayoutSchema,
      'rowLayout?': RowLayoutSchema,
    }),
  )
  .output(DashboardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameLocationLocationPrometheusApiV1LabelLabelValues = os
  .route({
    method: 'GET',
    path: '/v1/{name}/location/{location}/prometheus/api/v1/label/{label}/values',
    tags: ['projects'],
    description: 'Lists possible values for a given label name.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      location: type('string'),
      label: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'end?': type('string'),
      'match?': type('string'),
      'start?': type('string'),
    }),
  )
  .output(HttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameLocationLocationPrometheusApiV1Labels = os
  .route({
    method: 'POST',
    path: '/v1/{name}/location/{location}/prometheus/api/v1/labels',
    tags: ['projects'],
    description: 'Lists labels for metrics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'end?': type('string').describe(
        'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      ),
      'match?': type('string').describe(
        'A list of matchers encoded in the Prometheus label matcher format to constrain the values to series that satisfy them.',
      ),
      'start?': type('string').describe(
        'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      ),
    }),
  )
  .output(HttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameLocationLocationPrometheusApiV1Metadata = os
  .route({
    method: 'GET',
    path: '/v1/{name}/location/{location}/prometheus/api/v1/metadata',
    tags: ['projects'],
    description: 'Lists metadata for metrics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'limit?': type('string'),
      'metric?': type('string'),
    }),
  )
  .output(HttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameLocationLocationPrometheusApiV1Query = os
  .route({
    method: 'POST',
    path: '/v1/{name}/location/{location}/prometheus/api/v1/query',
    tags: ['projects'],
    description: 'Evaluate a PromQL query at a single point in time.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'query?': type('string').describe(
        'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
      ),
      'time?': type('string').describe(
        'The single point in time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      ),
      'timeout?': type('string').describe(
        'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
      ),
    }),
  )
  .output(HttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameLocationLocationPrometheusApiV1QueryExemplars = os
  .route({
    method: 'POST',
    path: '/v1/{name}/location/{location}/prometheus/api/v1/query_exemplars',
    tags: ['projects'],
    description: 'Lists exemplars relevant to a given PromQL query,',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'end?': type('string').describe(
        'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      ),
      'query?': type('string').describe(
        'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
      ),
      'start?': type('string').describe(
        'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      ),
    }),
  )
  .output(HttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameLocationLocationPrometheusApiV1QueryRange = os
  .route({
    method: 'POST',
    path: '/v1/{name}/location/{location}/prometheus/api/v1/query_range',
    tags: ['projects'],
    description: 'Evaluate a PromQL query with start, end time range.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'end?': type('string').describe(
        'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      ),
      'query?': type('string').describe(
        'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
      ),
      'start?': type('string').describe(
        'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      ),
      'step?': type('string').describe(
        'The resolution of query result. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
      ),
      'timeout?': type('string').describe(
        'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
      ),
    }),
  )
  .output(HttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameLocationLocationPrometheusApiV1Series = os
  .route({
    method: 'POST',
    path: '/v1/{name}/location/{location}/prometheus/api/v1/series',
    tags: ['projects'],
    description: 'Lists metadata for metrics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'end?': type('string').describe(
        'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      ),
      'start?': type('string').describe(
        'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
      ),
    }),
  )
  .output(HttpBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentDashboards = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/dashboards',
    tags: ['projects'],
    description:
      'Lists the existing dashboards.This method requires the monitoring.dashboards.list permission on the specified project. For more information, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListDashboardsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentDashboards = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/dashboards',
    tags: ['projects'],
    description:
      'Creates a new custom dashboard. For examples on how you can use this API to create dashboards, see Managing dashboards by API (https://cloud.google.com/monitoring/dashboards/api-dashboard). This method requires the monitoring.dashboards.create permission on the specified project. For more information about permissions, see Cloud Identity and Access Management (https://cloud.google.com/iam).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'columnLayout?': ColumnLayoutSchema,
      'dashboardFilters?': type(DashboardFilterSchema)
        .array()
        .describe('Filters to reduce the amount of data charted based on the filter criteria.'),
      'displayName?': type('string').describe('Required. The mutable, human-readable name.'),
      'etag?': type('string').describe(
        'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
      ),
      'gridLayout?': GridLayoutSchema,
      'labels?': type({ '[string]': 'string' }).describe('Labels applied to the dashboard'),
      'mosaicLayout?': MosaicLayoutSchema,
      'name?': type('string').describe('Identifier. The resource name of the dashboard.'),
      'rowLayout?': RowLayoutSchema,
    }),
  )
  .output(DashboardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentProjects = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/projects',
    tags: ['locations'],
    description:
      'Adds a MonitoredProject with the given project ID to the specified Metrics Scope.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The time when this MonitoredProject was created.',
      ),
      'name?': type('string').describe(
        'Immutable. The resource name of the MonitoredProject. On input, the resource name includes the scoping project ID and monitored project ID. On output, it contains the equivalent project numbers. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}/projects/{MONITORED_PROJECT_ID_OR_NUMBER}',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
