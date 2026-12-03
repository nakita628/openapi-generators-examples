import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetIpamDiscoveredResourceCidrs =
  os.getActionGetIpamDiscoveredResourceCidrs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetIpamDiscoveredResourceCidrs =
  os.postActionGetIpamDiscoveredResourceCidrs.handler(async ({ input }) => { throw new Error('Not implemented') })
