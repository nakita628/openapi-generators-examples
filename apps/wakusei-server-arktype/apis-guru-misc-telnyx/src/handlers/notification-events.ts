import { os } from '@orpc/server'
import { type } from 'arktype'
import { NotificationEventSchema, PaginationMetaSchema } from '../components'

export const getNotificationEvents = os
  .route({
    method: 'GET',
    path: '/notification_events',
    tags: ['Notifications'],
    summary: 'List all Notifications Events',
    description: 'Returns a list of your notifications events.',
    successDescription: 'Returns a list of notification events available.',
  })
  .input(
    type({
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
  .output(type({ 'data?': type(NotificationEventSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
