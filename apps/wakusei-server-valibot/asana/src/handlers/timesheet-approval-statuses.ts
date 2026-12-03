import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateTimesheetApprovalStatusRequestSchema,
  NextPageSchema,
  TimesheetApprovalStatusCompactSchema,
  TimesheetApprovalStatusResponseSchema,
  UpdateTimesheetApprovalStatusRequestSchema,
} from '../components'

export const getTimesheetApprovalStatusesTimesheetApprovalStatusGid = os
  .route({
    method: 'GET',
    path: '/timesheet_approval_statuses/{timesheet_approval_status_gid}',
    tags: ['Timesheet approval statuses'],
    summary: 'Get a timesheet approval status',
    description:
      '<b>Required scope: </b><code>timesheet_approval_statuses:read</code>\n\nReturns the complete timesheet approval status record for a single timesheet approval status.',
    successDescription: 'Successfully retrieved the requested timesheet approval status.',
  })
  .input(
    v.object({
      timesheet_approval_status_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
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
            v.picklist([
              'approval_status',
              'created_at',
              'end_date',
              'start_date',
              'user',
              'user.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: TimesheetApprovalStatusResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTimesheetApprovalStatusesTimesheetApprovalStatusGid = os
  .route({
    method: 'PUT',
    path: '/timesheet_approval_statuses/{timesheet_approval_status_gid}',
    tags: ['Timesheet approval statuses'],
    summary: 'Update a timesheet approval status',
    description:
      '<b>Required scope: </b><code>timesheet_approval_statuses:write</code>\n\nUpdates the approval status of a timesheet approval status. The update supports state transitions such as submitting, recalling submission, approving, and rejecting. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged. Invalid transitions will result in a 400 error.',
    successDescription: 'Successfully updated the requested timesheet approval status.',
  })
  .input(
    v.object({
      timesheet_approval_status_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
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
            v.picklist([
              'approval_status',
              'created_at',
              'end_date',
              'start_date',
              'user',
              'user.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
      data: v.optional(UpdateTimesheetApprovalStatusRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: TimesheetApprovalStatusResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimesheetApprovalStatuses = os
  .route({
    method: 'GET',
    path: '/timesheet_approval_statuses',
    tags: ['Timesheet approval statuses'],
    summary: 'Get multiple timesheet approval statuses',
    description:
      '<b>Required scope: </b><code>timesheet_approval_statuses:read</code>\n\nReturns a list of timesheet approval statuses filtered by workspace and optionally by user, date range, or approval status.',
    successDescription: 'Successfully retrieved the requested timesheet approval statuses.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      workspace: v.string(),
      user: v.optional(v.string()),
      from_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      to_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      approval_statuses: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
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
            v.picklist([
              'approval_status',
              'created_at',
              'end_date',
              'offset',
              'path',
              'start_date',
              'uri',
              'user',
              'user.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(TimesheetApprovalStatusCompactSchema), next_page: NextPageSchema }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimesheetApprovalStatuses = os
  .route({
    method: 'POST',
    path: '/timesheet_approval_statuses',
    tags: ['Timesheet approval statuses'],
    summary: 'Create a timesheet approval status',
    description:
      "<b>Required scope: </b><code>timesheet_approval_statuses:write</code>\n\nCreates a new timesheet approval status for a user's timesheet week. The start_date must be a Monday or Sunday, and end_date must be the last day of that week (Sunday for a Monday start, Saturday for a Sunday start).\nReturns the created timesheet approval status record.",
    successStatus: 201,
    successDescription: 'Successfully created a timesheet approval status.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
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
            v.picklist([
              'approval_status',
              'created_at',
              'end_date',
              'start_date',
              'user',
              'user.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      ),
      data: v.optional(CreateTimesheetApprovalStatusRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: TimesheetApprovalStatusResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
