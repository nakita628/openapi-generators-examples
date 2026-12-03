import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeIpamResourceDiscoveries =
  os.getActionDescribeIpamResourceDiscoveries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeIpamResourceDiscoveries =
  os.postActionDescribeIpamResourceDiscoveries.handler(async ({ input }) => { throw new Error('Not implemented') })
