import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyIpamResourceDiscovery = os.getActionModifyIpamResourceDiscovery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyIpamResourceDiscovery =
  os.postActionModifyIpamResourceDiscovery.handler(async ({ input }) => { throw new Error('Not implemented') })
