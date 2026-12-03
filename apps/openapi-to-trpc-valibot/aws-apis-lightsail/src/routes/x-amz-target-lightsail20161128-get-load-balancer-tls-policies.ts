import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetLoadBalancerTlsPoliciesRequestSchema,
  GetLoadBalancerTlsPoliciesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesRouter = t.router({
  postXAmzTargetLightsail20161128GetLoadBalancerTlsPolicies: t.procedure
    .input(GetLoadBalancerTlsPoliciesRequestSchema)
    .output(GetLoadBalancerTlsPoliciesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
