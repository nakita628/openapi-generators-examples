import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ImportImageTaskIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeImportImageTasksRouter = t.router({
  getActionDescribeImportImageTasks: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Filters: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        ImportTaskId: v.optional(v.array(v.intersect([ImportImageTaskIdSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeImportImageTasks'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeImportImageTasks: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeImportImageTasks'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
