import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProject: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          monitoredResourceContainer: v.string(),
        }),
      ),
    )
    .output(ListMetricsScopesByMonitoredProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(DashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        validateOnly: v.optional(v.boolean()),
        columnLayout: v.optional(
          v.pipe(
            ColumnLayoutSchema,
            v.description(
              'The content is divided into equally spaced columns and the widgets are arranged vertically.',
            ),
          ),
        ),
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
        gridLayout: v.optional(
          v.pipe(
            GridLayoutSchema,
            v.description(
              'Content is arranged with a basic layout that re-flows a simple list of informational elements like widgets or tiles.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Labels applied to the dashboard'),
          ),
        ),
        mosaicLayout: v.optional(
          v.pipe(
            MosaicLayoutSchema,
            v.description(
              'The content is arranged as a grid of tiles, with each content widget occupying one or more grid blocks.',
            ),
          ),
        ),
        rowLayout: v.optional(
          v.pipe(
            RowLayoutSchema,
            v.description(
              'The content is divided into equally spaced rows and the widgets are arranged horizontally.',
            ),
          ),
        ),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocationLocationPrometheusApiV1LabelLabelValues: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        location: v.string(),
        label: v.string(),
        end: v.optional(v.string()),
        match: v.optional(v.string()),
        start: v.optional(v.string()),
      }),
    )
    .output(HttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1Labels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        location: v.string(),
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
    .output(HttpBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocationLocationPrometheusApiV1Metadata: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        location: v.string(),
        limit: v.optional(v.string()),
        metric: v.optional(v.string()),
      }),
    )
    .output(HttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1Query: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        location: v.string(),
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
    .output(HttpBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1QueryExemplars: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        location: v.string(),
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
    .output(HttpBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1QueryRange: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        location: v.string(),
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
    .output(HttpBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLocationLocationPrometheusApiV1Series: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        location: v.string(),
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
    .output(HttpBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDashboards: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListDashboardsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDashboards: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        validateOnly: v.optional(v.boolean()),
        columnLayout: v.optional(
          v.pipe(
            ColumnLayoutSchema,
            v.description(
              'The content is divided into equally spaced columns and the widgets are arranged vertically.',
            ),
          ),
        ),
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
        gridLayout: v.optional(
          v.pipe(
            GridLayoutSchema,
            v.description(
              'Content is arranged with a basic layout that re-flows a simple list of informational elements like widgets or tiles.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Labels applied to the dashboard'),
          ),
        ),
        mosaicLayout: v.optional(
          v.pipe(
            MosaicLayoutSchema,
            v.description(
              'The content is arranged as a grid of tiles, with each content widget occupying one or more grid blocks.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Identifier. The resource name of the dashboard.')),
        ),
        rowLayout: v.optional(
          v.pipe(
            RowLayoutSchema,
            v.description(
              'The content is divided into equally spaced rows and the widgets are arranged horizontally.',
            ),
          ),
        ),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentProjects: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
