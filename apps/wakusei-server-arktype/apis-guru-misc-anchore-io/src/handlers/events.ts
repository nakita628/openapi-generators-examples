import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventResponseSchema, EventsListSchema } from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['Events'],
    summary: 'List Events',
    description:
      'Returns a paginated list of events in the descending order of their occurrence. Optional query parameters may be used for filtering results',
    successDescription: 'Paginated list of event records and the next token',
  })
  .input(
    type({
      'source_servicename?': type('string'),
      'source_hostid?': type('string'),
      'event_type?': type('string').and(/^[a-z0-9-_.*]+$/),
      'resource_type?': type('string'),
      'resource_id?': type('string'),
      'level?': type('string'),
      'since?': type('string'),
      'before?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(EventsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEvents = os
  .route({
    method: 'DELETE',
    path: '/events',
    tags: ['Events'],
    summary: 'Delete Events',
    description: 'Delete all or a subset of events filtered using the optional query parameters',
    successDescription: 'List of deleted event IDs',
  })
  .input(type({ 'before?': type('string'), 'since?': type('string'), 'level?': type('string') }))
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventId = os
  .route({
    method: 'GET',
    path: '/events/{eventId}',
    tags: ['Events'],
    summary: 'Get Event',
    description: 'Lookup an event by its event ID',
    successDescription: 'Single event record',
  })
  .input(type({ eventId: type('string') }))
  .output(EventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsEventId = os
  .route({
    method: 'DELETE',
    path: '/events/{eventId}',
    tags: ['Events'],
    summary: 'Delete Event',
    description: 'Delete an event by its event ID',
    successDescription: 'Delete success',
  })
  .input(type({ eventId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
