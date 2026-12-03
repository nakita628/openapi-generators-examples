import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        status: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(TimesheetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheets: t.procedure
    .input(TimesheetSchema)
    .output(TimesheetObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimesheetsTimesheetID: t.procedure
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimesheetsTimesheetID: t.procedure
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetLineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetsTimesheetIDLines: t.procedure
    .input(
      z.object({
        TimesheetID: z.uuid(),
        timesheetLineID: z
          .uuid()
          .meta({ description: 'The Xero identifier for a Timesheet Line' })
          .exactOptional(),
        date: z.iso
          .date()
          .meta({ description: 'The Date that this Timesheet Line is for (YYYY-MM-DD)' }),
        earningsRateID: z
          .uuid()
          .meta({
            description: 'The Xero identifier for the Earnings Rate that the Timesheet is for',
          }),
        trackingItemID: z
          .uuid()
          .meta({
            description: 'The Xero identifier for the Tracking Item that the Timesheet is for',
          })
          .exactOptional(),
        numberOfUnits: z
          .number()
          .meta({ description: 'The Number of Units of the Timesheet Line' }),
      }),
    )
    .output(TimesheetLineObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetsTimesheetIDApprove: t.procedure
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetsTimesheetIDRevertToDraft: t.procedure
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimesheetsTimesheetIDLinesTimesheetLineID: t.procedure
    .input(
      z.object({
        TimesheetID: z.uuid(),
        TimesheetLineID: z.uuid(),
        timesheetLineID: z
          .uuid()
          .meta({ description: 'The Xero identifier for a Timesheet Line' })
          .exactOptional(),
        date: z.iso
          .date()
          .meta({ description: 'The Date that this Timesheet Line is for (YYYY-MM-DD)' }),
        earningsRateID: z
          .uuid()
          .meta({
            description: 'The Xero identifier for the Earnings Rate that the Timesheet is for',
          }),
        trackingItemID: z
          .uuid()
          .meta({
            description: 'The Xero identifier for the Tracking Item that the Timesheet is for',
          })
          .exactOptional(),
        numberOfUnits: z
          .number()
          .meta({ description: 'The Number of Units of the Timesheet Line' }),
      }),
    )
    .output(TimesheetLineObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimesheetsTimesheetIDLinesTimesheetLineID: t.procedure
    .input(z.object({ TimesheetID: z.uuid(), TimesheetLineID: z.uuid() }))
    .output(TimesheetLineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
