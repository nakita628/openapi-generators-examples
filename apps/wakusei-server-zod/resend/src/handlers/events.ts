import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateEventRequestSchema,
  CreateEventResponseSchema,
  EventSchema,
  ListEventsResponseSchema,
  RemoveEventResponseSchema,
  SendEventRequestSchema,
  SendEventResponseSchema,
  UpdateEventResponseSchema,
} from '../components'

export const getEvents = os
  .route({ method: 'GET', path: '/events', tags: ['Events'], summary: 'Retrieve a list of events' })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
    }),
  )
  .output(ListEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvents = os
  .route({
    method: 'POST',
    path: '/events',
    tags: ['Events'],
    summary: 'Create an event',
    successStatus: 201,
  })
  .input(CreateEventRequestSchema)
  .output(CreateEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsSend = os
  .route({
    method: 'POST',
    path: '/events/send',
    tags: ['Events'],
    summary: 'Send an event',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(SendEventRequestSchema)
  .output(SendEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsIdentifier = os
  .route({
    method: 'GET',
    path: '/events/{identifier}',
    tags: ['Events'],
    summary: 'Retrieve a single event',
  })
  .input(z.object({ identifier: z.string() }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsIdentifier = os
  .route({
    method: 'DELETE',
    path: '/events/{identifier}',
    tags: ['Events'],
    summary: 'Delete an event',
  })
  .input(z.object({ identifier: z.string() }))
  .output(RemoveEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsIdentifier = os
  .route({
    method: 'PATCH',
    path: '/events/{identifier}',
    tags: ['Events'],
    summary: 'Update an event',
  })
  .input(
    z.object({
      identifier: z.string(),
      schema: z
        .object({})
        .nullable()
        .meta({
          description:
            'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
        }),
    }),
  )
  .output(UpdateEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
