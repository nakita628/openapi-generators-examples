import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionFailoverDBCluster = os.getActionFailoverDBCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionFailoverDBCluster = os.postActionFailoverDBCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
