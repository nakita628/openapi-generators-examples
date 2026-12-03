import { os } from '@orpc/server'
import { type } from 'arktype'
import { ExternalEventEntitySchema } from '../components'

export const getExternalEvents = os
  .route({
    method: 'GET',
    path: '/external_events',
    tags: ['external_events'],
    summary: 'List External Events',
    description: 'List External Events',
    successDescription: 'A list of ExternalEvents objects.',
  })
  .input(
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    }),
  )
  .output(type(ExternalEventEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExternalEvents = os
  .route({
    method: 'POST',
    path: '/external_events',
    tags: ['external_events'],
    summary: 'Create External Event',
    description: 'Create External Event',
    successStatus: 201,
    successDescription: 'The ExternalEvents object.',
  })
  .output(ExternalEventEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalEventsId = os
  .route({
    method: 'GET',
    path: '/external_events/{id}',
    tags: ['external_events'],
    summary: 'Show External Event',
    description: 'Show External Event',
    successDescription: 'The ExternalEvents object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ExternalEventEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
