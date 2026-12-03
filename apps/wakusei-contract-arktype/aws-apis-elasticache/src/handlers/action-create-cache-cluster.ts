import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateCacheCluster = os.getActionCreateCacheCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateCacheCluster = os.postActionCreateCacheCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
