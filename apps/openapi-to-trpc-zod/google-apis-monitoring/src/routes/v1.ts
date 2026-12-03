import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProject: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        monitoredResourceContainer: z.string().exactOptional(),
      }),
    )
    .output(ListMetricsScopesByMonitoredProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(DashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        validateOnly: z.boolean().exactOptional(),
        columnLayout: ColumnLayoutSchema.meta({
          description:
            'The content is divided into equally spaced columns and the widgets are arranged vertically.',
        }).exactOptional(),
        dashboardFilters: z
          .array(DashboardFilterSchema)
          .meta({
            description:
              'Filters to reduce the amount of data charted based on the filter criteria.',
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
        gridLayout: GridLayoutSchema.meta({
          description:
            'Content is arranged with a basic layout that re-flows a simple list of informational elements like widgets or tiles.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Labels applied to the dashboard' })
          .exactOptional(),
        mosaicLayout: MosaicLayoutSchema.meta({
          description:
            'The content is arranged as a grid of tiles, with each content widget occupying one or more grid blocks.',
        }).exactOptional(),
        rowLayout: RowLayoutSchema.meta({
          description:
            'The content is divided into equally spaced rows and the widgets are arranged horizontally.',
        }).exactOptional(),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocationLocationPrometheusApiV1LabelLabelValues: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        location: z.string(),
        label: z.string(),
        end: z.string().exactOptional(),
        match: z.string().exactOptional(),
        start: z.string().exactOptional(),
      }),
    )
    .output(HttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1Labels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        location: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocationLocationPrometheusApiV1Metadata: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        location: z.string(),
        limit: z.string().exactOptional(),
        metric: z.string().exactOptional(),
      }),
    )
    .output(HttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1Query: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        location: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1QueryExemplars: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        location: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1QueryRange: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        location: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1Series: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        location: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDashboards: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListDashboardsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDashboards: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        validateOnly: z.boolean().exactOptional(),
        columnLayout: ColumnLayoutSchema.meta({
          description:
            'The content is divided into equally spaced columns and the widgets are arranged vertically.',
        }).exactOptional(),
        dashboardFilters: z
          .array(DashboardFilterSchema)
          .meta({
            description:
              'Filters to reduce the amount of data charted based on the filter criteria.',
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
        gridLayout: GridLayoutSchema.meta({
          description:
            'Content is arranged with a basic layout that re-flows a simple list of informational elements like widgets or tiles.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Labels applied to the dashboard' })
          .exactOptional(),
        mosaicLayout: MosaicLayoutSchema.meta({
          description:
            'The content is arranged as a grid of tiles, with each content widget occupying one or more grid blocks.',
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Identifier. The resource name of the dashboard.' })
          .exactOptional(),
        rowLayout: RowLayoutSchema.meta({
          description:
            'The content is divided into equally spaced rows and the widgets are arranged horizontally.',
        }).exactOptional(),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentProjects: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
