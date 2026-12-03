import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeLoadBalancerAttributesRouter = t.router({
  getActionDescribeLoadBalancerAttributes: t.procedure
    .input(
      z.object({
        LoadBalancerArn: z.string(),
        Action: z.literal('DescribeLoadBalancerAttributes'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancerAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeLoadBalancerAttributes'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
