import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteLoadBalancerPolicy = os.getActionDeleteLoadBalancerPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteLoadBalancerPolicy = os.postActionDeleteLoadBalancerPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
