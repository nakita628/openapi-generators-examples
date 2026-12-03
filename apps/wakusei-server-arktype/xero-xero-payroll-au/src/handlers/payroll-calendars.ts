import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'where?': type('string'),
      'order?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type(PayrollCalendarSchema).array())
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
  .input(type({ PayrollCalendarID: type('string.uuid') }))
  .output(PayrollCalendarsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
