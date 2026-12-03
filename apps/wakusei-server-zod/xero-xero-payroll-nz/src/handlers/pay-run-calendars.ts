import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ PayrollCalendarID: z.uuid() }))
  .output(PayRunCalendarObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
