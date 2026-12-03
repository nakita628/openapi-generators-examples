import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteClusterSubnetGroup = os.getActionDeleteClusterSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteClusterSubnetGroup = os.postActionDeleteClusterSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
