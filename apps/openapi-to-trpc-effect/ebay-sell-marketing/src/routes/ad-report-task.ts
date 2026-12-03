import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateReportTaskSchema,
  ReportTaskPagedCollectionSchema,
  ReportTaskSchema,
} from '../components'

const t = initTRPC.create()

export const adReportTaskRouter = t.router({
  getAdReportTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          report_task_statuses: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportTaskPagedCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdReportTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        CreateReportTaskSchema.annotate({
          description: 'The container for the fields that define the report task.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdReportTaskReportTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ report_task_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReportTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdReportTaskReportTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ report_task_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
