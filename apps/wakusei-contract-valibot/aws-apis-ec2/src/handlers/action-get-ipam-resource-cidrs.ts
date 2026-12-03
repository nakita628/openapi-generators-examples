import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetIpamResourceCidrs = os.getActionGetIpamResourceCidrs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetIpamResourceCidrs = os.postActionGetIpamResourceCidrs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
