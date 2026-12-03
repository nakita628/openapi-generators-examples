import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListLogsResponseSchema, LogSchema } from '../components'

export const getLogs = os
  .route({ method: 'GET', path: '/logs', tags: ['Logs'], summary: 'Retrieve a list of logs' })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
    }),
  )
  .output(ListLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsLogId = os
  .route({
    method: 'GET',
    path: '/logs/{log_id}',
    tags: ['Logs'],
    summary: 'Retrieve a single log',
  })
  .input(type({ log_id: type('string.uuid') }))
  .output(LogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
