import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TimesheetLineObjectSchema,
  TimesheetLineSchema,
  TimesheetObjectSchema,
  TimesheetSchema,
  TimesheetsSchema,
} from '../components'

const t = initTRPC.create()

export const TimesheetsRouter = t.router({
  getTimesheets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimesheetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheets: t.procedure
    .input(Schema.toStandardSchemaV1(TimesheetSchema))
    .output(Schema.toStandardSchemaV1(TimesheetObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimesheetsTimesheetID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimesheetObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimesheetsTimesheetID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimesheetLineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetsTimesheetIDLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TimesheetID: Schema.String.check(Schema.isUUID()),
          timesheetLineID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Xero identifier for a Timesheet Line',
            }),
          ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The Date that this Timesheet Line is for (YYYY-MM-DD)' }),
          earningsRateID: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The Xero identifier for the Earnings Rate that the Timesheet is for',
          }),
          trackingItemID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Xero identifier for the Tracking Item that the Timesheet is for',
            }),
          ),
          numberOfUnits: Schema.Number.annotate({
            description: 'The Number of Units of the Timesheet Line',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimesheetLineObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetsTimesheetIDApprove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimesheetObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetsTimesheetIDRevertToDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimesheetObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimesheetsTimesheetIDLinesTimesheetLineID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TimesheetID: Schema.String.check(Schema.isUUID()),
          TimesheetLineID: Schema.String.check(Schema.isUUID()),
          timesheetLineID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Xero identifier for a Timesheet Line',
            }),
          ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The Date that this Timesheet Line is for (YYYY-MM-DD)' }),
          earningsRateID: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The Xero identifier for the Earnings Rate that the Timesheet is for',
          }),
          trackingItemID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Xero identifier for the Tracking Item that the Timesheet is for',
            }),
          ),
          numberOfUnits: Schema.Number.annotate({
            description: 'The Number of Units of the Timesheet Line',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimesheetLineObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimesheetsTimesheetIDLinesTimesheetLineID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TimesheetID: Schema.String.check(Schema.isUUID()),
          TimesheetLineID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimesheetLineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
