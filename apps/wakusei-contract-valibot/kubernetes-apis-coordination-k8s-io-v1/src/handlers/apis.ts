import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApisCoordinationK8sIoV1 = os.getApisCoordinationK8sIoV1.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApisCoordinationK8sIoV1Leases = os.getApisCoordinationK8sIoV1Leases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApisCoordinationK8sIoV1NamespacesNamespaceLeases =
  os.getApisCoordinationK8sIoV1NamespacesNamespaceLeases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApisCoordinationK8sIoV1NamespacesNamespaceLeases =
  os.postApisCoordinationK8sIoV1NamespacesNamespaceLeases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApisCoordinationK8sIoV1NamespacesNamespaceLeases =
  os.deleteApisCoordinationK8sIoV1NamespacesNamespaceLeases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisCoordinationK8sIoV1NamespacesNamespaceLeasesName =
  os.getApisCoordinationK8sIoV1NamespacesNamespaceLeasesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApisCoordinationK8sIoV1NamespacesNamespaceLeasesName =
  os.putApisCoordinationK8sIoV1NamespacesNamespaceLeasesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesName =
  os.deleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApisCoordinationK8sIoV1NamespacesNamespaceLeasesName =
  os.patchApisCoordinationK8sIoV1NamespacesNamespaceLeasesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisCoordinationK8sIoV1WatchLeases =
  os.getApisCoordinationK8sIoV1WatchLeases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeases =
  os.getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesName =
  os.getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesName.handler(async ({ input }) => { throw new Error('Not implemented') })
