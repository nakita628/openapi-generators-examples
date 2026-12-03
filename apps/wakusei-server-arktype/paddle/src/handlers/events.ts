import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventSchema, EventTypeNameSchema, PaginatedMetaSchema } from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['Events'],
    summary: 'List events',
    description:
      'Returns a paginated list of events that have occurred in the last 90 days. Use the query parameters to page through results.\n\nEvents older than 90 days aren\'t retained.\n\nThis is sometimes referred to as "the event stream."',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': type('string'),
      'event_type?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventTypeNameSchema).array(),
        ),
      ),
      'filter?': type('string'),
      'to?': type('string'),
      'from?': type('string'),
    }),
  )
  .output(type({ data: type(EventSchema).array(), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
