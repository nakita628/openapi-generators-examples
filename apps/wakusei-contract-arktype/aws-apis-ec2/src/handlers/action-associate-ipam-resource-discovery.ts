import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateIpamResourceDiscovery =
  os.getActionAssociateIpamResourceDiscovery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAssociateIpamResourceDiscovery =
  os.postActionAssociateIpamResourceDiscovery.handler(async ({ input }) => { throw new Error('Not implemented') })
