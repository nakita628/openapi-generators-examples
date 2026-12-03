import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetAssociatedIpv6PoolCidrs = os.getActionGetAssociatedIpv6PoolCidrs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetAssociatedIpv6PoolCidrs = os.postActionGetAssociatedIpv6PoolCidrs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
