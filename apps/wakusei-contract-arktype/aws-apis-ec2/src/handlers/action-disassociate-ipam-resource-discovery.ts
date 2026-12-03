import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateIpamResourceDiscovery =
  os.getActionDisassociateIpamResourceDiscovery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisassociateIpamResourceDiscovery =
  os.postActionDisassociateIpamResourceDiscovery.handler(async ({ input }) => { throw new Error('Not implemented') })
