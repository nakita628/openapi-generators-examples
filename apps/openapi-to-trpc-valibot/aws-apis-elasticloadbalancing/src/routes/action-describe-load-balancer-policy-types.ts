import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicyTypeNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLoadBalancerPolicyTypesRouter = t.router({
  getActionDescribeLoadBalancerPolicyTypes: t.procedure
    .input(
      v.object({
        PolicyTypeNames: v.optional(v.array(PolicyTypeNameSchema)),
        Action: v.literal('DescribeLoadBalancerPolicyTypes'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancerPolicyTypes: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeLoadBalancerPolicyTypes'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
