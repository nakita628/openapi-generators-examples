import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateIpamResourceDiscovery = os.getActionCreateIpamResourceDiscovery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateIpamResourceDiscovery =
  os.postActionCreateIpamResourceDiscovery.handler(async ({ input }) => { throw new Error('Not implemented') })
