import { os } from '@orpc/server'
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

export const getTasksSchedules = os
  .route({ method: 'GET', path: '/tasks/schedules/', tags: ['tasks'] })
  .input(
    z.object({
      actor_name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      paused: z.stringbool().exactOptional(),
      rel_obj_content_type__app_label: z.string().exactOptional(),
      rel_obj_content_type__model: z.string().exactOptional(),
      rel_obj_id: z.string().exactOptional(),
      rel_obj_id__isnull: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedScheduleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksSchedulesId = os
  .route({ method: 'GET', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
  .input(z.object({ id: z.uuid() }))
  .output(ScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksSchedulesId = os
  .route({ method: 'PUT', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
  .input(
    z.object({
      id: z.uuid(),
      rel_obj_id: z.string().min(1).nullable().exactOptional(),
      crontab: z.string().min(1).meta({ description: 'When to schedule tasks' }),
      paused: z.boolean().meta({ description: 'Pause this schedule' }).exactOptional(),
    }),
  )
  .output(ScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTasksSchedulesId = os
  .route({ method: 'PATCH', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
  .input(
    z.object({
      id: z.uuid(),
      rel_obj_id: z.string().min(1).nullable().exactOptional(),
      crontab: z.string().min(1).meta({ description: 'When to schedule tasks' }).exactOptional(),
      paused: z.boolean().meta({ description: 'Pause this schedule' }).exactOptional(),
    }),
  )
  .output(ScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksSchedulesIdSend = os
  .route({
    method: 'POST',
    path: '/tasks/schedules/{id}/send/',
    tags: ['tasks'],
    description: 'Trigger this schedule now',
    successStatus: 204,
    successDescription: 'Schedule sent successfully',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTasks = os
  .route({ method: 'GET', path: '/tasks/tasks/', tags: ['tasks'] })
  .input(
    z.object({
      actor_name: z.string().exactOptional(),
      aggregated_status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TaskAggregatedStatusEnumSchema),
        )
        .exactOptional(),
      message_id: z.uuid().exactOptional(),
      message_id__in: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          ),
        )
        .exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      queue_name: z.string().exactOptional(),
      rel_obj_content_type__app_label: z.string().exactOptional(),
      rel_obj_content_type__model: z.string().exactOptional(),
      rel_obj_id: z.string().exactOptional(),
      rel_obj_id__isnull: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
      state: TaskStatusEnumSchema.meta({ description: 'Task status\n\n' }).exactOptional(),
    }),
  )
  .output(PaginatedTaskListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTasksMessageId = os
  .route({ method: 'GET', path: '/tasks/tasks/{message_id}/', tags: ['tasks'] })
  .input(z.object({ message_id: z.uuid() }))
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTasksMessageIdRetry = os
  .route({
    method: 'POST',
    path: '/tasks/tasks/{message_id}/retry/',
    tags: ['tasks'],
    description: 'Retry task',
    successStatus: 204,
    successDescription: 'Task retried successfully',
  })
  .input(z.object({ message_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTasksStatus = os
  .route({
    method: 'GET',
    path: '/tasks/tasks/status/',
    tags: ['tasks'],
    description: 'Global status summary for all tasks',
  })
  .output(GlobalTaskStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksWorkers = os
  .route({
    method: 'GET',
    path: '/tasks/workers/',
    tags: ['tasks'],
    description: 'Get currently connected worker count.',
  })
  .output(z.array(WorkerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
