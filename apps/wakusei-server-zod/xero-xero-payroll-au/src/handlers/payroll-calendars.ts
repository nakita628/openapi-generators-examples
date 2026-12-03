import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.array(PayrollCalendarSchema))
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
    z.object({
      PayrollCalendarID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    }),
  )
  .output(PayrollCalendarsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
