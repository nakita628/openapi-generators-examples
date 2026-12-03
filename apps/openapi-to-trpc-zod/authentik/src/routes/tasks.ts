import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GlobalTaskStatusSchema,
  PaginatedScheduleListSchema,
  PaginatedTaskListSchema,
  ScheduleSchema,
  TaskAggregatedStatusEnumSchema,
  TaskSchema,
  TaskStatusEnumSchema,
  WorkerSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasksSchedules: t.procedure
    .input(
      z.object({
        actor_name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        paused: z.boolean().exactOptional(),
        rel_obj_content_type__app_label: z.string().exactOptional(),
        rel_obj_content_type__model: z.string().exactOptional(),
        rel_obj_id: z.string().exactOptional(),
        rel_obj_id__isnull: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedScheduleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksSchedulesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksSchedulesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        rel_obj_id: z.string().min(1).nullable().exactOptional(),
        crontab: z.string().min(1).meta({ description: 'When to schedule tasks' }),
        paused: z.boolean().meta({ description: 'Pause this schedule' }).exactOptional(),
      }),
    )
    .output(ScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksSchedulesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        rel_obj_id: z.string().min(1).nullable().exactOptional(),
        crontab: z.string().min(1).meta({ description: 'When to schedule tasks' }).exactOptional(),
        paused: z.boolean().meta({ description: 'Pause this schedule' }).exactOptional(),
      }),
    )
    .output(ScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksSchedulesIdSend: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTasksTasks: t.procedure
    .input(
      z.object({
        actor_name: z.string().exactOptional(),
        aggregated_status: z.array(TaskAggregatedStatusEnumSchema).exactOptional(),
        message_id: z.uuid().exactOptional(),
        message_id__in: z.array(z.uuid()).exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        queue_name: z.string().exactOptional(),
        rel_obj_content_type__app_label: z.string().exactOptional(),
        rel_obj_content_type__model: z.string().exactOptional(),
        rel_obj_id: z.string().exactOptional(),
        rel_obj_id__isnull: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        state: TaskStatusEnumSchema.meta({ description: 'Task status\n\n' }).exactOptional(),
      }),
    )
    .output(PaginatedTaskListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTasksMessageId: t.procedure
    .input(z.object({ message_id: z.uuid() }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTasksMessageIdRetry: t.procedure
    .input(z.object({ message_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTasksStatus: t.procedure.output(GlobalTaskStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTasksWorkers: t.procedure.output(z.array(WorkerSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
