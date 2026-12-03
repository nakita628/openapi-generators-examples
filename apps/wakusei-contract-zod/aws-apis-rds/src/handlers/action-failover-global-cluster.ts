import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionFailoverGlobalCluster = os.getActionFailoverGlobalCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionFailoverGlobalCluster = os.postActionFailoverGlobalCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
