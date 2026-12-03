import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClustersClusterIDRigs = os.getClustersClusterIDRigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putClustersClusterIDRigsRigIDCapacity =
  os.putClustersClusterIDRigsRigIDCapacity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteClustersClusterIDRigsInstancesInstanceID =
  os.deleteClustersClusterIDRigsInstancesInstanceID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIDRigsRigIDInstances =
  os.getClustersClusterIDRigsRigIDInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIDRigsRigIDErrors = os.getClustersClusterIDRigsRigIDErrors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
