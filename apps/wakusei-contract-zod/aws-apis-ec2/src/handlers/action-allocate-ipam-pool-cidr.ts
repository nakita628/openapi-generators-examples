import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAllocateIpamPoolCidr = os.getActionAllocateIpamPoolCidr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAllocateIpamPoolCidr = os.postActionAllocateIpamPoolCidr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
