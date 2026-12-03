import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExportTaskIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeExportTasksRouter = t.router({
  getActionDescribeExportTasks: t.procedure
    .input(
      z.object({
        ExportTaskId: z.array(z.intersection(ExportTaskIdSchema, z.any())).exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        Action: z.literal('DescribeExportTasks'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeExportTasks: t.procedure
    .input(z.object({ Action: z.literal('DescribeExportTasks'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
