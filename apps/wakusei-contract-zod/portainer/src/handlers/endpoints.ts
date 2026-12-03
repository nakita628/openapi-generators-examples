import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEndpoints = os.getEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEndpoints = os.postEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEndpoints = os.deleteEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEndpointsId = os.getEndpointsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEndpointsId = os.putEndpointsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEndpointsId = os.deleteEndpointsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEndpointsIdAssociation = os.putEndpointsIdAssociation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEndpointsIdDockerV2BrowsePut = os.postEndpointsIdDockerV2BrowsePut.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEndpointsIdDockerhubRegistryId = os.getEndpointsIdDockerhubRegistryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEndpointsIdEdgeJobsJobIDLogs = os.postEndpointsIdEdgeJobsJobIDLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEndpointsIdEdgeStacksStackId = os.getEndpointsIdEdgeStacksStackId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEndpointsIdEdgeStatus = os.getEndpointsIdEdgeStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEndpointsIdForceupdateservice = os.putEndpointsIdForceupdateservice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEndpointsIdKubernetesHelm = os.getEndpointsIdKubernetesHelm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEndpointsIdKubernetesHelm = os.postEndpointsIdKubernetesHelm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEndpointsIdKubernetesHelmRelease = os.getEndpointsIdKubernetesHelmRelease.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEndpointsIdKubernetesHelmRelease =
  os.deleteEndpointsIdKubernetesHelmRelease.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEndpointsIdKubernetesHelmReleaseHistory =
  os.getEndpointsIdKubernetesHelmReleaseHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEndpointsIdKubernetesHelmReleaseRollback =
  os.postEndpointsIdKubernetesHelmReleaseRollback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEndpointsIdRegistries = os.getEndpointsIdRegistries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEndpointsIdRegistriesRegistryId = os.putEndpointsIdRegistriesRegistryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEndpointsIdSettings = os.putEndpointsIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEndpointsIdSnapshot = os.postEndpointsIdSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEndpointsDelete = os.postEndpointsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEndpointsGlobalKey = os.postEndpointsGlobalKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEndpointsRelations = os.putEndpointsRelations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEndpointsSnapshot = os.postEndpointsSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEndpointsSummary = os.getEndpointsSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
