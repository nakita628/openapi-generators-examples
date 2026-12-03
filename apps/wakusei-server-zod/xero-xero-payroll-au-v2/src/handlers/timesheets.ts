import { os } from '@orpc/server'
import * as z from 'zod'
import {
  TimesheetLineObjectSchema,
  TimesheetLineSchema,
  TimesheetObjectSchema,
  TimesheetSchema,
  TimesheetsSchema,
} from '../components'

export const getTimesheets = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(TimesheetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimesheets = os
  .route({
    method: 'POST',
    path: '/Timesheets',
    tags: ['PayrollAuV2'],
    summary: 'Creates a new timesheet',
    successDescription: 'search results matching criteria',
  })
  .input(TimesheetSchema)
  .output(TimesheetObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimesheetsTimesheetID = os
  .route({
    method: 'GET',
    path: '/Timesheets/{TimesheetID}',
    tags: ['PayrollAuV2'],
    summary: 'Retrieve a specific timesheet by using a unique timesheet ID',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ TimesheetID: z.uuid() }))
  .output(TimesheetObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTimesheetsTimesheetID = os
  .route({
    method: 'DELETE',
    path: '/Timesheets/{TimesheetID}',
    tags: ['PayrollAuV2'],
    summary: 'Deletes a specific timesheet',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ TimesheetID: z.uuid() }))
  .output(TimesheetLineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimesheetsTimesheetIDLines = os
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
      numberOfUnits: z.number().meta({ description: 'The Number of Units of the Timesheet Line' }),
    }),
  )
  .output(TimesheetLineObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimesheetsTimesheetIDApprove = os
  .route({
    method: 'POST',
    path: '/Timesheets/{TimesheetID}/Approve',
    tags: ['PayrollAuV2'],
    summary: 'Approves a specific timesheet',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ TimesheetID: z.uuid() }))
  .output(TimesheetObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimesheetsTimesheetIDRevertToDraft = os
  .route({
    method: 'POST',
    path: '/Timesheets/{TimesheetID}/RevertToDraft',
    tags: ['PayrollAuV2'],
    summary: 'Reverts a specific timesheet to draft',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ TimesheetID: z.uuid() }))
  .output(TimesheetObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTimesheetsTimesheetIDLinesTimesheetLineID = os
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
      numberOfUnits: z.number().meta({ description: 'The Number of Units of the Timesheet Line' }),
    }),
  )
  .output(TimesheetLineObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTimesheetsTimesheetIDLinesTimesheetLineID = os
  .route({
    method: 'DELETE',
    path: '/Timesheets/{TimesheetID}/Lines/{TimesheetLineID}',
    tags: ['PayrollAuV2'],
    summary: 'Deletes a specific timesheet line',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ TimesheetID: z.uuid(), TimesheetLineID: z.uuid() }))
  .output(TimesheetLineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
