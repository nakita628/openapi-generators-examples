import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        actions: v.optional(v.union([v.string(), v.array(v.string())])),
        nodes: v.optional(v.array(v.string())),
        parent_task_id: v.optional(v.string()),
        wait_for_completion: v.optional(v.boolean(), false),
      }),
    )
    .output(TasksTypesTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdCancel: t.procedure
    .input(
      v.object({
        task_id: TypesTaskIdSchema,
        actions: v.optional(v.union([v.string(), v.array(v.string())])),
        nodes: v.optional(v.array(v.string())),
        parent_task_id: v.optional(v.string()),
        wait_for_completion: v.optional(v.boolean(), false),
      }),
    )
    .output(TasksTypesTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(
      v.object({
        task_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_completion: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        completed: v.boolean(),
        task: TasksTypesTaskInfoSchema,
        response: v.optional(v.object({})),
        error: v.optional(TypesErrorCauseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasks: t.procedure
    .input(
      v.object({
        actions: v.optional(v.union([v.string(), v.array(v.string())])),
        detailed: v.optional(v.boolean(), false),
        group_by: v.optional(TasksTypesGroupBySchema, 'nodes'),
        nodes: v.optional(TypesNodeIdsSchema),
        parent_task_id: v.optional(TypesIdSchema),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_completion: v.optional(v.boolean(), false),
      }),
    )
    .output(TasksTypesTaskListResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
