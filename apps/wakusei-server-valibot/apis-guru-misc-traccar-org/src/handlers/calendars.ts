import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      userId: v.optional(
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
  .output(v.array(CalendarSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      attributes: v.optional(v.partial(v.object({}))),
      data: v.optional(v.pipe(v.string(), v.description('base64 encoded in iCalendar format'))),
      name: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
