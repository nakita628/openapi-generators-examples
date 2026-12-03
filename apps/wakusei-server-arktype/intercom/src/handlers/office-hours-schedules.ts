import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ office_hours_schedule_id: type('string'), id: type('string') }))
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
    type({
      office_hours_schedule_id: type('string'),
      id: type('string'),
      'exception_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(
        'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
      ),
      'exception_type?': type("'closed' | 'custom_hours'").describe('The type of exception.'),
      'name?': type('string').describe('An optional name for the exception.'),
      'time_intervals?': type(type(OfficeHoursTimeIntervalSchema).array())
        .or('null')
        .describe(
          "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
        ),
      'recurring_annually?': type('boolean').describe(
        'Whether the exception repeats every year on the same date.',
      ),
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
  .input(type({ office_hours_schedule_id: type('string'), id: type('string') }))
  .output(type({ 'id?': 'string', 'object?': 'string', 'deleted?': 'boolean' }))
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
  .input(type({ office_hours_schedule_id: type('string') }))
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
    type({
      office_hours_schedule_id: type('string'),
      exception_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(
        'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
      ),
      exception_type: type("'closed' | 'custom_hours'").describe('The type of exception.'),
      'name?': type('string').describe('An optional name for the exception.'),
      'time_intervals?': type(type(OfficeHoursTimeIntervalSchema).array())
        .or('null')
        .describe(
          "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
        ),
      'recurring_annually?': type('boolean').describe(
        'Whether the exception repeats every year on the same date.',
      ),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'name?': type('string').describe(
        "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
      ),
      'time_zone_name?': type('string').describe(
        "The IANA time zone the schedule's hours are evaluated in.",
      ),
      'time_intervals?': type(OfficeHoursTimeIntervalSchema)
        .array()
        .describe(
          "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
        ),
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
  .input(type({ id: type('string') }))
  .output(type({ 'id?': 'string', 'object?': 'string', 'deleted?': 'boolean' }))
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
