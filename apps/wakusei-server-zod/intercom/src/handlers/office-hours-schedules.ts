import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateOfficeHoursScheduleRequestSchema,
  OfficeHoursExceptionListSchema,
  OfficeHoursExceptionSchema,
  OfficeHoursScheduleListSchema,
  OfficeHoursScheduleSchema,
  OfficeHoursTimeIntervalSchema,
} from '../components'

export const getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId = os
  .route({
    method: 'GET',
    path: '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions/{id}',
    tags: ['Office Hours'],
    summary: 'Retrieve an office hours exception',
    description: 'You can fetch the details of a single office hours exception.',
    successDescription: 'Office hours exception found',
  })
  .input(z.object({ office_hours_schedule_id: z.string(), id: z.string() }))
  .output(OfficeHoursExceptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId = os
  .route({
    method: 'PUT',
    path: '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions/{id}',
    tags: ['Office Hours'],
    summary: 'Update an office hours exception',
    description: 'You can update an existing office hours exception.',
    successDescription: 'Office hours exception updated',
  })
  .input(
    z.object({
      office_hours_schedule_id: z.string(),
      id: z.string(),
      exception_date: z.iso
        .date()
        .meta({
          description:
            'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
          examples: ['2026-12-25'],
        })
        .exactOptional(),
      exception_type: z
        .enum(['closed', 'custom_hours'])
        .meta({ description: 'The type of exception.', examples: ['custom_hours'] })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'An optional name for the exception.',
          examples: ['Christmas Day (reduced hours)'],
        })
        .exactOptional(),
      time_intervals: z
        .array(OfficeHoursTimeIntervalSchema)
        .nullable()
        .meta({
          description:
            "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
        })
        .exactOptional(),
      recurring_annually: z
        .boolean()
        .meta({
          description: 'Whether the exception repeats every year on the same date.',
          examples: [true],
        })
        .exactOptional(),
    }),
  )
  .output(OfficeHoursExceptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId = os
  .route({
    method: 'DELETE',
    path: '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions/{id}',
    tags: ['Office Hours'],
    summary: 'Delete an office hours exception',
    description: 'You can delete a single office hours exception.',
    successDescription: 'Office hours exception deleted',
  })
  .input(z.object({ office_hours_schedule_id: z.string(), id: z.string() }))
  .output(
    z.object({
      id: z
        .string()
        .meta({ examples: ['456'] })
        .exactOptional(),
      object: z
        .string()
        .meta({ examples: ['office_hours_exception'] })
        .exactOptional(),
      deleted: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions = os
  .route({
    method: 'GET',
    path: '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions',
    tags: ['Office Hours'],
    summary: 'List all office hours exceptions',
    description:
      'You can fetch a list of all exceptions for an office hours schedule, ordered by date with the earliest first.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ office_hours_schedule_id: z.string() }))
  .output(OfficeHoursExceptionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions = os
  .route({
    method: 'POST',
    path: '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions',
    tags: ['Office Hours'],
    summary: 'Create an office hours exception',
    description:
      'You can create an exception for an office hours schedule. Use `closed` to mark the day closed (omit `time_intervals`) or `custom_hours` to supply replacement intervals.',
    successStatus: 201,
    successDescription: 'Office hours exception created',
  })
  .input(
    z.object({
      office_hours_schedule_id: z.string(),
      exception_date: z.iso
        .date()
        .meta({
          description:
            'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
          examples: ['2026-12-25'],
        }),
      exception_type: z
        .enum(['closed', 'custom_hours'])
        .meta({ description: 'The type of exception.', examples: ['closed'] }),
      name: z
        .string()
        .meta({ description: 'An optional name for the exception.', examples: ['Christmas Day'] })
        .exactOptional(),
      time_intervals: z
        .array(OfficeHoursTimeIntervalSchema)
        .nullable()
        .meta({
          description:
            "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
        })
        .exactOptional(),
      recurring_annually: z
        .boolean()
        .meta({
          description: 'Whether the exception repeats every year on the same date.',
          examples: [true],
        })
        .exactOptional(),
    }),
  )
  .output(OfficeHoursExceptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfficeHoursSchedulesId = os
  .route({
    method: 'GET',
    path: '/office_hours_schedules/{id}',
    tags: ['Office Hours'],
    summary: 'Retrieve an office hours schedule',
    description: 'You can fetch the details of a single office hours schedule.',
    successDescription: 'Office hours schedule found',
  })
  .input(z.object({ id: z.string() }))
  .output(OfficeHoursScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOfficeHoursSchedulesId = os
  .route({
    method: 'PUT',
    path: '/office_hours_schedules/{id}',
    tags: ['Office Hours'],
    summary: 'Update an office hours schedule',
    description: 'You can update an existing office hours schedule.',
    successDescription: 'Office hours schedule updated',
  })
  .input(
    z.object({
      id: z.string(),
      name: z
        .string()
        .meta({
          description:
            "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
          examples: ['Extended Support Hours'],
        })
        .exactOptional(),
      time_zone_name: z
        .string()
        .meta({
          description: "The IANA time zone the schedule's hours are evaluated in.",
          examples: ['America/New_York'],
        })
        .exactOptional(),
      time_intervals: z
        .array(OfficeHoursTimeIntervalSchema)
        .meta({
          description:
            "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
        })
        .exactOptional(),
    }),
  )
  .output(OfficeHoursScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOfficeHoursSchedulesId = os
  .route({
    method: 'DELETE',
    path: '/office_hours_schedules/{id}',
    tags: ['Office Hours'],
    summary: 'Delete an office hours schedule',
    description:
      "You can delete a single office hours schedule. The workspace's default schedule can't be deleted.\n",
    successDescription: 'Office hours schedule deleted',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      id: z
        .string()
        .meta({ examples: ['123'] })
        .exactOptional(),
      object: z
        .string()
        .meta({ examples: ['office_hours_schedule'] })
        .exactOptional(),
      deleted: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfficeHoursSchedules = os
  .route({
    method: 'GET',
    path: '/office_hours_schedules',
    tags: ['Office Hours'],
    summary: 'List all office hours schedules',
    description: 'You can fetch a list of all office hours schedules for the workspace.',
    successDescription: 'Successful response',
  })
  .output(OfficeHoursScheduleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOfficeHoursSchedules = os
  .route({
    method: 'POST',
    path: '/office_hours_schedules',
    tags: ['Office Hours'],
    summary: 'Create an office hours schedule',
    description: 'You can create a new office hours schedule for the workspace.',
    successStatus: 201,
    successDescription: 'Office hours schedule created',
  })
  .input(CreateOfficeHoursScheduleRequestSchema)
  .output(OfficeHoursScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
