import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      timesheet_approval_status_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'approval_status' | 'created_at' | 'end_date' | 'start_date' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': TimesheetApprovalStatusResponseSchema }))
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
    type({
      timesheet_approval_status_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'approval_status' | 'created_at' | 'end_date' | 'start_date' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      ),
      'data?': UpdateTimesheetApprovalStatusRequestSchema,
    }),
  )
  .output(type({ 'data?': TimesheetApprovalStatusResponseSchema }))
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
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      workspace: type('string'),
      'user?': type('string'),
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'approval_statuses?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'approval_status' | 'created_at' | 'end_date' | 'offset' | 'path' | 'start_date' | 'uri' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(
    type({
      'data?': type(TimesheetApprovalStatusCompactSchema).array(),
      'next_page?': NextPageSchema,
    }),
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
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'approval_status' | 'created_at' | 'end_date' | 'start_date' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      ),
      'data?': CreateTimesheetApprovalStatusRequestSchema,
    }),
  )
  .output(type({ 'data?': TimesheetApprovalStatusResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
