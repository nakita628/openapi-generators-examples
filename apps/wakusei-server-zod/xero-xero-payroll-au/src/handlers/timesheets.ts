import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      where: z.string().exactOptional(),
      order: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.array(TimesheetSchema))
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
  .input(
    z.object({
      TimesheetID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    }),
  )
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
  .input(
    z.object({
      TimesheetID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    }),
  )
  .output(TimesheetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
