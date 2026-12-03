import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLoadBalancerTargetGroups =
  os.getActionDescribeLoadBalancerTargetGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeLoadBalancerTargetGroups =
  os.postActionDescribeLoadBalancerTargetGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
