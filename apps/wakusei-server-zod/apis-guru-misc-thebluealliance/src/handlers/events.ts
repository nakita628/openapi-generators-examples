import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(EventSchema))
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
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(z.string()).meta({ description: 'Array of Event Keys' }))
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
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(EventSimpleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
