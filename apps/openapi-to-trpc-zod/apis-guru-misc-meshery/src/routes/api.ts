import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiApplication: t.procedure.output(ApplicationsAPIResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiApplication: t.procedure.output(MesheryApplicationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiApplicationDeploy: t.procedure.output(MesheryApplicationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiApplicationDeploy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiApplicationId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(MesheryApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApplicationId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFilter: t.procedure.output(FiltersAPIResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFilter: t.procedure.output(MesheryFilterSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFilterFileId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MesheryFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFilterId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(MesheryFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFilterId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOamType: t.procedure.input(z.object({ type: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiOamType: t.procedure.input(z.object({ type: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPattern: t.procedure.output(PatternsAPIResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPattern: t.procedure.output(MesheryPatternSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPatternDeploy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiPatternDeploy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPatternId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(MesheryPatternSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatternId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPerfProfile: t.procedure.input(PerformanceTestConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPerfProfileResult: t.procedure.output(PerformanceResultsAPIResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPerfProfileResultId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PerformanceSpecSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProvider: t.procedure
    .input(z.object({ provider: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProviderCapabilities: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProviderExtension: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProviders: t.procedure.output(z.record(z.string(), ProviderPropertiesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSystemAdapterManage: t.procedure
    .input(z.string())
    .output(z.array(AdapterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSystemAdapterManage: t.procedure
    .input(z.object({ adapter: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemAdapterOperation: t.procedure
    .input(
      z.object({
        adapter: z.string().exactOptional(),
        query: z.string().exactOptional(),
        customBody: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        deleteOp: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemAdapters: t.procedure
    .input(z.object({ adapter: z.string().exactOptional() }))
    .output(z.array(AdapterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemKubernetes: t.procedure.output(K8SConfigSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiSystemKubernetes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSystemKubernetesContexts: t.procedure.output(z.array(K8SContextSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSystemKubernetesPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSystemMeshsyncGrafana: t.procedure
    .output(z.record(z.string(), z.array(ServiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemMeshsyncPrometheus: t.procedure
    .output(z.record(z.string(), z.array(ServiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemSync: t.procedure.output(PreferenceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSystemVersion: t.procedure.output(VersionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTelemetryMetricsBoardImport: t.procedure.output(GrafanaBoardSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTelemetryMetricsBoards: t.procedure
    .input(z.array(SelectedGrafanaConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTelemetryMetricsConfig: t.procedure.output(PrometheusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTelemetryMetricsConfig: t.procedure.input(z.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiTelemetryMetricsConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTelemetryMetricsGrafanaBoards: t.procedure
    .input(z.object({ dashboardSearch: z.string().exactOptional() }))
    .output(z.array(GrafanaBoardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTelemetryMetricsGrafanaBoards: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTelemetryMetricsGrafanaConfig: t.procedure.output(GrafanaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTelemetryMetricsGrafanaConfig: t.procedure
    .input(GrafanaConfigParamsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTelemetryMetricsGrafanaConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTelemetryMetricsGrafanaPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTelemetryMetricsGrafanaQuery: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTelemetryMetricsGrafanaScan: t.procedure
    .output(z.record(z.string(), z.array(ServiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTelemetryMetricsPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTelemetryMetricsQuery: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTelemetryMetricsStaticBoard: t.procedure
    .output(z.record(z.string(), GrafanaBoardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserLogin: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserLogout: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserPerformanceProfiles: t.procedure
    .output(PerformanceProfilesAPIResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserPerformanceProfiles: t.procedure
    .input(PerformanceProfileParametersSchema)
    .output(PerformanceProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserPerformanceProfilesResults: t.procedure
    .output(PerformanceResultsAPIResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserPerformanceProfilesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(PerformanceProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserPerformanceProfilesId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserPerformanceProfilesIdResults: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(PerformanceResultsAPIResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserPerformanceProfilesIdRun: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserPrefs: t.procedure.output(PreferenceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserPrefs: t.procedure.output(PreferenceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserPrefsPerf: t.procedure
    .input(z.object({ uuid: z.uuid().exactOptional() }))
    .output(PerformanceTestConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserPrefsPerf: t.procedure.input(PerformanceTestConfigSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUserPrefsPerf: t.procedure
    .input(z.object({ uuid: z.uuid().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserSchedules: t.procedure.output(SchedulesAPIResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserSchedules: t.procedure.output(ScheduleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserSchedulesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserSchedulesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SchedulesAPIResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserToken: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
