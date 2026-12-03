import { os } from '@orpc/server'
import * as v from 'valibot'
import { PayrollCalendarSchema, PayrollCalendarsSchema } from '../components'

export const getPayrollCalendars = os
  .route({
    method: 'GET',
    path: '/PayrollCalendars',
    tags: ['PayrollAu'],
    summary: 'Retrieves payroll calendars',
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
  .output(PayrollCalendarsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayrollCalendars = os
  .route({
    method: 'POST',
    path: '/PayrollCalendars',
    tags: ['PayrollAu'],
    summary: 'Creates a Payroll Calendar',
    successDescription: 'A successful request',
  })
  .input(v.array(PayrollCalendarSchema))
  .output(PayrollCalendarsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPayrollCalendarsPayrollCalendarID = os
  .route({
    method: 'GET',
    path: '/PayrollCalendars/{PayrollCalendarID}',
    tags: ['PayrollAu'],
    summary: 'Retrieves payroll calendar by using a unique payroll calendar ID',
    successDescription: 'search results matching criteria',
  })
  .input(
    v.object({
      PayrollCalendarID: v.pipe(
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
  .output(PayrollCalendarsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
