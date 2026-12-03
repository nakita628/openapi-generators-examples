import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'actor_name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'paused?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rel_obj_content_type__app_label?': type('string'),
      'rel_obj_content_type__model?': type('string'),
      'rel_obj_id?': type('string'),
      'rel_obj_id__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': type('string'),
    }),
  )
  .output(PaginatedScheduleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksSchedulesId = os
  .route({ method: 'GET', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
  .input(type({ id: type('string.uuid') }))
  .output(ScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksSchedulesId = os
  .route({ method: 'PUT', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
  .input(
    type({
      id: type('string.uuid'),
      'rel_obj_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      crontab: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When to schedule tasks'),
      'paused?': type('boolean').describe('Pause this schedule'),
    }),
  )
  .output(ScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTasksSchedulesId = os
  .route({ method: 'PATCH', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
  .input(
    type({
      id: type('string.uuid'),
      'rel_obj_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'crontab?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When to schedule tasks'),
      'paused?': type('boolean').describe('Pause this schedule'),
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
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTasks = os
  .route({ method: 'GET', path: '/tasks/tasks/', tags: ['tasks'] })
  .input(
    type({
      'actor_name?': type('string'),
      'aggregated_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TaskAggregatedStatusEnumSchema).array(),
      ),
      'message_id?': type('string.uuid'),
      'message_id__in?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      ),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'queue_name?': type('string'),
      'rel_obj_content_type__app_label?': type('string'),
      'rel_obj_content_type__model?': type('string'),
      'rel_obj_id?': type('string'),
      'rel_obj_id__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': type('string'),
      'state?': TaskStatusEnumSchema.describe('Task status\n\n'),
    }),
  )
  .output(PaginatedTaskListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTasksMessageId = os
  .route({ method: 'GET', path: '/tasks/tasks/{message_id}/', tags: ['tasks'] })
  .input(type({ message_id: type('string.uuid') }))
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
  .input(type({ message_id: type('string.uuid') }))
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
  .output(type(WorkerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
