import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyLoadBalancerAttributes =
  os.getActionModifyLoadBalancerAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyLoadBalancerAttributes =
  os.postActionModifyLoadBalancerAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
