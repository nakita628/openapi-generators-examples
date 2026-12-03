import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  NextPageSchema,
  TimeTrackingEntryBaseSchema,
  TimeTrackingEntryCompactSchema,
  UpdateTimeTrackingEntryRequestSchema,
} from '../components'

const t = initTRPC.create()

export const timeTrackingEntriesRouter = t.router({
  getTimeTrackingEntriesTimeTrackingEntryGid: t.procedure
    .input(
      z.object({
        time_tracking_entry_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'approval_status',
              'assignee',
              'assignee.name',
              'attributable_to',
              'attributable_to.name',
              'attributable_to.resource_subtype',
              'billable_status',
              'categories',
              'categories.color',
              'categories.name',
              'created_at',
              'created_by',
              'created_by.name',
              'description',
              'duration_minutes',
              'entered_on',
              'task',
              'task.created_by',
              'task.name',
              'task.resource_subtype',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TimeTrackingEntryBaseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimeTrackingEntriesTimeTrackingEntryGid: t.procedure
    .input(
      z.object({
        time_tracking_entry_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'approval_status',
              'assignee',
              'assignee.name',
              'attributable_to',
              'attributable_to.name',
              'attributable_to.resource_subtype',
              'billable_status',
              'categories',
              'categories.color',
              'categories.name',
              'created_at',
              'created_by',
              'created_by.name',
              'description',
              'duration_minutes',
              'entered_on',
              'task',
              'task.created_by',
              'task.name',
              'task.resource_subtype',
            ]),
          )
          .exactOptional(),
        data: UpdateTimeTrackingEntryRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TimeTrackingEntryBaseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimeTrackingEntriesTimeTrackingEntryGid: t.procedure
    .input(
      z.object({ time_tracking_entry_gid: z.string(), opt_pretty: z.boolean().exactOptional() }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeTrackingEntries: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        task: z.string().exactOptional(),
        attributable_to: z.string().exactOptional(),
        portfolio: z.string().exactOptional(),
        user: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        entered_on_start_date: z.iso.date().exactOptional(),
        entered_on_end_date: z.iso.date().exactOptional(),
        timesheet_approval_status: z.string().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'assignee',
              'assignee.name',
              'attributable_to',
              'attributable_to.name',
              'attributable_to.resource_subtype',
              'categories',
              'categories.color',
              'categories.name',
              'created_by',
              'created_by.name',
              'duration_minutes',
              'entered_on',
              'offset',
              'path',
              'uri',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TimeTrackingEntryCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
