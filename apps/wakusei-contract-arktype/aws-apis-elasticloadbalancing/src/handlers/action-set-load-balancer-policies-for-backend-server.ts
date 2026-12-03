import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetLoadBalancerPoliciesForBackendServer =
  os.getActionSetLoadBalancerPoliciesForBackendServer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSetLoadBalancerPoliciesForBackendServer =
  os.postActionSetLoadBalancerPoliciesForBackendServer.handler(async ({ input }) => { throw new Error('Not implemented') })
