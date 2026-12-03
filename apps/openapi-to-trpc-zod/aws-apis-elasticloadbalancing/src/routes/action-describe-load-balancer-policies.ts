import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLoadBalancerPoliciesRouter = t.router({
  getActionDescribeLoadBalancerPolicies: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string().exactOptional(),
        PolicyNames: z.array(PolicyNameSchema).exactOptional(),
        Action: z.literal('DescribeLoadBalancerPolicies'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancerPolicies: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeLoadBalancerPolicies'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
