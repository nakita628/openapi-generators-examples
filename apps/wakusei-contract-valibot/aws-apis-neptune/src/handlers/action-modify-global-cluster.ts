import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyGlobalCluster = os.getActionModifyGlobalCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyGlobalCluster = os.postActionModifyGlobalCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
