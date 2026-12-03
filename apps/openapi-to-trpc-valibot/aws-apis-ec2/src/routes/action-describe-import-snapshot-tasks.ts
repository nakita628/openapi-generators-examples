import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ImportSnapshotTaskIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeImportSnapshotTasksRouter = t.router({
  getActionDescribeImportSnapshotTasks: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Filters: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        ImportTaskId: v.optional(v.array(v.intersect([ImportSnapshotTaskIdSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeImportSnapshotTasks'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeImportSnapshotTasks: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeImportSnapshotTasks'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
