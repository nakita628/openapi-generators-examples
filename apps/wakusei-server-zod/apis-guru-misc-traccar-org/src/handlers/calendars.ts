import { os } from '@orpc/server'
import * as z from 'zod'
import { CalendarSchema } from '../components'

export const getCalendars = os
  .route({
    method: 'GET',
    path: '/calendars',
    tags: ['Calendars'],
    summary: 'Fetch a list of Calendars',
    description: 'Without params, it returns a list of Calendars the user has access to',
  })
  .input(
    z.object({
      all: z.stringbool().exactOptional(),
      userId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(CalendarSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCalendars = os
  .route({ method: 'POST', path: '/calendars', tags: ['Calendars'], summary: 'Create a Calendar' })
  .input(CalendarSchema)
  .output(CalendarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCalendarsId = os
  .route({
    method: 'PUT',
    path: '/calendars/{id}',
    tags: ['Calendars'],
    summary: 'Update a Calendar',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attributes: z.object({}).exactOptional(),
      data: z.string().meta({ description: 'base64 encoded in iCalendar format' }).exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(CalendarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCalendarsId = os
  .route({
    method: 'DELETE',
    path: '/calendars/{id}',
    tags: ['Calendars'],
    summary: 'Delete a Calendar',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
