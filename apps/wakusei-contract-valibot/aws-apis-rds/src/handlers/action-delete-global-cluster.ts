import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteGlobalCluster = os.getActionDeleteGlobalCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteGlobalCluster = os.postActionDeleteGlobalCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
