import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      monitoredResourceContainer: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      validateOnly: z.stringbool().exactOptional(),
      columnLayout: ColumnLayoutSchema.exactOptional(),
      dashboardFilters: z
        .array(DashboardFilterSchema)
        .meta({
          description: 'Filters to reduce the amount of data charted based on the filter criteria.',
        })
        .exactOptional(),
      displayName: z
        .string()
        .meta({ description: 'Required. The mutable, human-readable name.' })
        .exactOptional(),
      etag: z
        .string()
        .meta({
          description:
            'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
        })
        .exactOptional(),
      gridLayout: GridLayoutSchema.exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({ description: 'Labels applied to the dashboard' })
        .exactOptional(),
      mosaicLayout: MosaicLayoutSchema.exactOptional(),
      rowLayout: RowLayoutSchema.exactOptional(),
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
    z.object({
      name: z.string(),
      location: z.string(),
      label: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      end: z.string().exactOptional(),
      match: z.string().exactOptional(),
      start: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      location: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      end: z
        .string()
        .meta({
          description:
            'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        })
        .exactOptional(),
      match: z
        .string()
        .meta({
          description:
            'A list of matchers encoded in the Prometheus label matcher format to constrain the values to series that satisfy them.',
        })
        .exactOptional(),
      start: z
        .string()
        .meta({
          description:
            'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        })
        .exactOptional(),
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
    z.object({
      name: z.string(),
      location: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      metric: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      location: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      query: z
        .string()
        .meta({
          description:
            'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
        })
        .exactOptional(),
      time: z
        .string()
        .meta({
          description:
            'The single point in time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        })
        .exactOptional(),
      timeout: z
        .string()
        .meta({
          description:
            'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
        })
        .exactOptional(),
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
    z.object({
      name: z.string(),
      location: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      end: z
        .string()
        .meta({
          description:
            'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        })
        .exactOptional(),
      query: z
        .string()
        .meta({
          description:
            'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
        })
        .exactOptional(),
      start: z
        .string()
        .meta({
          description:
            'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        })
        .exactOptional(),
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
    z.object({
      name: z.string(),
      location: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      end: z
        .string()
        .meta({
          description:
            'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        })
        .exactOptional(),
      query: z
        .string()
        .meta({
          description:
            'A PromQL query string. Query lanauge documentation: https://prometheus.io/docs/prometheus/latest/querying/basics/.',
        })
        .exactOptional(),
      start: z
        .string()
        .meta({
          description:
            'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        })
        .exactOptional(),
      step: z
        .string()
        .meta({
          description:
            'The resolution of query result. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
        })
        .exactOptional(),
      timeout: z
        .string()
        .meta({
          description:
            'An upper bound timeout for the query. Either a Prometheus duration string (https://prometheus.io/docs/prometheus/latest/querying/basics/#time-durations) or floating point seconds. This non-standard encoding must be used for compatibility with the open source API. Clients may still implement timeouts at the connection level while ignoring this field.',
        })
        .exactOptional(),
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
    z.object({
      name: z.string(),
      location: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      end: z
        .string()
        .meta({
          description:
            'The end time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        })
        .exactOptional(),
      start: z
        .string()
        .meta({
          description:
            'The start time to evaluate the query for. Either floating point UNIX seconds or RFC3339 formatted timestamp.',
        })
        .exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      validateOnly: z.stringbool().exactOptional(),
      columnLayout: ColumnLayoutSchema.exactOptional(),
      dashboardFilters: z
        .array(DashboardFilterSchema)
        .meta({
          description: 'Filters to reduce the amount of data charted based on the filter criteria.',
        })
        .exactOptional(),
      displayName: z
        .string()
        .meta({ description: 'Required. The mutable, human-readable name.' })
        .exactOptional(),
      etag: z
        .string()
        .meta({
          description:
            'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. An etag is returned in the response to GetDashboard, and users are expected to put that etag in the request to UpdateDashboard to ensure that their change will be applied to the same version of the Dashboard configuration. The field should not be passed during dashboard creation.',
        })
        .exactOptional(),
      gridLayout: GridLayoutSchema.exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({ description: 'Labels applied to the dashboard' })
        .exactOptional(),
      mosaicLayout: MosaicLayoutSchema.exactOptional(),
      name: z
        .string()
        .meta({ description: 'Identifier. The resource name of the dashboard.' })
        .exactOptional(),
      rowLayout: RowLayoutSchema.exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      createTime: z
        .string()
        .meta({
          description: 'Output only. The time when this MonitoredProject was created.',
          readOnly: true,
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Immutable. The resource name of the MonitoredProject. On input, the resource name includes the scoping project ID and monitored project ID. On output, it contains the equivalent project numbers. Example: locations/global/metricsScopes/{SCOPING_PROJECT_ID_OR_NUMBER}/projects/{MONITORED_PROJECT_ID_OR_NUMBER}',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
