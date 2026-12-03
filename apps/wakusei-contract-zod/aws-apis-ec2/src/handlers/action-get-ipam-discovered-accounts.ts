import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetIpamDiscoveredAccounts = os.getActionGetIpamDiscoveredAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetIpamDiscoveredAccounts = os.postActionGetIpamDiscoveredAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
