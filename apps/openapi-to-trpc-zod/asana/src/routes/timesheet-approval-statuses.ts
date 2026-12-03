import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        timesheet_approval_status_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TimesheetApprovalStatusResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimesheetApprovalStatusesTimesheetApprovalStatusGid: t.procedure
    .input(
      z.object({
        timesheet_approval_status_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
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
          )
          .exactOptional(),
        data: UpdateTimesheetApprovalStatusRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TimesheetApprovalStatusResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimesheetApprovalStatuses: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        workspace: z.string(),
        user: z.string().exactOptional(),
        from_date: z.iso.date().exactOptional(),
        to_date: z.iso.date().exactOptional(),
        approval_statuses: z.string().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .array(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetApprovalStatuses: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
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
          )
          .exactOptional(),
        data: CreateTimesheetApprovalStatusRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TimesheetApprovalStatusResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
