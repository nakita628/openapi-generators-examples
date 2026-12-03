import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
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
  .input(
    v.object({
      PayrollCalendarID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PayRunCalendarObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
