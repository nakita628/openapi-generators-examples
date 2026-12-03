import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateReportTaskSchema,
  ReportTaskPagedCollectionSchema,
  ReportTaskSchema,
} from '../components'

const t = initTRPC.create()

export const adReportTaskRouter = t.router({
  getAdReportTask: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        report_task_statuses: z.string().exactOptional(),
      }),
    )
    .output(ReportTaskPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdReportTask: t.procedure
    .input(
      CreateReportTaskSchema.meta({
        description: 'The container for the fields that define the report task.',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdReportTaskReportTaskId: t.procedure
    .input(z.object({ report_task_id: z.string() }))
    .output(ReportTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdReportTaskReportTaskId: t.procedure
    .input(z.object({ report_task_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
