import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      where: v.optional(v.string()),
      order: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(v.array(TimesheetSchema))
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
    v.object({
      TimesheetID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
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
    v.object({
      TimesheetID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
  )
  .output(TimesheetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
