import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicyTypeNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLoadBalancerPolicyTypesRouter = t.router({
  getActionDescribeLoadBalancerPolicyTypes: t.procedure
    .input(
      z.object({
        PolicyTypeNames: z.array(PolicyTypeNameSchema).exactOptional(),
        Action: z.literal('DescribeLoadBalancerPolicyTypes'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancerPolicyTypes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeLoadBalancerPolicyTypes'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
