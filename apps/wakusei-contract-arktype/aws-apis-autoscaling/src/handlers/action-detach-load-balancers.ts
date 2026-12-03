import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachLoadBalancers = os.getActionDetachLoadBalancers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDetachLoadBalancers = os.postActionDetachLoadBalancers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
