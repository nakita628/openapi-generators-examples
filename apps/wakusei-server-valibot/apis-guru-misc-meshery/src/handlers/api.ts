import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdapterSchema,
  ApplicationsAPIResponseSchema,
  FiltersAPIResponseSchema,
  GrafanaBoardSchema,
  GrafanaConfigParamsSchema,
  GrafanaSchema,
  K8SConfigSchema,
  K8SContextSchema,
  MesheryApplicationSchema,
  MesheryFilterSchema,
  MesheryPatternSchema,
  PatternsAPIResponseSchema,
  PerformanceProfileParametersSchema,
  PerformanceProfileSchema,
  PerformanceProfilesAPIResponseSchema,
  PerformanceResultsAPIResponseSchema,
  PerformanceSpecSchema,
  PerformanceTestConfigSchema,
  PreferenceSchema,
  PrometheusSchema,
  ProviderPropertiesSchema,
  ScheduleSchema,
  SchedulesAPIResponseSchema,
  SelectedGrafanaConfigSchema,
  ServiceSchema,
  VersionSchema,
} from '../components'

export const getApiApplication = os
  .route({
    method: 'GET',
    path: '/api/application/',
    tags: ['ApplicationsAPI'],
    summary: 'Handle GET request for Application Files',
    description: 'Returns requests for all Meshery Applications',
    successDescription: 'Returns all meshery applications',
  })
  .output(ApplicationsAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiApplication = os
  .route({
    method: 'POST',
    path: '/api/application/',
    tags: ['ApplicationsAPI'],
    summary: 'Handle POST request for Application Files',
    description: 'Save attached Meshery Application File',
    successDescription: 'Fetches a single Meshery Application',
  })
  .output(MesheryApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiApplicationDeploy = os
  .route({
    method: 'POST',
    path: '/api/application/deploy',
    tags: ['ApplicationsAPI'],
    summary: 'Handle POST request for Application File Deploy',
    description: 'Deploy an attached application file with the request',
    successDescription: 'Returns the response of the application files',
  })
  .output(MesheryApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiApplicationDeploy = os
  .route({
    method: 'DELETE',
    path: '/api/application/deploy',
    tags: ['ApplicationsAPI'],
    summary: 'Handle DELETE request for Application File Deploy',
    description: 'Delete a deployed application file with the request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiApplicationId = os
  .route({
    method: 'GET',
    path: '/api/application/{id}',
    tags: ['ApplicationsAPI'],
    summary: 'Handle GET request for Meshery Application with the given id',
    description: 'Fetches the list of all applications saved by the current user',
    successDescription: 'Fetches a single Meshery Application',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(MesheryApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiApplicationId = os
  .route({
    method: 'DELETE',
    path: '/api/application/{id}',
    tags: ['ApplicationsAPI'],
    summary: 'Handle Delete for a Meshery Application File',
    description: 'Deletes a meshery application file with ID: id',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFilter = os
  .route({
    method: 'GET',
    path: '/api/filter',
    tags: ['FiltersAPI'],
    summary: 'Handle GET request for all filters',
    description: 'Returns all the Meshery Filters saved by the current user',
    successDescription: 'Returns all meshery filters',
  })
  .output(FiltersAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFilter = os
  .route({
    method: 'POST',
    path: '/api/filter',
    tags: ['FiltersAPI'],
    summary: 'Handle POST requests for Meshery Filters',
    description: 'Used to save/update a Meshery Filter',
    successDescription: 'Returns a single meshery filter',
  })
  .output(MesheryFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFilterFileId = os
  .route({
    method: 'GET',
    path: '/api/filter/file/{id}',
    tags: ['FiltersAPI'],
    summary: 'Handle GET request for filter file with given id',
    description: 'Returns the Meshery Filter file saved by the current user with the given id',
    successDescription: 'Returns a single meshery filter',
  })
  .input(v.object({ id: v.string() }))
  .output(MesheryFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFilterId = os
  .route({
    method: 'GET',
    path: '/api/filter/{id}',
    tags: ['FiltersAPI'],
    summary: 'Handle GET request for a Meshery Filter',
    description: 'Fetches the Meshery Filter with the given id',
    successDescription: 'Returns a single meshery filter',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(MesheryFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiFilterId = os
  .route({
    method: 'DELETE',
    path: '/api/filter/{id}',
    tags: ['FiltersAPI'],
    summary: 'Handle Delete for a Meshery Filter',
    description: 'Deletes a meshery filter with ID: id',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOamType = os
  .route({
    method: 'GET',
    path: '/api/oam/{type}',
    tags: ['PatternsAPI'],
    summary: 'Handles the get requests for the OAM objects',
    description:
      'Getting list of workloads/traits/scopes\n\n{type} being of either trait, scope, workload; registration of adapter capabilities.',
  })
  .input(v.object({ type: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOamType = os
  .route({
    method: 'POST',
    path: '/api/oam/{type}',
    tags: ['PatternsAPI'],
    summary: 'Handles registering OMA objects',
    description:
      'Adding a workload/trait/scope\n\n{type} being of either trait, scope, workload; registration of adapter capabilities.',
  })
  .input(v.object({ type: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPattern = os
  .route({
    method: 'GET',
    path: '/api/pattern',
    tags: ['PatternsAPI'],
    summary: 'Handle GET request for patterns',
    description:
      'Returns the list of all the patterns saved by the current user\nThis will return all the patterns with their details',
    successDescription: 'Returns all meshery patterns',
  })
  .output(PatternsAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPattern = os
  .route({
    method: 'POST',
    path: '/api/pattern',
    tags: ['PatternsAPI'],
    summary: 'Handle POST requests for patterns',
    description: 'Edit/update a meshery pattern',
    successDescription: 'Returns a single meshery pattern',
  })
  .output(MesheryPatternSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatternDeploy = os
  .route({
    method: 'POST',
    path: '/api/pattern/deploy',
    tags: ['PatternsAPI'],
    summary: 'Handle POST request for Pattern Deploy',
    description: 'Deploy an attached pattern with the request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPatternDeploy = os
  .route({
    method: 'DELETE',
    path: '/api/pattern/deploy',
    tags: ['PatternsAPI'],
    summary: 'Handle DELETE request for Pattern Deploy',
    description: 'Delete a deployed pattern with the request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatternId = os
  .route({
    method: 'GET',
    path: '/api/pattern/{id}',
    tags: ['PatternsAPI'],
    summary: 'Handle GET for a Meshery Pattern',
    description: 'Fetches the pattern with the given id',
    successDescription: 'Returns a single meshery pattern',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(MesheryPatternSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPatternId = os
  .route({
    method: 'DELETE',
    path: '/api/pattern/{id}',
    tags: ['PatternsAPI'],
    summary: 'Handle Delete for a Meshery Pattern',
    description: 'Deletes a meshery pattern with ID: id',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfProfile = os
  .route({
    method: 'GET',
    path: '/api/perf/profile',
    tags: ['PerfAPI'],
    summary: 'Handle GET request to run a test',
    description: 'Runs the load test with the given parameters',
  })
  .input(PerformanceTestConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfProfileResult = os
  .route({
    method: 'GET',
    path: '/api/perf/profile/result',
    tags: ['PerfAPI'],
    summary: 'Handles GET requests for perf results',
    description: 'Returns pages of all the perf results from Remote Provider',
    successDescription: 'Returns all performance results',
  })
  .output(PerformanceResultsAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPerfProfileResultId = os
  .route({
    method: 'GET',
    path: '/api/perf/profile/result/{id}',
    tags: ['PerfAPI'],
    summary: 'Handles GET requests for perf result',
    description: 'Returns an individual result from provider',
    successDescription: 'Returns Single test result',
  })
  .input(v.object({ id: v.string() }))
  .output(PerformanceSpecSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProvider = os
  .route({
    method: 'GET',
    path: '/api/provider',
    tags: ['ProvidersAPI'],
    summary: 'Handle GET request for the choice of provider',
    description: 'Update the choice of provider in system',
  })
  .input(v.object({ provider: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProviderCapabilities = os
  .route({
    method: 'GET',
    path: '/api/provider/capabilities',
    tags: ['ProvidersAPI'],
    summary: 'Handle GET requests for Provider',
    description: 'Returns the capabilities.json for the provider',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProviderExtension = os
  .route({
    method: 'GET',
    path: '/api/provider/extension',
    tags: ['ProvidersAPI'],
    summary: 'Handle GET request for React Components',
    description: 'handles the requests to serve react components from the provider package',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProviders = os
  .route({
    method: 'GET',
    path: '/api/providers',
    tags: ['ProvidersAPI'],
    summary: 'Handle GET request for list of providers',
    description: 'Returns the available list of providers',
    successDescription: 'Returns a list of available providers',
  })
  .output(v.record(v.string(), ProviderPropertiesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSystemAdapterManage = os
  .route({
    method: 'POST',
    path: '/api/system/adapter/manage',
    tags: ['SystemAPI'],
    summary: 'Handle POST requests to persist adapter config',
    description: 'Used to persist adapter config',
    successDescription: 'Returns all the meshery adapters',
  })
  .input(v.string())
  .output(v.array(AdapterSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSystemAdapterManage = os
  .route({
    method: 'DELETE',
    path: '/api/system/adapter/manage',
    tags: ['SystemAPI'],
    summary: 'Handle DELETE requests to delete adapter config',
    description: 'Used to delete adapter configuration',
  })
  .input(v.object({ adapter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSystemAdapterOperation = os
  .route({
    method: 'POST',
    path: '/api/system/adapter/operation',
    tags: ['SystemAPI'],
    summary: 'Handle POST requests for Adapter Operations',
    description: 'Used to send operations to the adapters',
  })
  .input(
    v.object({
      adapter: v.optional(v.string()),
      query: v.optional(v.string()),
      customBody: v.optional(v.string()),
      namespace: v.optional(v.string()),
      deleteOp: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemAdapters = os
  .route({
    method: 'GET',
    path: '/api/system/adapters',
    tags: ['SystemAPI'],
    summary: 'Handle GET request for adapters',
    description: 'Fetches and returns all the adapters and ping adapters',
    successDescription: 'Return all the adapters',
  })
  .input(v.object({ adapter: v.optional(v.string()) }))
  .output(v.array(AdapterSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSystemKubernetes = os
  .route({
    method: 'POST',
    path: '/api/system/kubernetes',
    tags: ['SystemAPI'],
    summary: 'Handle POST request for Kubernetes Config',
    description: 'Used to add kubernetes config to System',
    successDescription: 'Returns saved kubernetes config',
  })
  .output(K8SConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSystemKubernetes = os
  .route({
    method: 'DELETE',
    path: '/api/system/kubernetes',
    tags: ['SystemAPI'],
    summary: 'Handle DELETE request for Kubernetes Config',
    description: 'Used to delete kubernetes config to System',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSystemKubernetesContexts = os
  .route({
    method: 'POST',
    path: '/api/system/kubernetes/contexts',
    tags: ['SystemAPI'],
    summary: 'Handle POST requests for Kubernetes Context list',
    description: 'Returns the context list for a given k8s config',
    successDescription: 'Returns kubernetes context list',
  })
  .output(v.array(K8SContextSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemKubernetesPing = os
  .route({
    method: 'GET',
    path: '/api/system/kubernetes/ping',
    tags: ['SystemAPI'],
    summary: 'Handle GET request for Kubernetes ping',
    description: 'Fetches server version to simulate ping',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemMeshsyncGrafana = os
  .route({
    method: 'GET',
    path: '/api/system/meshsync/grafana',
    tags: ['SystemAPI'],
    summary: 'Handle GET request for mesh-sync grafana',
    description: 'Fetches Prometheus and Grafana',
    successDescription: 'Returns a map for v1 services',
  })
  .output(v.record(v.string(), v.array(ServiceSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemMeshsyncPrometheus = os
  .route({
    method: 'GET',
    path: '/api/system/meshsync/prometheus',
    tags: ['SystemAPI'],
    summary: 'Handle GET request for fetching prometheus',
    description: 'Fetches Prometheus',
    successDescription: 'Returns a map for v1 services',
  })
  .output(v.record(v.string(), v.array(ServiceSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemSync = os
  .route({
    method: 'GET',
    path: '/api/system/sync',
    tags: ['SystemAPI'],
    summary: 'Handle GET request for config sync',
    description: 'Used to send session data to the UI for initial sync',
    successDescription: 'Returns User Load Test Preferencee',
  })
  .output(PreferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemVersion = os
  .route({
    method: 'GET',
    path: '/api/system/version',
    tags: ['SystemAPI'],
    summary: 'Handle GET request for system/server version',
    description: 'Returns the running Meshery version',
    successDescription: 'Returns Meshery version',
  })
  .output(VersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTelemetryMetricsBoardImport = os
  .route({
    method: 'POST',
    path: '/api/telemetry/metrics/board_import',
    tags: ['PrometheusAPI'],
    summary: 'Handle POST request for Prometheus board import',
    description: 'Used for importing Grafana board for Prometheus',
    successDescription: 'Response for prometheus board import',
  })
  .output(GrafanaBoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTelemetryMetricsBoards = os
  .route({
    method: 'POST',
    path: '/api/telemetry/metrics/boards',
    tags: ['PrometheusAPI'],
    summary: 'Handle POST request for Prometheus board',
    description: 'Used to persist selected board and panels',
  })
  .input(v.array(SelectedGrafanaConfigSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTelemetryMetricsConfig = os
  .route({
    method: 'GET',
    path: '/api/telemetry/metrics/config',
    tags: ['PrometheusAPI'],
    summary: 'Handle GET for Prometheus configuration',
    description: 'Used for fetching Prometheus configuration',
    successDescription: 'Returns prometheus configuration',
  })
  .output(PrometheusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTelemetryMetricsConfig = os
  .route({
    method: 'POST',
    path: '/api/telemetry/metrics/config',
    tags: ['PrometheusAPI'],
    summary: 'Handle POST for Prometheus configuration',
    description: 'Used for persisting Prometheus configuration',
  })
  .input(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTelemetryMetricsConfig = os
  .route({
    method: 'DELETE',
    path: '/api/telemetry/metrics/config',
    tags: ['PrometheusAPI'],
    summary: 'Handle DELETE for Prometheus configuration',
    description: 'Used for deleting Prometheus configuration',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTelemetryMetricsGrafanaBoards = os
  .route({
    method: 'GET',
    path: '/api/telemetry/metrics/grafana/boards',
    tags: ['GrafanaAPI'],
    summary: 'Handle GET request for Grafana boards',
    description: 'Used for fetching Grafana boards and panels',
    successDescription: 'Returns Grafana boards and panels',
  })
  .input(v.object({ dashboardSearch: v.optional(v.string()) }))
  .output(v.array(GrafanaBoardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTelemetryMetricsGrafanaBoards = os
  .route({
    method: 'POST',
    path: '/api/telemetry/metrics/grafana/boards',
    tags: ['GrafanaAPI'],
    summary: 'Handle POST request for Grafana boards',
    description: 'Used for persist Grafana boards and panel selections',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTelemetryMetricsGrafanaConfig = os
  .route({
    method: 'GET',
    path: '/api/telemetry/metrics/grafana/config',
    tags: ['GrafanaAPI'],
    summary: 'Handle GET request for Grafana configuration',
    description: 'Used for fetching Grafana configuration',
    successDescription: 'Returns Grafana configs',
  })
  .output(GrafanaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTelemetryMetricsGrafanaConfig = os
  .route({
    method: 'POST',
    path: '/api/telemetry/metrics/grafana/config',
    tags: ['GrafanaAPI'],
    summary: 'Handle POST request for Grafana configuration',
    description: 'Used for persisting Grafana configuration',
  })
  .input(GrafanaConfigParamsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTelemetryMetricsGrafanaConfig = os
  .route({
    method: 'DELETE',
    path: '/api/telemetry/metrics/grafana/config',
    tags: ['GrafanaAPI'],
    summary: 'Handle DELETE request for Grafana configuration',
    description: 'Used for Delete Grafana configuration',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTelemetryMetricsGrafanaPing = os
  .route({
    method: 'GET',
    path: '/api/telemetry/metrics/grafana/ping',
    tags: ['GrafanaAPI'],
    summary: 'Handle GET request for Grafana ping',
    description: 'Used to initiate a Grafana ping',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTelemetryMetricsGrafanaQuery = os
  .route({
    method: 'GET',
    path: '/api/telemetry/metrics/grafana/query',
    tags: ['GrafanaAPI'],
    summary: 'Handle GET request for Grafana queries',
    description: 'Used for handling Grafana queries',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTelemetryMetricsGrafanaScan = os
  .route({
    method: 'GET',
    path: '/api/telemetry/metrics/grafana/scan',
    tags: ['GrafanaAPI'],
    summary: 'Handle GET request for Grafana',
    description: 'Fetches and returns Grafana',
    successDescription: 'Returns a map for v1 services',
  })
  .output(v.record(v.string(), v.array(ServiceSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTelemetryMetricsPing = os
  .route({
    method: 'GET',
    path: '/api/telemetry/metrics/ping',
    tags: ['PrometheusAPI'],
    summary: 'Handle GET request for Prometheus Ping',
    description: 'Used to ping prometheus',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTelemetryMetricsQuery = os
  .route({
    method: 'GET',
    path: '/api/telemetry/metrics/query',
    tags: ['PrometheusAPI'],
    summary: 'Handle GET request for Prometheus Query',
    description: 'Used to prometheus queries',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTelemetryMetricsStaticBoard = os
  .route({
    method: 'GET',
    path: '/api/telemetry/metrics/static-board',
    tags: ['PrometheusAPI'],
    summary: 'Handle GET request for Prometheus static board',
    description: 'Used to fetch the static board',
    successDescription: 'Returns Prometheus static board',
  })
  .output(v.record(v.string(), GrafanaBoardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserLogin = os
  .route({
    method: 'GET',
    path: '/api/user/login',
    tags: ['UserAPI'],
    summary: 'Handlers GET request for User login',
    description: 'Redirects user for auth or issues session',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserLogout = os
  .route({
    method: 'GET',
    path: '/api/user/logout',
    tags: ['UserAPI'],
    summary: 'Handlers GET request for User logout',
    description: 'Redirects user for auth or issues session',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserPerformanceProfiles = os
  .route({
    method: 'GET',
    path: '/api/user/performance/profiles',
    tags: ['PerformanceAPI'],
    summary: 'Handle GET requests for performance profiles',
    description: 'Returns the list of all the performance profiles saved by the current user',
    successDescription: 'Returns all the performance profiles',
  })
  .output(PerformanceProfilesAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserPerformanceProfiles = os
  .route({
    method: 'POST',
    path: '/api/user/performance/profiles',
    tags: ['PerformanceAPI'],
    summary: 'Handle POST requests for saving performance profile',
    description: "Save performance profile using the current provider's persistence mechanism",
    successDescription: 'Returns a single performance profile',
  })
  .input(PerformanceProfileParametersSchema)
  .output(PerformanceProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserPerformanceProfilesResults = os
  .route({
    method: 'GET',
    path: '/api/user/performance/profiles/results',
    tags: ['PerformanceAPI'],
    summary: 'Handles GET requests for performance results',
    description: 'Returns pages of all the performance results from Remote Provider',
    successDescription: 'Returns all performance results',
  })
  .output(PerformanceResultsAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserPerformanceProfilesId = os
  .route({
    method: 'GET',
    path: '/api/user/performance/profiles/{id}',
    tags: ['PerformanceAPI'],
    summary: 'Handle GET requests for performance results of a profile',
    description: 'Returns single performance profile with the given id',
    successDescription: 'Returns a single performance profile',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PerformanceProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserPerformanceProfilesId = os
  .route({
    method: 'DELETE',
    path: '/api/user/performance/profiles/{id}',
    tags: ['PerformanceAPI'],
    summary: 'Handle Delete requests for performance profiles',
    description: 'Deletes a performance profile with the given id',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserPerformanceProfilesIdResults = os
  .route({
    method: 'GET',
    path: '/api/user/performance/profiles/{id}/results',
    tags: ['PerformanceAPI'],
    summary: 'Handle GET request for results of a profile',
    description: 'Fetchs pages of results from Remote Provider for the given id',
    successDescription: 'Returns all performance results',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PerformanceResultsAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserPerformanceProfilesIdRun = os
  .route({
    method: 'GET',
    path: '/api/user/performance/profiles/{id}/run',
    tags: ['PerformanceAPI'],
    summary: 'Handle GET request to run a performance test',
    description: 'Runs the load test with the given parameters',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserPrefs = os
  .route({
    method: 'GET',
    path: '/api/user/prefs',
    tags: ['UserAPI'],
    summary: 'Handle GET for User Load Test Preferences',
    description: 'Returns User Load Test Preferences',
    successDescription: 'Returns User Load Test Preferencee',
  })
  .output(PreferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserPrefs = os
  .route({
    method: 'POST',
    path: '/api/user/prefs',
    tags: ['UserAPI'],
    summary: 'Handle GET for User Load Test Preferences',
    description: 'Updates User Load Test Preferences',
    successDescription: 'Returns User Load Test Preferencee',
  })
  .output(PreferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserPrefsPerf = os
  .route({
    method: 'GET',
    path: '/api/user/prefs/perf',
    tags: ['UserAPI'],
    summary: 'Handle GET request for load test preferences',
    description: 'Used for fetching load test preferences',
    successDescription: 'Returns load test preferences',
  })
  .input(
    v.object({
      uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PerformanceTestConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserPrefsPerf = os
  .route({
    method: 'POST',
    path: '/api/user/prefs/perf',
    tags: ['UserAPI'],
    summary: 'Handle POST request for load test preferences',
    description: 'Used for persisting load test preferences',
  })
  .input(PerformanceTestConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserPrefsPerf = os
  .route({
    method: 'DELETE',
    path: '/api/user/prefs/perf',
    tags: ['UserAPI'],
    summary: 'Handle DELETE request for load test preferences',
    description: 'Used for deleting load test preferences',
  })
  .input(
    v.object({
      uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserSchedules = os
  .route({
    method: 'GET',
    path: '/api/user/schedules',
    tags: ['SchedulesAPI'],
    summary: 'Handle GET reqeuest for Schedules',
    description: 'Returns the list of all the schedules saved by the current user',
    successDescription: 'Returns List of saved schedules',
  })
  .output(SchedulesAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserSchedules = os
  .route({
    method: 'POST',
    path: '/api/user/schedules',
    tags: ['SchedulesAPI'],
    summary: 'Handle POST reqeuest for Schedules',
    description: "Save schedule using the current provider's persistence mechanism",
    successDescription: 'Returns a single schedules',
  })
  .output(ScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserSchedulesId = os
  .route({
    method: 'GET',
    path: '/api/user/schedules/{id}',
    tags: ['SchedulesAPI'],
    summary: 'Handle GET reqeuest for Schedules',
    description: 'Fetches and returns the schedule with the given id',
    successDescription: 'Returns a single schedules',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserSchedulesId = os
  .route({
    method: 'DELETE',
    path: '/api/user/schedules/{id}',
    tags: ['SchedulesAPI'],
    summary: 'Handle DELETE reqeuest for Schedules',
    description: 'Deletes a schedule with the given id',
    successDescription: 'Returns List of saved schedules',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SchedulesAPIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserToken = os
  .route({
    method: 'GET',
    path: '/api/user/token',
    tags: ['UserAPI'],
    summary: 'Handle GET request for tokens',
    description: 'Returns token from the actual provider in a file\nresposese:\n200:',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserToken = os
  .route({
    method: 'POST',
    path: '/api/user/token',
    tags: ['UserAPI'],
    summary: 'Handle POST request for tokens',
    description: 'Receives token from the actual provider\nresposese:\n200:',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
