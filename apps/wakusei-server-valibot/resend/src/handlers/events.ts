import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(v.object({ identifier: v.string() }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsIdentifier = os
  .route({
    method: 'DELETE',
    path: '/events/{identifier}',
    tags: ['Events'],
    summary: 'Delete an event',
  })
  .input(v.object({ identifier: v.string() }))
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
    v.object({
      identifier: v.string(),
      schema: v.pipe(
        v.nullable(v.object({})),
        v.description(
          'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
        ),
      ),
    }),
  )
  .output(UpdateEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
