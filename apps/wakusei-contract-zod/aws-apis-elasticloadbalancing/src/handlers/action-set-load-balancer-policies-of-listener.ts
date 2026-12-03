import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetLoadBalancerPoliciesOfListener =
  os.getActionSetLoadBalancerPoliciesOfListener.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSetLoadBalancerPoliciesOfListener =
  os.postActionSetLoadBalancerPoliciesOfListener.handler(async ({ input }) => { throw new Error('Not implemented') })
