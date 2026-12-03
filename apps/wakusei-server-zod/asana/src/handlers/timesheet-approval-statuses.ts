import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      timesheet_approval_status_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TimesheetApprovalStatusResponseSchema.exactOptional() }))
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
    z.object({
      timesheet_approval_status_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
      data: UpdateTimesheetApprovalStatusRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TimesheetApprovalStatusResponseSchema.exactOptional() }))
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      workspace: z.string(),
      user: z.string().exactOptional(),
      from_date: z.iso.date().exactOptional(),
      to_date: z.iso.date().exactOptional(),
      approval_statuses: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(TimesheetApprovalStatusCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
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
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
      data: CreateTimesheetApprovalStatusRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: TimesheetApprovalStatusResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
