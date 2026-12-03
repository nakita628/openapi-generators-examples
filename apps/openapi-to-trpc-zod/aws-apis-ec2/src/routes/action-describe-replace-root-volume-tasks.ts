import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ReplaceRootVolumeTaskIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReplaceRootVolumeTasksRouter = t.router({
  getActionDescribeReplaceRootVolumeTasks: t.procedure
    .input(
      z.object({
        ReplaceRootVolumeTaskId: z
          .array(z.intersection(ReplaceRootVolumeTaskIdSchema, z.any()))
          .exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(1).max(50).exactOptional(),
        NextToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeReplaceRootVolumeTasks'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReplaceRootVolumeTasks: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeReplaceRootVolumeTasks'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
