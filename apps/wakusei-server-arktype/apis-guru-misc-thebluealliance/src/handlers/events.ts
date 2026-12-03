import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(EventSchema).array())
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
    type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type('string[]').describe('Array of Event Keys'))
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
    type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(EventSimpleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
