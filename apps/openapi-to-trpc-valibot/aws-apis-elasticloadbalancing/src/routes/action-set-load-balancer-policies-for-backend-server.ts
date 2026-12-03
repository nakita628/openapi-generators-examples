import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionSetLoadBalancerPoliciesForBackendServerRouter = t.router({
  getActionSetLoadBalancerPoliciesForBackendServer: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        InstancePort: v.pipe(v.number(), v.integer()),
        PolicyNames: v.array(PolicyNameSchema),
        Action: v.literal('SetLoadBalancerPoliciesForBackendServer'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetLoadBalancerPoliciesForBackendServer: t.procedure
    .input(
      v.object({
        Action: v.literal('SetLoadBalancerPoliciesForBackendServer'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
