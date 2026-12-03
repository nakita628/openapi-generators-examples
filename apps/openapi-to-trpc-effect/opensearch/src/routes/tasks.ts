import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonDurationSchema,
  CommonErrorCauseSchema,
  CommonIdSchema,
  CommonStringOrStringArraySchema,
  CommonTaskIdSchema,
  TasksCommonGroupBySchema,
  TasksCommonTaskInfoSchema,
  TasksCommonTaskListResponseBaseSchema,
  TasksCommonTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(CommonStringOrStringArraySchema),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          group_by: TasksCommonGroupBySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('nodes')),
          ),
          nodes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "A comma-separated list of node IDs or names used to limit the returned information. Use `_local` to return information from the node you're connecting to, specify the node name to get information from a specific node, or keep the parameter empty to get information from all nodes.",
            }),
          ),
          parent_task_id: Schema.optionalKey(CommonIdSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TasksCommonTaskListResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(CommonStringOrStringArraySchema),
          nodes: Schema.optionalKey(Schema.Array(Schema.String)),
          parent_task_id: Schema.optionalKey(Schema.String),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TasksCommonTaskListResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_id: CommonIdSchema,
          timeout: CommonDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completed: Schema.Boolean,
          task: TasksCommonTaskInfoSchema,
          response: Schema.optionalKey(TasksCommonTaskResponseSchema),
          error: Schema.optionalKey(CommonErrorCauseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_id: CommonTaskIdSchema,
          actions: Schema.optionalKey(CommonStringOrStringArraySchema),
          nodes: Schema.optionalKey(Schema.Array(Schema.String)),
          parent_task_id: Schema.optionalKey(Schema.String),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TasksCommonTaskListResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
