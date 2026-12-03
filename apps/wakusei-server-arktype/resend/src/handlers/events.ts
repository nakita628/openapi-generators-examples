import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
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
  .input(type({ identifier: type('string') }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsIdentifier = os
  .route({
    method: 'DELETE',
    path: '/events/{identifier}',
    tags: ['Events'],
    summary: 'Delete an event',
  })
  .input(type({ identifier: type('string') }))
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
    type({
      identifier: type('string'),
      schema: type(type({}))
        .or('null')
        .describe(
          'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
        ),
    }),
  )
  .output(UpdateEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
