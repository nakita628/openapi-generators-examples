import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  TimesheetLineObjectSchema,
  TimesheetLineSchema,
  TimesheetObjectSchema,
  TimesheetSchema,
  TimesheetsSchema,
} from './components'

export const contract = {
  getTimesheets: oc
    .route({
      method: 'GET',
      path: '/Timesheets',
      tags: ['PayrollAuV2'],
      summary: 'Retrieves timesheets',
      successDescription: 'search results matching criteria',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        status: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(TimesheetsSchema),
  postTimesheets: oc
    .route({
      method: 'POST',
      path: '/Timesheets',
      tags: ['PayrollAuV2'],
      summary: 'Creates a new timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(TimesheetSchema)
    .output(TimesheetObjectSchema),
  getTimesheetsTimesheetID: oc
    .route({
      method: 'GET',
      path: '/Timesheets/{TimesheetID}',
      tags: ['PayrollAuV2'],
      summary: 'Retrieve a specific timesheet by using a unique timesheet ID',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetObjectSchema),
  deleteTimesheetsTimesheetID: oc
    .route({
      method: 'DELETE',
      path: '/Timesheets/{TimesheetID}',
      tags: ['PayrollAuV2'],
      summary: 'Deletes a specific timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetLineSchema),
  postTimesheetsTimesheetIDLines: oc
    .route({
      method: 'POST',
      path: '/Timesheets/{TimesheetID}/Lines',
      tags: ['PayrollAuV2'],
      summary: 'Creates a new timesheet line for a specific timesheet using a unique timesheet ID',
      successDescription: 'search results matching criteria',
    })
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
    .output(TimesheetLineObjectSchema),
  postTimesheetsTimesheetIDApprove: oc
    .route({
      method: 'POST',
      path: '/Timesheets/{TimesheetID}/Approve',
      tags: ['PayrollAuV2'],
      summary: 'Approves a specific timesheet',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetObjectSchema),
  postTimesheetsTimesheetIDRevertToDraft: oc
    .route({
      method: 'POST',
      path: '/Timesheets/{TimesheetID}/RevertToDraft',
      tags: ['PayrollAuV2'],
      summary: 'Reverts a specific timesheet to draft',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ TimesheetID: z.uuid() }))
    .output(TimesheetObjectSchema),
  putTimesheetsTimesheetIDLinesTimesheetLineID: oc
    .route({
      method: 'PUT',
      path: '/Timesheets/{TimesheetID}/Lines/{TimesheetLineID}',
      tags: ['PayrollAuV2'],
      summary: 'Updates a specific timesheet line for a specific timesheet',
      successDescription: 'search results matching criteria',
    })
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
    .output(TimesheetLineObjectSchema),
  deleteTimesheetsTimesheetIDLinesTimesheetLineID: oc
    .route({
      method: 'DELETE',
      path: '/Timesheets/{TimesheetID}/Lines/{TimesheetLineID}',
      tags: ['PayrollAuV2'],
      summary: 'Deletes a specific timesheet line',
      successDescription: 'search results matching criteria',
    })
    .input(z.object({ TimesheetID: z.uuid(), TimesheetLineID: z.uuid() }))
    .output(TimesheetLineSchema),
}
