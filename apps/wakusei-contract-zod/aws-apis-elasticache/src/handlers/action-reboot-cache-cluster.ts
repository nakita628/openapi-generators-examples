import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRebootCacheCluster = os.getActionRebootCacheCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRebootCacheCluster = os.postActionRebootCacheCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
