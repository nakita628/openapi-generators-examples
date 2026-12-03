import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeSpotFleetInstancesRouter = t.router({
  getActionDescribeSpotFleetInstances: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        MaxResults: z.int().min(1).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        SpotFleetRequestId: z.string(),
        Action: z.literal('DescribeSpotFleetInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSpotFleetInstances: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeSpotFleetInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
