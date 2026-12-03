import { os } from '@orpc/server'
import { type } from 'arktype'
import { CallEventSchema, PaginationMetaSchema } from '../components'

export const getCallEvents = os
  .route({
    method: 'GET',
    path: '/call_events',
    tags: ['Debugging'],
    summary: 'List call events',
    description:
      'Filters call events by given filter parameters. Events are ordered by `event_timestamp`. If filter for `call_leg_id` or `call_session_id` is not present, it only filters events from the last 24 hours.\n\n**Note**: Only one `filter[event_timestamp]` can be passed.\n',
    successDescription: 'Successful response with a list of call events.',
  })
  .input(
    type({
      'filter[call_leg_id]?': type('string.uuid'),
      'filter[call_session_id]?': type('string.uuid'),
      'filter[status]?': type("'delivered' | 'failed'"),
      'filter[type]?': type("'command' | 'webhook'"),
      'filter[event_timestamp][gt]?': type('string'),
      'filter[event_timestamp][gte]?': type('string'),
      'filter[event_timestamp][lt]?': type('string'),
      'filter[event_timestamp][lte]?': type('string'),
      'filter[event_timestamp][eq]?': type('string'),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'data?': type(CallEventSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
