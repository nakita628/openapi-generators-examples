import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': type('string'),
      'status?': type('string'),
      'startDate?': type('string'),
      'endDate?': type('string'),
      'sort?': type('string'),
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
  .input(type({ TimesheetID: type('string.uuid') }))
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
  .input(type({ TimesheetID: type('string.uuid') }))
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
    type({
      TimesheetID: type('string.uuid'),
      'timesheetLineID?': type('string.uuid').describe('The Xero identifier for a Timesheet Line'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The Date that this Timesheet Line is for (YYYY-MM-DD)'),
      earningsRateID: type('string.uuid').describe(
        'The Xero identifier for the Earnings Rate that the Timesheet is for',
      ),
      'trackingItemID?': type('string.uuid').describe(
        'The Xero identifier for the Tracking Item that the Timesheet is for',
      ),
      numberOfUnits: type('number').describe('The Number of Units of the Timesheet Line'),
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
  .input(type({ TimesheetID: type('string.uuid') }))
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
  .input(type({ TimesheetID: type('string.uuid') }))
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
    type({
      TimesheetID: type('string.uuid'),
      TimesheetLineID: type('string.uuid'),
      'timesheetLineID?': type('string.uuid').describe('The Xero identifier for a Timesheet Line'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The Date that this Timesheet Line is for (YYYY-MM-DD)'),
      earningsRateID: type('string.uuid').describe(
        'The Xero identifier for the Earnings Rate that the Timesheet is for',
      ),
      'trackingItemID?': type('string.uuid').describe(
        'The Xero identifier for the Tracking Item that the Timesheet is for',
      ),
      numberOfUnits: type('number').describe('The Number of Units of the Timesheet Line'),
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
  .input(type({ TimesheetID: type('string.uuid'), TimesheetLineID: type('string.uuid') }))
  .output(TimesheetLineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
