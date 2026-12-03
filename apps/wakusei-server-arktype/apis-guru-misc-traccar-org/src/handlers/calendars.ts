import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'userId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(CalendarSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attributes?': type({}),
      'data?': type('string').describe('base64 encoded in iCalendar format'),
      'name?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
