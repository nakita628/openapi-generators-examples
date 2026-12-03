import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getApiApplication: t.procedure
    .output(Schema.toStandardSchemaV1(ApplicationsAPIResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplication: t.procedure
    .output(Schema.toStandardSchemaV1(MesheryApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationDeploy: t.procedure
    .output(Schema.toStandardSchemaV1(MesheryApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApplicationDeploy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiApplicationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(MesheryApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApplicationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFilter: t.procedure
    .output(Schema.toStandardSchemaV1(FiltersAPIResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFilter: t.procedure.output(Schema.toStandardSchemaV1(MesheryFilterSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFilterFileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MesheryFilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFilterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(MesheryFilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFilterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOamType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOamType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPattern: t.procedure
    .output(Schema.toStandardSchemaV1(PatternsAPIResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPattern: t.procedure
    .output(Schema.toStandardSchemaV1(MesheryPatternSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatternDeploy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiPatternDeploy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPatternId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(MesheryPatternSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatternId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfProfile: t.procedure
    .input(Schema.toStandardSchemaV1(PerformanceTestConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfProfileResult: t.procedure
    .output(Schema.toStandardSchemaV1(PerformanceResultsAPIResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPerfProfileResultId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PerformanceSpecSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProviderCapabilities: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProviderExtension: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProviders: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, ProviderPropertiesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemAdapterManage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.String))
    .output(Schema.toStandardSchemaV1(Schema.Array(AdapterSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSystemAdapterManage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ adapter: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemAdapterOperation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adapter: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          customBody: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          deleteOp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemAdapters: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ adapter: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AdapterSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemKubernetes: t.procedure
    .output(Schema.toStandardSchemaV1(K8SConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSystemKubernetes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSystemKubernetesContexts: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(K8SContextSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemKubernetesPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSystemMeshsyncGrafana: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(ServiceSchema))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemMeshsyncPrometheus: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(ServiceSchema))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemSync: t.procedure.output(Schema.toStandardSchemaV1(PreferenceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSystemVersion: t.procedure.output(Schema.toStandardSchemaV1(VersionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTelemetryMetricsBoardImport: t.procedure
    .output(Schema.toStandardSchemaV1(GrafanaBoardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTelemetryMetricsBoards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(SelectedGrafanaConfigSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTelemetryMetricsConfig: t.procedure
    .output(Schema.toStandardSchemaV1(PrometheusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTelemetryMetricsConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTelemetryMetricsConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTelemetryMetricsGrafanaBoards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardSearch: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GrafanaBoardSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTelemetryMetricsGrafanaBoards: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTelemetryMetricsGrafanaConfig: t.procedure
    .output(Schema.toStandardSchemaV1(GrafanaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTelemetryMetricsGrafanaConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GrafanaConfigParamsSchema))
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
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(ServiceSchema))))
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
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, GrafanaBoardSchema)))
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
    .output(Schema.toStandardSchemaV1(PerformanceProfilesAPIResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserPerformanceProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(PerformanceProfileParametersSchema))
    .output(Schema.toStandardSchemaV1(PerformanceProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserPerformanceProfilesResults: t.procedure
    .output(Schema.toStandardSchemaV1(PerformanceResultsAPIResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserPerformanceProfilesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(PerformanceProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserPerformanceProfilesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserPerformanceProfilesIdResults: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(PerformanceResultsAPIResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserPerformanceProfilesIdRun: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserPrefs: t.procedure.output(Schema.toStandardSchemaV1(PreferenceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserPrefs: t.procedure.output(Schema.toStandardSchemaV1(PreferenceSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserPrefsPerf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PerformanceTestConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserPrefsPerf: t.procedure
    .input(Schema.toStandardSchemaV1(PerformanceTestConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserPrefsPerf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserSchedules: t.procedure
    .output(Schema.toStandardSchemaV1(SchedulesAPIResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserSchedules: t.procedure
    .output(Schema.toStandardSchemaV1(ScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserSchedulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserSchedulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SchedulesAPIResponseSchema))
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
