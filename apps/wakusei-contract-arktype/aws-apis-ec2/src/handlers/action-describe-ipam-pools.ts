import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeIpamPools = os.getActionDescribeIpamPools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeIpamPools = os.postActionDescribeIpamPools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
