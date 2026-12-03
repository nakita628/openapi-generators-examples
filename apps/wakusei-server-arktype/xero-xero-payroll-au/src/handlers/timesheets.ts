import { os } from '@orpc/server'
import { type } from 'arktype'
import { TimesheetObjectSchema, TimesheetSchema, TimesheetsSchema } from '../components'

export const getTimesheets = os
  .route({
    method: 'GET',
    path: '/Timesheets',
    tags: ['PayrollAu'],
    summary: 'Retrieves timesheets',
    successDescription: 'search results matching criteria',
  })
  .input(
    type({
      'where?': type('string'),
      'order?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(TimesheetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimesheets = os
  .route({
    method: 'POST',
    path: '/Timesheets',
    tags: ['PayrollAu'],
    summary: 'Creates a timesheet',
    successDescription: 'A successful request',
  })
  .input(type(TimesheetSchema).array())
  .output(TimesheetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimesheetsTimesheetID = os
  .route({
    method: 'GET',
    path: '/Timesheets/{TimesheetID}',
    tags: ['PayrollAu'],
    summary: 'Retrieves a timesheet by using a unique timesheet id',
    successDescription: 'search results matching criteria',
  })
  .input(type({ TimesheetID: type('string.uuid') }))
  .output(TimesheetObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTimesheetsTimesheetID = os
  .route({
    method: 'POST',
    path: '/Timesheets/{TimesheetID}',
    tags: ['PayrollAu'],
    summary: 'Updates a timesheet',
    description: 'Update properties on a single timesheet',
    successDescription: 'A successful request',
  })
  .input(type({ TimesheetID: type('string.uuid') }))
  .output(TimesheetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
