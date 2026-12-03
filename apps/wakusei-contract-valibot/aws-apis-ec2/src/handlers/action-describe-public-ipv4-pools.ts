import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribePublicIpv4Pools = os.getActionDescribePublicIpv4Pools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribePublicIpv4Pools = os.postActionDescribePublicIpv4Pools.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
