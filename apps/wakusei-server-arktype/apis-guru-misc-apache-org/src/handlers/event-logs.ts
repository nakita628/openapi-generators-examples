import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventLogCollectionSchema, EventLogSchema } from '../components'

export const getEventLogs = os
  .route({
    method: 'GET',
    path: '/eventLogs',
    tags: ['EventLog'],
    summary: 'List log entries',
    description: 'List log entries from event log.',
    successDescription: 'Success.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('string'),
    }),
  )
  .output(EventLogCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventLogsEventLogId = os
  .route({
    method: 'GET',
    path: '/eventLogs/{event_log_id}',
    tags: ['EventLog'],
    summary: 'Get a log entry',
    successDescription: 'Success.',
  })
  .input(
    type({
      event_log_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(EventLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
