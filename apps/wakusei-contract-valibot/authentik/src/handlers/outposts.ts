import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOutpostsInstances = os.getOutpostsInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOutpostsInstances = os.postOutpostsInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsInstancesUuid = os.getOutpostsInstancesUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOutpostsInstancesUuid = os.putOutpostsInstancesUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOutpostsInstancesUuid = os.deleteOutpostsInstancesUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchOutpostsInstancesUuid = os.patchOutpostsInstancesUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOutpostsInstancesUuidHealth = os.getOutpostsInstancesUuidHealth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOutpostsInstancesUuidRebuildPermissions =
  os.postOutpostsInstancesUuidRebuildPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsInstancesUuidUsedBy = os.getOutpostsInstancesUuidUsedBy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOutpostsInstancesDefaultSettings = os.getOutpostsInstancesDefaultSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOutpostsLdap = os.getOutpostsLdap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsLdapIdCheckAccess = os.getOutpostsLdapIdCheckAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOutpostsProxy = os.getOutpostsProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsRadius = os.getOutpostsRadius.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsRadiusIdCheckAccess = os.getOutpostsRadiusIdCheckAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOutpostsServiceConnectionsAll = os.getOutpostsServiceConnectionsAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOutpostsServiceConnectionsAllUuid = os.getOutpostsServiceConnectionsAllUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOutpostsServiceConnectionsAllUuid =
  os.deleteOutpostsServiceConnectionsAllUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsServiceConnectionsAllUuidState =
  os.getOutpostsServiceConnectionsAllUuidState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsServiceConnectionsAllUuidUsedBy =
  os.getOutpostsServiceConnectionsAllUuidUsedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsServiceConnectionsAllTypes =
  os.getOutpostsServiceConnectionsAllTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsServiceConnectionsDocker = os.getOutpostsServiceConnectionsDocker.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOutpostsServiceConnectionsDocker = os.postOutpostsServiceConnectionsDocker.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOutpostsServiceConnectionsDockerUuid =
  os.getOutpostsServiceConnectionsDockerUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOutpostsServiceConnectionsDockerUuid =
  os.putOutpostsServiceConnectionsDockerUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOutpostsServiceConnectionsDockerUuid =
  os.deleteOutpostsServiceConnectionsDockerUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOutpostsServiceConnectionsDockerUuid =
  os.patchOutpostsServiceConnectionsDockerUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsServiceConnectionsDockerUuidUsedBy =
  os.getOutpostsServiceConnectionsDockerUuidUsedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsServiceConnectionsKubernetes =
  os.getOutpostsServiceConnectionsKubernetes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOutpostsServiceConnectionsKubernetes =
  os.postOutpostsServiceConnectionsKubernetes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsServiceConnectionsKubernetesUuid =
  os.getOutpostsServiceConnectionsKubernetesUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOutpostsServiceConnectionsKubernetesUuid =
  os.putOutpostsServiceConnectionsKubernetesUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOutpostsServiceConnectionsKubernetesUuid =
  os.deleteOutpostsServiceConnectionsKubernetesUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOutpostsServiceConnectionsKubernetesUuid =
  os.patchOutpostsServiceConnectionsKubernetesUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOutpostsServiceConnectionsKubernetesUuidUsedBy =
  os.getOutpostsServiceConnectionsKubernetesUuidUsedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
