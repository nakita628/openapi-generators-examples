import { os } from '@orpc/server'
import * as z from 'zod'
import { EventSchema } from '../components'

export const getScenariosIdEvents = os
  .route({
    method: 'GET',
    path: '/scenarios/{id}/events',
    tags: ['Events'],
    summary: 'List events in scenario.',
    description: 'Lists events belonging to a scenario by their ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      start_date: z.string(),
      end_date: z.string(),
    }),
  )
  .output(z.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScenariosIdEvents = os
  .route({
    method: 'POST',
    path: '/scenarios/{id}/events',
    tags: ['Events'],
    summary: 'Create event in scenario',
    description: 'Creates an event in a scenario by its ID.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      amount: z
        .number()
        .meta({
          description:
            'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
          examples: [11.5],
        }),
      category_id: z
        .int()
        .meta({
          description: 'The unique identifier of the category for the event.',
          examples: [42],
        }),
      date: z
        .string()
        .meta({ description: 'The starting date of the event.', examples: ['2020-10-27'] }),
      note: z
        .string()
        .meta({
          description: 'A note for the event.',
          examples: ['New beers for sampling over the weekends.'],
        })
        .exactOptional(),
      repeat_interval: z
        .int()
        .default(1)
        .meta({ description: 'The repeat interval of the event.', examples: [1] })
        .exactOptional(),
      repeat_type: z
        .enum(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'])
        .meta({ description: 'The repeat type of the event.', examples: ['weekly'] }),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
