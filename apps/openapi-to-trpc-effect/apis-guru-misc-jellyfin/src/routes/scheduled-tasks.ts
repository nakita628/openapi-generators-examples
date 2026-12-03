import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TaskInfoSchema, TaskTriggerInfoSchema } from '../components'

const t = initTRPC.create()

export const ScheduledTasksRouter = t.router({
  getScheduledTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isHidden: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter tasks that are hidden, or not.',
            }),
          ),
          isEnabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter tasks that are enabled, or not.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TaskInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledTasksRunningTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String.annotate({ description: 'Task Id.' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScheduledTasksRunningTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String.annotate({ description: 'Task Id.' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScheduledTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String.annotate({ description: 'Task Id.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScheduledTasksTaskIdTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskId: Schema.String.annotate({ description: 'Task Id.' }),
          body: Schema.Array(TaskTriggerInfoSchema).annotate({ description: 'Triggers.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
