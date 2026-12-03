import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLoadBalancerPoliciesRouter = t.router({
  getActionDescribeLoadBalancerPolicies: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.optional(v.string()),
        PolicyNames: v.optional(v.array(PolicyNameSchema)),
        Action: v.literal('DescribeLoadBalancerPolicies'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancerPolicies: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeLoadBalancerPolicies'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
