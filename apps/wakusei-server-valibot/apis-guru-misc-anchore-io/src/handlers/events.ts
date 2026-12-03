import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      source_servicename: v.optional(v.string()),
      source_hostid: v.optional(v.string()),
      event_type: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-_.*]+$/))),
      resource_type: v.optional(v.string()),
      resource_id: v.optional(v.string()),
      level: v.optional(v.string()),
      since: v.optional(v.string()),
      before: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .input(
    v.object({
      before: v.optional(v.string()),
      since: v.optional(v.string()),
      level: v.optional(v.string()),
    }),
  )
  .output(v.array(v.string()))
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
  .input(v.object({ eventId: v.string() }))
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
  .input(v.object({ eventId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
