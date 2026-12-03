import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateReportTaskSchema,
  ReportTaskPagedCollectionSchema,
  ReportTaskSchema,
} from '../components'

const t = initTRPC.create()

export const adReportTaskRouter = t.router({
  getAdReportTask: t.procedure
    .input(
      v.partial(
        v.object({ limit: v.string(), offset: v.string(), report_task_statuses: v.string() }),
      ),
    )
    .output(ReportTaskPagedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdReportTask: t.procedure
    .input(
      v.pipe(
        CreateReportTaskSchema,
        v.description('The container for the fields that define the report task.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdReportTaskReportTaskId: t.procedure
    .input(v.object({ report_task_id: v.string() }))
    .output(ReportTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdReportTaskReportTaskId: t.procedure
    .input(v.object({ report_task_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
