import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        actions: v.optional(CommonStringOrStringArraySchema),
        detailed: v.optional(v.boolean(), false),
        group_by: v.optional(TasksCommonGroupBySchema, 'nodes'),
        nodes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "A comma-separated list of node IDs or names used to limit the returned information. Use `_local` to return information from the node you're connecting to, specify the node name to get information from a specific node, or keep the parameter empty to get information from all nodes.",
            ),
          ),
        ),
        parent_task_id: v.optional(CommonIdSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_completion: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(TasksCommonTaskListResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksCancel: t.procedure
    .input(
      v.object({
        actions: v.optional(CommonStringOrStringArraySchema),
        nodes: v.optional(v.array(v.string())),
        parent_task_id: v.optional(v.string()),
        wait_for_completion: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(TasksCommonTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(
      v.object({
        task_id: CommonIdSchema,
        timeout: v.optional(CommonDurationSchema, '30s'),
        wait_for_completion: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        completed: v.boolean(),
        task: TasksCommonTaskInfoSchema,
        response: v.optional(TasksCommonTaskResponseSchema),
        error: v.optional(CommonErrorCauseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdCancel: t.procedure
    .input(
      v.object({
        task_id: CommonTaskIdSchema,
        actions: v.optional(CommonStringOrStringArraySchema),
        nodes: v.optional(v.array(v.string())),
        parent_task_id: v.optional(v.string()),
        wait_for_completion: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(TasksCommonTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
