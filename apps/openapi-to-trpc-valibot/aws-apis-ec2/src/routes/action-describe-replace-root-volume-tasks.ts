import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ReplaceRootVolumeTaskIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReplaceRootVolumeTasksRouter = t.router({
  getActionDescribeReplaceRootVolumeTasks: t.procedure
    .input(
      v.object({
        ReplaceRootVolumeTaskId: v.optional(
          v.array(v.intersect([ReplaceRootVolumeTaskIdSchema, v.any()])),
        ),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        NextToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeReplaceRootVolumeTasks'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReplaceRootVolumeTasks: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeReplaceRootVolumeTasks'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
