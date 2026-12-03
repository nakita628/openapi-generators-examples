import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      amount: z
        .number()
        .meta({
          description:
            'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
          examples: [11.5],
        })
        .exactOptional(),
      behaviour: z
        .enum(['one', 'forward', 'all'])
        .meta({
          description:
            'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
          examples: ['all'],
        }),
      note: z
        .string()
        .meta({ description: 'A note for the event.', examples: ['Need more beer.'] })
        .exactOptional(),
      repeat_interval: z
        .int()
        .meta({ description: 'The repeat interval of the event.', examples: [1] })
        .exactOptional(),
      repeat_type: z
        .enum(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'])
        .meta({ description: 'The repeat type of the event.', examples: ['weekly'] })
        .exactOptional(),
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
  .input(z.object({ id: z.string(), behaviour: z.enum(['one', 'forward', 'all']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
