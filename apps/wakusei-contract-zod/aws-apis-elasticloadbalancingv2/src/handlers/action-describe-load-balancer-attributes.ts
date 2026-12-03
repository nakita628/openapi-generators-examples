import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLoadBalancerAttributes =
  os.getActionDescribeLoadBalancerAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeLoadBalancerAttributes =
  os.postActionDescribeLoadBalancerAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
