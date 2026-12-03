import { os } from '@orpc/server'
import * as v from 'valibot'
import { EventSchema, EventSimpleSchema } from '../components'

export const getEventsYear = os
  .route({
    method: 'GET',
    path: '/events/{year}',
    tags: ['event', 'list'],
    description: 'Gets a list of events in the given year.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsYearKeys = os
  .route({
    method: 'GET',
    path: '/events/{year}/keys',
    tags: ['event', 'list'],
    description: 'Gets a list of event keys in the given year.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.array(v.string()), v.description('Array of Event Keys')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsYearSimple = os
  .route({
    method: 'GET',
    path: '/events/{year}/simple',
    tags: ['event', 'list'],
    description: 'Gets a short-form list of events in the given year.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(EventSimpleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
