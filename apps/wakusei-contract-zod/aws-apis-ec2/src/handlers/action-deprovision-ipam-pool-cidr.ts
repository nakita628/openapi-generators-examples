import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeprovisionIpamPoolCidr = os.getActionDeprovisionIpamPoolCidr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeprovisionIpamPoolCidr = os.postActionDeprovisionIpamPoolCidr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
