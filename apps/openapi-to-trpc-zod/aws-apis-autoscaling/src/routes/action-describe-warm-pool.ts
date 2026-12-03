import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeWarmPoolRouter = t.router({
  getActionDescribeWarmPool: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        MaxRecords: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeWarmPool'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeWarmPool: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeWarmPool'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
