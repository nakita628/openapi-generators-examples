import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAddRoleToDBCluster = os.getActionAddRoleToDBCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAddRoleToDBCluster = os.postActionAddRoleToDBCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
