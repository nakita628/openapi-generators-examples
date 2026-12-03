import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCluster = os.getCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClusterNamespaces = os.getClusterNamespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClusterNamespaces = os.postClusterNamespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClusterNamespacesNamespace = os.getClusterNamespacesNamespace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClusterNamespacesNamespaceSearchAttributes =
  os.getClusterNamespacesNamespaceSearchAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClusterNamespacesNamespaceUpdate = os.postClusterNamespacesNamespaceUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClusterNexusEndpoints = os.getClusterNexusEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClusterNexusEndpoints = os.postClusterNexusEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClusterNexusEndpointsId = os.getClusterNexusEndpointsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteClusterNexusEndpointsId = os.deleteClusterNexusEndpointsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postClusterNexusEndpointsIdUpdate = os.postClusterNexusEndpointsIdUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
