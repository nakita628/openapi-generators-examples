import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PayRunCalendarObjectSchema,
  PayRunCalendarSchema,
  PayRunCalendarsSchema,
} from '../components'

export const getPayRunCalendars = os
  .route({
    method: 'GET',
    path: '/PayRunCalendars',
    tags: ['PayrollNz'],
    summary: 'Retrieves payrun calendars',
    successDescription: 'search results matching criteria',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PayRunCalendarsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayRunCalendars = os
  .route({
    method: 'POST',
    path: '/PayRunCalendars',
    tags: ['PayrollNz'],
    summary: 'Creates a new payrun calendar',
    successDescription: 'search results matching criteria',
  })
  .input(PayRunCalendarSchema)
  .output(PayRunCalendarObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPayRunCalendarsPayrollCalendarID = os
  .route({
    method: 'GET',
    path: '/PayRunCalendars/{PayrollCalendarID}',
    tags: ['PayrollNz'],
    summary: 'Retrieves a specific payrun calendar by using a unique payroll calendar ID',
    successDescription: 'search results matching criteria',
  })
  .input(type({ PayrollCalendarID: type('string.uuid') }))
  .output(PayRunCalendarObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
