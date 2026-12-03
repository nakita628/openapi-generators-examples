import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateClusterSubnetGroup = os.getActionCreateClusterSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateClusterSubnetGroup = os.postActionCreateClusterSubnetGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
