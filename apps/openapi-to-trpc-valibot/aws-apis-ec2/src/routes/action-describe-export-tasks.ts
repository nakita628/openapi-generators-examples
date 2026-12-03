import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExportTaskIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeExportTasksRouter = t.router({
  getActionDescribeExportTasks: t.procedure
    .input(
      v.object({
        ExportTaskId: v.optional(v.array(v.intersect([ExportTaskIdSchema, v.any()]))),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        Action: v.literal('DescribeExportTasks'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeExportTasks: t.procedure
    .input(v.object({ Action: v.literal('DescribeExportTasks'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
