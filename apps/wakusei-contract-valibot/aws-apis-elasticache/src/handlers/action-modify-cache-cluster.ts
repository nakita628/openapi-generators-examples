import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyCacheCluster = os.getActionModifyCacheCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyCacheCluster = os.postActionModifyCacheCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
