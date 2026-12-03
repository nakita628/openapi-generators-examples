import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TaskInfoSchema, TaskTriggerInfoSchema } from '../components'

const t = initTRPC.create()

export const ScheduledTasksRouter = t.router({
  getScheduledTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isHidden: Schema.optionalKey(Schema.Boolean),
          isEnabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TaskInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduledTasksTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledTasksTaskIdTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String, body: Schema.Array(TaskTriggerInfoSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledTasksRunningTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScheduledTasksRunningTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
