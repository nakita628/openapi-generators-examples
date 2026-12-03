import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        time_tracking_entry_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TimeTrackingEntryBaseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimeTrackingEntriesTimeTrackingEntryGid: t.procedure
    .input(
      v.object({
        time_tracking_entry_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
        data: v.optional(UpdateTimeTrackingEntryRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: TimeTrackingEntryBaseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimeTrackingEntriesTimeTrackingEntryGid: t.procedure
    .input(v.object({ time_tracking_entry_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeTrackingEntries: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          task: v.string(),
          attributable_to: v.string(),
          portfolio: v.string(),
          user: v.string(),
          assignee: v.string(),
          workspace: v.string(),
          entered_on_start_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          entered_on_end_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          timesheet_approval_status: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          offset: v.string(),
          opt_fields: v.array(
            v.picklist([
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
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({ data: v.array(TimeTrackingEntryCompactSchema), next_page: NextPageSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
