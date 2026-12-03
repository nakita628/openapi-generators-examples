import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateLoadBalancerPolicy = os.getActionCreateLoadBalancerPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateLoadBalancerPolicy = os.postActionCreateLoadBalancerPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
