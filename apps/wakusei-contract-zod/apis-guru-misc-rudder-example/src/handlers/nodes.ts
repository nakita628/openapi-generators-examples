import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNodes = os.getNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putNodes = os.putNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNodesApplyPolicy = os.postNodesApplyPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodesPending = os.getNodesPending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNodesPendingNodeId = os.postNodesPendingNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodesStatus = os.getNodesStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNodesNodeId = os.getNodesNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNodesNodeId = os.postNodesNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNodesNodeId = os.deleteNodesNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNodesNodeIdApplyPolicy = os.postNodesNodeIdApplyPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postNodesNodeIdFetchData = os.postNodesNodeIdFetchData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNodesNodeIdFetchDataDatasourceId = os.postNodesNodeIdFetchDataDatasourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNodesNodeIdInheritedProperties = os.getNodesNodeIdInheritedProperties.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
