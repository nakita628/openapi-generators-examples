import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, InstanceEventWindowIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceEventWindowsRouter = t.router({
  getActionDescribeInstanceEventWindows: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InstanceEventWindowId: z
          .array(z.intersection(InstanceEventWindowIdSchema, z.any()))
          .exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(20).max(500).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeInstanceEventWindows'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceEventWindows: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeInstanceEventWindows'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
