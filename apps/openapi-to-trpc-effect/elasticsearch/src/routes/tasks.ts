import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  TasksTypesGroupBySchema,
  TasksTypesTaskInfoSchema,
  TasksTypesTaskListResponseBaseSchema,
  TypesDurationSchema,
  TypesErrorCauseSchema,
  TypesIdSchema,
  TypesNodeIdsSchema,
  TypesTaskIdSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  postTasksCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          nodes: Schema.optionalKey(Schema.Array(Schema.String)),
          parent_task_id: Schema.optionalKey(Schema.String),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TasksTypesTaskListResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_id: TypesTaskIdSchema,
          actions: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          nodes: Schema.optionalKey(Schema.Array(Schema.String)),
          parent_task_id: Schema.optionalKey(Schema.String),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TasksTypesTaskListResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completed: Schema.Boolean,
          task: TasksTypesTaskInfoSchema,
          response: Schema.optionalKey(Schema.Struct({})),
          error: Schema.optionalKey(TypesErrorCauseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          group_by: TasksTypesGroupBySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('nodes')),
          ),
          nodes: Schema.optionalKey(TypesNodeIdsSchema),
          parent_task_id: Schema.optionalKey(TypesIdSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TasksTypesTaskListResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
