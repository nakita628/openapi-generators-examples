import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeIpv6Pools = os.getActionDescribeIpv6Pools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeIpv6Pools = os.postActionDescribeIpv6Pools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
