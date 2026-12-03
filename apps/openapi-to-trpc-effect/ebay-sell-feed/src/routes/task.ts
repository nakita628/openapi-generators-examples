import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTaskRequestSchema, TaskCollectionSchema, TaskSchema } from '../components'

const t = initTRPC.create()

export const taskRouter = t.router({
  getTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          feed_type: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          look_back_days: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          schedule_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        CreateTaskRequestSchema.annotate({ description: 'description not needed' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskTaskIdDownloadInputFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskTaskIdDownloadResultFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaskTaskIdUploadFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
