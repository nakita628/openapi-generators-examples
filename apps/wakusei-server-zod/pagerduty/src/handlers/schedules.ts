import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AuditRecordResponseSchemaSchema,
  OverrideSchema,
  PaginationSchema,
  ScheduleSchema,
  UserSchema,
} from '../components'

export const getSchedules = os
  .route({
    method: 'GET',
    path: '/schedules',
    tags: ['Schedules'],
    summary: 'List schedules',
    description:
      'List the on-call schedules.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.read`\n',
    successDescription: 'A paginated array of schedule objects.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      query: z.string().exactOptional(),
      'include[]': z
        .enum(['schedule_layers', 'overrides_subschedule', 'final_schedule'])
        .exactOptional(),
      time_zone: z.string().exactOptional(),
      include_next_oncall_for_user: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      'team_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
    }),
  )
  .output(z.intersection(PaginationSchema, z.object({ schedules: z.array(ScheduleSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSchedules = os
  .route({
    method: 'POST',
    path: '/schedules',
    tags: ['Schedules'],
    summary: 'Create a schedule',
    description:
      'Create a new on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
    successStatus: 201,
    successDescription: 'The schedule object created.',
  })
  .input(
    z.object({ overflow: z.stringbool().default(false).exactOptional(), schedule: ScheduleSchema }),
  )
  .output(z.object({ schedule: ScheduleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchedulesId = os
  .route({
    method: 'GET',
    path: '/schedules/{id}',
    tags: ['Schedules'],
    summary: 'Get a schedule',
    description:
      'Show detailed information about a schedule, including entries for each layer.\nScoped OAuth requires: `schedules.read`\n',
    successDescription: 'The schedule object.',
  })
  .input(
    z.object({
      id: z.string(),
      time_zone: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      overflow: z.stringbool().default(false).exactOptional(),
      include_next_oncall_for_user: z.string().exactOptional(),
    }),
  )
  .output(z.object({ schedule: ScheduleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSchedulesId = os
  .route({
    method: 'PUT',
    path: '/schedules/{id}',
    tags: ['Schedules'],
    summary: 'Update a schedule',
    description:
      'Update an existing on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
    successDescription: 'The updated schedule.',
  })
  .input(
    z.object({
      id: z.string(),
      overflow: z.stringbool().default(false).exactOptional(),
      schedule: ScheduleSchema,
    }),
  )
  .output(z.object({ schedule: ScheduleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSchedulesId = os
  .route({
    method: 'DELETE',
    path: '/schedules/{id}',
    tags: ['Schedules'],
    summary: 'Delete a schedule',
    description:
      'Delete an on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
    successStatus: 204,
    successDescription: 'The schedule was deleted successfully.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchedulesIdAuditRecords = os
  .route({
    method: 'GET',
    path: '/schedules/{id}/audit/records',
    tags: ['Schedules'],
    summary: 'List audit records for a schedule',
    description:
      'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
    successDescription: 'Records matching the query criteria.',
  })
  .input(
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(AuditRecordResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchedulesIdOverrides = os
  .route({
    method: 'GET',
    path: '/schedules/{id}/overrides',
    tags: ['Schedules'],
    summary: 'List overrides',
    description:
      'List overrides for a given time range.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.read`\n',
    successStatus: 201,
    successDescription: 'The collection of override objects returned by the query.',
  })
  .input(
    z.object({
      id: z.string(),
      since: z.iso.datetime({ offset: true }),
      until: z.iso.datetime({ offset: true }),
      editable: z.stringbool().exactOptional(),
      overflow: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({ overrides: z.array(OverrideSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSchedulesIdOverrides = os
  .route({
    method: 'POST',
    path: '/schedules/{id}/overrides',
    tags: ['Schedules'],
    summary: 'Create one or more overrides',
    description:
      'Create one or more overrides, each for a specific user covering a specified time range. If you create an override on top of an existing override, the last created override will have priority.\n\nA Schedule determines the time periods that users are On-Call.\n\nNote: An older implementation of this endpoint only supported creating a single ocverride per request. That functionality is still supported, but deprecated and may be removed in the future.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
    successStatus: 201,
    successDescription:
      'A list of overrides requested and a status code indicating whether they were created or rejected',
  })
  .input(z.object({ id: z.string(), overrides: z.array(OverrideSchema).exactOptional() }))
  .output(
    z
      .array(
        z.object({
          status: z
            .number()
            .meta({
              description:
                'HTTP Status Code reflecting the result of creating this specific override, e.g. 201 for success, 400 for invalid parameters.',
            })
            .exactOptional(),
          errors: z
            .array(z.string())
            .meta({
              description:
                'If present, an array of strings representing human-readable explanations for errors found.',
            })
            .exactOptional(),
          override: OverrideSchema,
        }),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: '' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSchedulesIdOverridesOverrideId = os
  .route({
    method: 'DELETE',
    path: '/schedules/{id}/overrides/{override_id}',
    tags: ['Schedules'],
    summary: 'Delete an override',
    description:
      'Remove an override.\n\nYou cannot remove a past override.\n\nIf the override start time is before the current time, but the end time is after the current time, the override will be truncated to the current time.\n\nIf the override is truncated, the status code will be 200 OK, as opposed to a 204 No Content for a successful delete.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
    successDescription: 'The override was truncated.',
  })
  .input(z.object({ id: z.string(), override_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchedulesIdUsers = os
  .route({
    method: 'GET',
    path: '/schedules/{id}/users',
    tags: ['Schedules'],
    summary: 'List users on call.',
    description:
      'List all of the users on call in a given schedule for a given time range.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `users.read`\n',
    successDescription: 'The users on the given schedule.',
  })
  .input(
    z.object({
      id: z.string(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.object({ users: z.array(UserSchema).meta({ readOnly: true }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSchedulesPreview = os
  .route({
    method: 'POST',
    path: '/schedules/preview',
    tags: ['Schedules'],
    summary: 'Preview a schedule',
    description:
      'Preview what an on-call schedule would look like without saving it.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
    successDescription: 'What the schedule will look like if posted.',
  })
  .input(
    z.object({
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      overflow: z.stringbool().default(false).exactOptional(),
      schedule: ScheduleSchema,
    }),
  )
  .output(z.object({ schedule: ScheduleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
