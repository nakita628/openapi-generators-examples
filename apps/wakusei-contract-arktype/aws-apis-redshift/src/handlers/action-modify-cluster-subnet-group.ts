import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyClusterSubnetGroup = os.getActionModifyClusterSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyClusterSubnetGroup = os.postActionModifyClusterSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
