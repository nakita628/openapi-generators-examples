import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionSetLoadBalancerPoliciesOfListenerRouter = t.router({
  getActionSetLoadBalancerPoliciesOfListener: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        LoadBalancerPort: z.int(),
        PolicyNames: z.array(PolicyNameSchema),
        Action: z.literal('SetLoadBalancerPoliciesOfListener'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetLoadBalancerPoliciesOfListener: t.procedure
    .input(
      z.object({
        Action: z.literal('SetLoadBalancerPoliciesOfListener'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
