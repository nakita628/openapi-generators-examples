import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      actor_name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      paused: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      rel_obj_content_type__app_label: v.optional(v.string()),
      rel_obj_content_type__model: v.optional(v.string()),
      rel_obj_id: v.optional(v.string()),
      rel_obj_id__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
    }),
  )
  .output(PaginatedScheduleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksSchedulesId = os
  .route({ method: 'GET', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksSchedulesId = os
  .route({ method: 'PUT', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      rel_obj_id: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
      crontab: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('When to schedule tasks'),
      ),
      paused: v.optional(v.pipe(v.boolean(), v.description('Pause this schedule'))),
    }),
  )
  .output(ScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTasksSchedulesId = os
  .route({ method: 'PATCH', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      rel_obj_id: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
      crontab: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('When to schedule tasks')),
      ),
      paused: v.optional(v.pipe(v.boolean(), v.description('Pause this schedule'))),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTasks = os
  .route({ method: 'GET', path: '/tasks/tasks/', tags: ['tasks'] })
  .input(
    v.object({
      actor_name: v.optional(v.string()),
      aggregated_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TaskAggregatedStatusEnumSchema),
        ),
      ),
      message_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      message_id__in: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      queue_name: v.optional(v.string()),
      rel_obj_content_type__app_label: v.optional(v.string()),
      rel_obj_content_type__model: v.optional(v.string()),
      rel_obj_id: v.optional(v.string()),
      rel_obj_id__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      state: v.optional(v.pipe(TaskStatusEnumSchema, v.description('Task status\n\n'))),
    }),
  )
  .output(PaginatedTaskListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTasksMessageId = os
  .route({ method: 'GET', path: '/tasks/tasks/{message_id}/', tags: ['tasks'] })
  .input(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .output(v.array(WorkerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
