import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionBacktrackDBCluster = os.getActionBacktrackDBCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionBacktrackDBCluster = os.postActionBacktrackDBCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
