import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        actions: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        nodes: z.array(z.string()).exactOptional(),
        parent_task_id: z.string().exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TasksTypesTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdCancel: t.procedure
    .input(
      z.object({
        task_id: TypesTaskIdSchema,
        actions: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        nodes: z.array(z.string()).exactOptional(),
        parent_task_id: z.string().exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TasksTypesTaskListResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(
      z.object({
        task_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        completed: z.boolean(),
        task: TasksTypesTaskInfoSchema,
        response: z.object({}).exactOptional(),
        error: TypesErrorCauseSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasks: t.procedure
    .input(
      z.object({
        actions: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        group_by: TasksTypesGroupBySchema.default('nodes').exactOptional(),
        nodes: TypesNodeIdsSchema.exactOptional(),
        parent_task_id: TypesIdSchema.exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TasksTypesTaskListResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
