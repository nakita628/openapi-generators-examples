import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLoadBalancers = os.getActionDescribeLoadBalancers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeLoadBalancers = os.postActionDescribeLoadBalancers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
