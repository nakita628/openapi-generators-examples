import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateLoadBalancerListeners = os.getActionCreateLoadBalancerListeners.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateLoadBalancerListeners =
  os.postActionCreateLoadBalancerListeners.handler(async ({ input }) => { throw new Error('Not implemented') })
