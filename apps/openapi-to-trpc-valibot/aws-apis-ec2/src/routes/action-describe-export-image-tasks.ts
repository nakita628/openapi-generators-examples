import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExportImageTaskIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeExportImageTasksRouter = t.router({
  getActionDescribeExportImageTasks: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        ExportImageTaskId: v.optional(v.array(v.intersect([ExportImageTaskIdSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeExportImageTasks'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeExportImageTasks: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeExportImageTasks'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
