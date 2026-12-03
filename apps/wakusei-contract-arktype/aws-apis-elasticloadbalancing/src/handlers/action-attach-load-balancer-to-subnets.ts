import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachLoadBalancerToSubnets = os.getActionAttachLoadBalancerToSubnets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAttachLoadBalancerToSubnets =
  os.postActionAttachLoadBalancerToSubnets.handler(async ({ input }) => { throw new Error('Not implemented') })
