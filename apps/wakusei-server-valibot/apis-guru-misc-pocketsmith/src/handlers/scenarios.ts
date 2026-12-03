import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      start_date: v.string(),
      end_date: v.string(),
    }),
  )
  .output(v.array(EventSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      amount: v.pipe(
        v.number(),
        v.description(
          'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
        ),
        v.metadata({ examples: [11.5] }),
      ),
      category_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique identifier of the category for the event.'),
        v.metadata({ examples: [42] }),
      ),
      date: v.pipe(
        v.string(),
        v.description('The starting date of the event.'),
        v.metadata({ examples: ['2020-10-27'] }),
      ),
      note: v.optional(
        v.pipe(
          v.string(),
          v.description('A note for the event.'),
          v.metadata({ examples: ['New beers for sampling over the weekends.'] }),
        ),
      ),
      repeat_interval: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The repeat interval of the event.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      repeat_type: v.pipe(
        v.picklist(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday']),
        v.description('The repeat type of the event.'),
        v.metadata({ examples: ['weekly'] }),
      ),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
