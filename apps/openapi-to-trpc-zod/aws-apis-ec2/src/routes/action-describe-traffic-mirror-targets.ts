import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, TrafficMirrorTargetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTrafficMirrorTargetsRouter = t.router({
  getActionDescribeTrafficMirrorTargets: t.procedure
    .input(
      z.object({
        TrafficMirrorTargetId: z
          .array(z.intersection(TrafficMirrorTargetIdSchema, z.any()))
          .exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeTrafficMirrorTargets'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTrafficMirrorTargets: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeTrafficMirrorTargets'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
