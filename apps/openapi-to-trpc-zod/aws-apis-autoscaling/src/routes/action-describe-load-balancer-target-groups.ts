import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeLoadBalancerTargetGroupsRouter = t.router({
  getActionDescribeLoadBalancerTargetGroups: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        NextToken: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Action: z.literal('DescribeLoadBalancerTargetGroups'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLoadBalancerTargetGroups: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeLoadBalancerTargetGroups'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
