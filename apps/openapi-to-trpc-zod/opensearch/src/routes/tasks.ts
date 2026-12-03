import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        actions: CommonStringOrStringArraySchema.exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        group_by: TasksCommonGroupBySchema.default('nodes').exactOptional(),
        nodes: z
          .array(z.string())
          .meta({
            description:
              "A comma-separated list of node IDs or names used to limit the returned information. Use `_local` to return information from the node you're connecting to, specify the node name to get information from a specific node, or keep the parameter empty to get information from all nodes.",
          })
          .exactOptional(),
        parent_task_id: CommonIdSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(TasksCommonTaskListResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksCancel: t.procedure
    .input(
      z.object({
        actions: CommonStringOrStringArraySchema.exactOptional(),
        nodes: z.array(z.string()).exactOptional(),
        parent_task_id: z.string().exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(TasksCommonTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(
      z.object({
        task_id: CommonIdSchema,
        timeout: CommonDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        completed: z.boolean(),
        task: TasksCommonTaskInfoSchema,
        response: TasksCommonTaskResponseSchema.exactOptional(),
        error: CommonErrorCauseSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdCancel: t.procedure
    .input(
      z.object({
        task_id: CommonTaskIdSchema,
        actions: CommonStringOrStringArraySchema.exactOptional(),
        nodes: z.array(z.string()).exactOptional(),
        parent_task_id: z.string().exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(TasksCommonTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
