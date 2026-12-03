import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLoadBalancerPolicies =
  os.getActionDescribeLoadBalancerPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeLoadBalancerPolicies =
  os.postActionDescribeLoadBalancerPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
