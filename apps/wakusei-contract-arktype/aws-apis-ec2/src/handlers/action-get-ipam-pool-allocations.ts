import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetIpamPoolAllocations = os.getActionGetIpamPoolAllocations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetIpamPoolAllocations = os.postActionGetIpamPoolAllocations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
