import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventIncludeSchema, EventListSchema, EventSchema } from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['events'],
    summary: 'Event List',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Return events marked as deleted?'),
      'before?': type('string').describe(
        'Limit results to those starting before a given datetime.',
      ),
      'after?': type('string').describe('Limit results to those starting before a given datetime.'),
      'require_bills?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Limit results to events with associated bills.'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventIncludeSchema).array(),
        )
        .describe('Additional includes for the Event response.'),
      'apikey?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(EventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventId = os
  .route({
    method: 'GET',
    path: '/events/{event_id}',
    tags: ['events'],
    summary: 'Event Detail',
    description: 'Get details on a single event by ID.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      event_id: type('string'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventIncludeSchema).array(),
        )
        .describe('Additional includes for the Event response.'),
      'apikey?': type('string'),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
