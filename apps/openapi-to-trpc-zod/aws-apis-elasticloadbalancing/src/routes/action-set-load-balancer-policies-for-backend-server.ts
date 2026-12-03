import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionSetLoadBalancerPoliciesForBackendServerRouter = t.router({
  getActionSetLoadBalancerPoliciesForBackendServer: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        InstancePort: z.int(),
        PolicyNames: z.array(PolicyNameSchema),
        Action: z.literal('SetLoadBalancerPoliciesForBackendServer'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetLoadBalancerPoliciesForBackendServer: t.procedure
    .input(
      z.object({
        Action: z.literal('SetLoadBalancerPoliciesForBackendServer'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
