import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_tracking_entry_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(TimeTrackingEntryBaseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimeTrackingEntriesTimeTrackingEntryGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_tracking_entry_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(UpdateTimeTrackingEntryRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(TimeTrackingEntryBaseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimeTrackingEntriesTimeTrackingEntryGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_tracking_entry_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeTrackingEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          task: Schema.optionalKey(Schema.String),
          attributable_to: Schema.optionalKey(Schema.String),
          portfolio: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          assignee: Schema.optionalKey(Schema.String),
          workspace: Schema.optionalKey(Schema.String),
          entered_on_start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          entered_on_end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          timesheet_approval_status: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(TimeTrackingEntryCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
