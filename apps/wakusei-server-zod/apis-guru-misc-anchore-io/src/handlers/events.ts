import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      source_servicename: z.string().exactOptional(),
      source_hostid: z.string().exactOptional(),
      event_type: z
        .string()
        .regex(/^[a-z0-9-_.*]+$/)
        .exactOptional(),
      resource_type: z.string().exactOptional(),
      resource_id: z.string().exactOptional(),
      level: z.string().exactOptional(),
      since: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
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
    z.object({
      before: z.string().exactOptional(),
      since: z.string().exactOptional(),
      level: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.string()))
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
  .input(z.object({ eventId: z.string() }))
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
  .input(z.object({ eventId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
