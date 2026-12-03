import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventSchema } from '../components'

export const getEventsId = os
  .route({
    method: 'GET',
    path: '/events/{id}',
    tags: ['Events'],
    summary: 'Get event',
    description: 'Gets a particular event by its ID.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventsId = os
  .route({
    method: 'PUT',
    path: '/events/{id}',
    tags: ['Events'],
    summary: 'Update event',
    description: 'Updates an event by its ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string'),
      'amount?': type('number').describe(
        'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
      ),
      behaviour: type("'one' | 'forward' | 'all'").describe(
        'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
      ),
      'note?': type('string').describe('A note for the event.'),
      'repeat_interval?': type('number.integer').describe('The repeat interval of the event.'),
      'repeat_type?': type(
        "'once' | 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'yearly' | 'each weekday'",
      ).describe('The repeat type of the event.'),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsId = os
  .route({
    method: 'DELETE',
    path: '/events/{id}',
    tags: ['Events'],
    summary: 'Delete event',
    description: 'Deletes an event by its ID.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ id: type('string'), behaviour: type("'one' | 'forward' | 'all'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
