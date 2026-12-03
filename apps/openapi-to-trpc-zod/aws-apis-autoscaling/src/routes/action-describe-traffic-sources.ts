import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeTrafficSourcesRouter = t.router({
  getActionDescribeTrafficSources: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        TrafficSourceType: z.string().min(1).max(255).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Action: z.literal('DescribeTrafficSources'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTrafficSources: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeTrafficSources'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
