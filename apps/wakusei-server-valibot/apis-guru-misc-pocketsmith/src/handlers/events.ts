import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      amount: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
          ),
          v.metadata({ examples: [11.5] }),
        ),
      ),
      behaviour: v.pipe(
        v.picklist(['one', 'forward', 'all']),
        v.description(
          'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
        ),
        v.metadata({ examples: ['all'] }),
      ),
      note: v.optional(
        v.pipe(
          v.string(),
          v.description('A note for the event.'),
          v.metadata({ examples: ['Need more beer.'] }),
        ),
      ),
      repeat_interval: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The repeat interval of the event.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      repeat_type: v.optional(
        v.pipe(
          v.picklist([
            'once',
            'daily',
            'weekly',
            'fortnightly',
            'monthly',
            'yearly',
            'each weekday',
          ]),
          v.description('The repeat type of the event.'),
          v.metadata({ examples: ['weekly'] }),
        ),
      ),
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
  .input(v.object({ id: v.string(), behaviour: v.picklist(['one', 'forward', 'all']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
