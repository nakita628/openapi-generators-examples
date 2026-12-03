import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiApplication = os.getApiApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiApplication = os.postApiApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiApplicationDeploy = os.postApiApplicationDeploy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiApplicationDeploy = os.deleteApiApplicationDeploy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiApplicationId = os.getApiApplicationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiApplicationId = os.deleteApiApplicationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFilter = os.getApiFilter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFilter = os.postApiFilter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFilterFileId = os.getApiFilterFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFilterId = os.getApiFilterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiFilterId = os.deleteApiFilterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOamType = os.getApiOamType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOamType = os.postApiOamType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPattern = os.getApiPattern.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPattern = os.postApiPattern.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPatternDeploy = os.postApiPatternDeploy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiPatternDeploy = os.deleteApiPatternDeploy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPatternId = os.getApiPatternId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiPatternId = os.deleteApiPatternId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPerfProfile = os.getApiPerfProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPerfProfileResult = os.getApiPerfProfileResult.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPerfProfileResultId = os.getApiPerfProfileResultId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiProvider = os.getApiProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiProviderCapabilities = os.getApiProviderCapabilities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiProviderExtension = os.getApiProviderExtension.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiProviders = os.getApiProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSystemAdapterManage = os.postApiSystemAdapterManage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiSystemAdapterManage = os.deleteApiSystemAdapterManage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSystemAdapterOperation = os.postApiSystemAdapterOperation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSystemAdapters = os.getApiSystemAdapters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSystemKubernetes = os.postApiSystemKubernetes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiSystemKubernetes = os.deleteApiSystemKubernetes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSystemKubernetesContexts = os.postApiSystemKubernetesContexts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSystemKubernetesPing = os.getApiSystemKubernetesPing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSystemMeshsyncGrafana = os.getApiSystemMeshsyncGrafana.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSystemMeshsyncPrometheus = os.getApiSystemMeshsyncPrometheus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSystemSync = os.getApiSystemSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSystemVersion = os.getApiSystemVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiTelemetryMetricsBoardImport = os.postApiTelemetryMetricsBoardImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiTelemetryMetricsBoards = os.postApiTelemetryMetricsBoards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiTelemetryMetricsConfig = os.getApiTelemetryMetricsConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiTelemetryMetricsConfig = os.postApiTelemetryMetricsConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiTelemetryMetricsConfig = os.deleteApiTelemetryMetricsConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiTelemetryMetricsGrafanaBoards = os.getApiTelemetryMetricsGrafanaBoards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiTelemetryMetricsGrafanaBoards = os.postApiTelemetryMetricsGrafanaBoards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiTelemetryMetricsGrafanaConfig = os.getApiTelemetryMetricsGrafanaConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiTelemetryMetricsGrafanaConfig = os.postApiTelemetryMetricsGrafanaConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiTelemetryMetricsGrafanaConfig =
  os.deleteApiTelemetryMetricsGrafanaConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTelemetryMetricsGrafanaPing = os.getApiTelemetryMetricsGrafanaPing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiTelemetryMetricsGrafanaQuery = os.getApiTelemetryMetricsGrafanaQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiTelemetryMetricsGrafanaScan = os.getApiTelemetryMetricsGrafanaScan.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiTelemetryMetricsPing = os.getApiTelemetryMetricsPing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiTelemetryMetricsQuery = os.getApiTelemetryMetricsQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiTelemetryMetricsStaticBoard = os.getApiTelemetryMetricsStaticBoard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUserLogin = os.getApiUserLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUserLogout = os.getApiUserLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUserPerformanceProfiles = os.getApiUserPerformanceProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiUserPerformanceProfiles = os.postApiUserPerformanceProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUserPerformanceProfilesResults = os.getApiUserPerformanceProfilesResults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUserPerformanceProfilesId = os.getApiUserPerformanceProfilesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiUserPerformanceProfilesId = os.deleteApiUserPerformanceProfilesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUserPerformanceProfilesIdResults =
  os.getApiUserPerformanceProfilesIdResults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUserPerformanceProfilesIdRun = os.getApiUserPerformanceProfilesIdRun.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUserPrefs = os.getApiUserPrefs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUserPrefs = os.postApiUserPrefs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUserPrefsPerf = os.getApiUserPrefsPerf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUserPrefsPerf = os.postApiUserPrefsPerf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUserPrefsPerf = os.deleteApiUserPrefsPerf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUserSchedules = os.getApiUserSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUserSchedules = os.postApiUserSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUserSchedulesId = os.getApiUserSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUserSchedulesId = os.deleteApiUserSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUserToken = os.getApiUserToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUserToken = os.postApiUserToken.handler(async ({ input }) => { throw new Error('Not implemented') })
