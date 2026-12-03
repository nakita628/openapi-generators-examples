import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ShuttleJobScheduleCreateRequestSchema,
  ShuttleJobScheduleSchema,
  ShuttleJobScheduleTriggerSchema,
  ShuttleJobSchedulesSchema,
} from '../components'

export const getShuttleJobSchedules = os
  .route({
    method: 'GET',
    path: '/shuttle_job_schedules',
    tags: ['Shuttle'],
    summary: 'List shuttle job schedules',
    description:
      'Returns a paginated list of schedules for the shuttle job identified by\n`job_id`.',
    successDescription: 'Returns a paginated list of shuttle job schedules.',
  })
  .input(
    type({
      job_id: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(ShuttleJobSchedulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShuttleJobSchedules = os
  .route({
    method: 'POST',
    path: '/shuttle_job_schedules',
    tags: ['Shuttle'],
    summary: 'Create shuttle job schedule',
    description:
      "Creates a schedule that starts runs of the shuttle job identified by\n`job_id`. The schedule starts a run either at a wall-clock time or after\nanother job's run meets a condition. Schedules cannot start a run in\n`scan` mode.",
    successStatus: 201,
    successDescription: 'Returns the newly created shuttle job schedule.',
  })
  .input(ShuttleJobScheduleCreateRequestSchema)
  .output(ShuttleJobScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShuttleJobSchedulesShuttleJobScheduleId = os
  .route({
    method: 'GET',
    path: '/shuttle_job_schedules/{shuttle_job_schedule_id}',
    tags: ['Shuttle'],
    summary: 'Get shuttle job schedule',
    description: 'Retrieves the shuttle job schedule identified by its ID.',
    successDescription: 'Returns the shuttle job schedule.',
  })
  .input(type({ shuttle_job_schedule_id: type('string') }))
  .output(ShuttleJobScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putShuttleJobSchedulesShuttleJobScheduleId = os
  .route({
    method: 'PUT',
    path: '/shuttle_job_schedules/{shuttle_job_schedule_id}',
    tags: ['Shuttle'],
    summary: 'Update shuttle job schedule',
    description:
      'Updates the mutable properties of an existing shuttle job schedule\nidentified by its ID. Only the fields supplied in the request body are\nchanged. The owning job cannot be changed.',
    successDescription: 'Returns the updated shuttle job schedule.',
  })
  .input(
    type({
      shuttle_job_schedule_id: type('string'),
      'state?': type("'enabled' | 'paused'").describe('Whether the schedule is active.'),
      'run_mode?': type("'transfer' | 'simulation' | 'analysis'").describe(
        'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
      ),
      'description?': type('string | null').describe(
        'An optional human-readable description of the schedule.',
      ),
      'trigger?': ShuttleJobScheduleTriggerSchema,
    }),
  )
  .output(ShuttleJobScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShuttleJobSchedulesShuttleJobScheduleId = os
  .route({
    method: 'DELETE',
    path: '/shuttle_job_schedules/{shuttle_job_schedule_id}',
    tags: ['Shuttle'],
    summary: 'Delete shuttle job schedule',
    description:
      'Permanently deletes the shuttle job schedule identified by its ID. This\ndoes not affect runs that have already started.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the shuttle job schedule was\nsuccessfully deleted.',
  })
  .input(type({ shuttle_job_schedule_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
