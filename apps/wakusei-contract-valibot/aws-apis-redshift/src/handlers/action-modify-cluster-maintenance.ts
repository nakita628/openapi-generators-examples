import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyClusterMaintenance = os.getActionModifyClusterMaintenance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyClusterMaintenance = os.postActionModifyClusterMaintenance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
