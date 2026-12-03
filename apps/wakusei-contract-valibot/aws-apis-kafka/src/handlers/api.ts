import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV2Clusters = os.getApiV2Clusters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV2Clusters = os.postApiV2Clusters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2ClustersClusterArn = os.getApiV2ClustersClusterArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV2OperationsClusterOperationArn =
  os.getApiV2OperationsClusterOperationArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2ClustersClusterArnOperations = os.getApiV2ClustersClusterArnOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
