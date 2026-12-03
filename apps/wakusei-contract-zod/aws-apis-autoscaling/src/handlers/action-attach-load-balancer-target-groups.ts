import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachLoadBalancerTargetGroups =
  os.getActionAttachLoadBalancerTargetGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAttachLoadBalancerTargetGroups =
  os.postActionAttachLoadBalancerTargetGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
