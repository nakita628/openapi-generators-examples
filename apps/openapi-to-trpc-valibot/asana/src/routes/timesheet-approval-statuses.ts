import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateTimesheetApprovalStatusRequestSchema,
  NextPageSchema,
  TimesheetApprovalStatusCompactSchema,
  TimesheetApprovalStatusResponseSchema,
  UpdateTimesheetApprovalStatusRequestSchema,
} from '../components'

const t = initTRPC.create()

export const timesheetApprovalStatusesRouter = t.router({
  getTimesheetApprovalStatusesTimesheetApprovalStatusGid: t.procedure
    .input(
      v.object({
        timesheet_approval_status_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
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
      }),
    )
    .output(v.partial(v.object({ data: TimesheetApprovalStatusResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimesheetApprovalStatusesTimesheetApprovalStatusGid: t.procedure
    .input(
      v.object({
        timesheet_approval_status_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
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
        data: v.optional(UpdateTimesheetApprovalStatusRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: TimesheetApprovalStatusResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimesheetApprovalStatuses: t.procedure
    .input(
      v.object({
        opt_pretty: v.optional(v.boolean()),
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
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
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(TimesheetApprovalStatusCompactSchema),
          next_page: NextPageSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetApprovalStatuses: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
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
          data: CreateTimesheetApprovalStatusRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: TimesheetApprovalStatusResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
