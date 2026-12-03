import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServices = os.getServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServices = os.postServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesServiceId = os.getServicesServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteServicesServiceId = os.deleteServicesServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchServicesServiceId = os.patchServicesServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServicesServiceIdCachePurge = os.postServicesServiceIdCachePurge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesServiceIdDeploys = os.getServicesServiceIdDeploys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServicesServiceIdDeploys = os.postServicesServiceIdDeploys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesServiceIdDeploysDeployId = os.getServicesServiceIdDeploysDeployId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServicesServiceIdDeploysDeployIdCancel =
  os.postServicesServiceIdDeploysDeployIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServicesServiceIdRollback = os.postServicesServiceIdRollback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesServiceIdEnvVars = os.getServicesServiceIdEnvVars.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putServicesServiceIdEnvVars = os.putServicesServiceIdEnvVars.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesServiceIdEnvVarsEnvVarKey = os.getServicesServiceIdEnvVarsEnvVarKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putServicesServiceIdEnvVarsEnvVarKey = os.putServicesServiceIdEnvVarsEnvVarKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteServicesServiceIdEnvVarsEnvVarKey =
  os.deleteServicesServiceIdEnvVarsEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesServiceIdSecretFiles = os.getServicesServiceIdSecretFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putServicesServiceIdSecretFiles = os.putServicesServiceIdSecretFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesServiceIdSecretFilesEnvVarKey =
  os.getServicesServiceIdSecretFilesEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServicesServiceIdSecretFilesEnvVarKey =
  os.putServicesServiceIdSecretFilesEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteServicesServiceIdSecretFilesEnvVarKey =
  os.deleteServicesServiceIdSecretFilesEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesServiceIdEvents = os.getServicesServiceIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesServiceIdHeaders = os.getServicesServiceIdHeaders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServicesServiceIdHeaders = os.postServicesServiceIdHeaders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putServicesServiceIdHeaders = os.putServicesServiceIdHeaders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteServicesServiceIdHeadersHeaderId =
  os.deleteServicesServiceIdHeadersHeaderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesServiceIdRoutes = os.getServicesServiceIdRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServicesServiceIdRoutes = os.postServicesServiceIdRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putServicesServiceIdRoutes = os.putServicesServiceIdRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteServicesServiceIdRoutesRouteId = os.deleteServicesServiceIdRoutesRouteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchServicesServiceIdRoutesRouteId = os.patchServicesServiceIdRoutesRouteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesServiceIdCustomDomains = os.getServicesServiceIdCustomDomains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServicesServiceIdCustomDomains = os.postServicesServiceIdCustomDomains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesServiceIdCustomDomainsCustomDomainNameOrID =
  os.getServicesServiceIdCustomDomainsCustomDomainNameOrID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteServicesServiceIdCustomDomainsCustomDomainNameOrID =
  os.deleteServicesServiceIdCustomDomainsCustomDomainNameOrID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServicesServiceIdCustomDomainsCustomDomainNameOrIDVerify =
  os.postServicesServiceIdCustomDomainsCustomDomainNameOrIDVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServicesServiceIdSuspend = os.postServicesServiceIdSuspend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServicesServiceIdResume = os.postServicesServiceIdResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServicesServiceIdRestart = os.postServicesServiceIdRestart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServicesServiceIdScale = os.postServicesServiceIdScale.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putServicesServiceIdAutoscaling = os.putServicesServiceIdAutoscaling.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteServicesServiceIdAutoscaling = os.deleteServicesServiceIdAutoscaling.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServicesServiceIdPreview = os.postServicesServiceIdPreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesServiceIdJobs = os.getServicesServiceIdJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServicesServiceIdJobs = os.postServicesServiceIdJobs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesServiceIdJobsJobId = os.getServicesServiceIdJobsJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postServicesServiceIdJobsJobIdCancel = os.postServicesServiceIdJobsJobIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesServiceIdInstances = os.getServicesServiceIdInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServicesServiceIdOutboundIps = os.getServicesServiceIdOutboundIps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
