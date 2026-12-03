import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      start_date: type('string'),
      end_date: type('string'),
    }),
  )
  .output(type(EventSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      amount: type('number').describe(
        'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
      ),
      category_id: type('number.integer').describe(
        'The unique identifier of the category for the event.',
      ),
      date: type('string').describe('The starting date of the event.'),
      'note?': type('string').describe('A note for the event.'),
      'repeat_interval?': type('number.integer').describe('The repeat interval of the event.'),
      repeat_type: type(
        "'once' | 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'yearly' | 'each weekday'",
      ).describe('The repeat type of the event.'),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
