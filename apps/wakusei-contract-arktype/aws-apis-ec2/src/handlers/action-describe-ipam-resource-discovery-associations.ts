import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeIpamResourceDiscoveryAssociations =
  os.getActionDescribeIpamResourceDiscoveryAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeIpamResourceDiscoveryAssociations =
  os.postActionDescribeIpamResourceDiscoveryAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
