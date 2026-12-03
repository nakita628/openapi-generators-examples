import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetIpamPoolCidrs = os.getActionGetIpamPoolCidrs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetIpamPoolCidrs = os.postActionGetIpamPoolCidrs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
