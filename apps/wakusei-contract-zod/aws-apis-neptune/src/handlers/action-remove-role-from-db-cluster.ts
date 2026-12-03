import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRemoveRoleFromDBCluster = os.getActionRemoveRoleFromDBCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRemoveRoleFromDBCluster = os.postActionRemoveRoleFromDBCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
