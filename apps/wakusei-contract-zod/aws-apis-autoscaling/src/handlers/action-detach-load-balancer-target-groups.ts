import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachLoadBalancerTargetGroups =
  os.getActionDetachLoadBalancerTargetGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDetachLoadBalancerTargetGroups =
  os.postActionDetachLoadBalancerTargetGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
