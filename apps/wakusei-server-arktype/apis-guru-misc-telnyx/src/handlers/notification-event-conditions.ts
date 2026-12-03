import { os } from '@orpc/server'
import { type } from 'arktype'
import { NotificationEventConditionSchema, PaginationMetaSchema } from '../components'

export const getNotificationEventConditions = os
  .route({
    method: 'GET',
    path: '/notification_event_conditions',
    tags: ['Notifications'],
    summary: 'List all Notifications Events Conditions',
    description: 'Returns a list of your notifications events conditions.',
    successDescription: 'Returns a list of notification event conditions available.',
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
      'filter[associated_record_type][eq]?': type("'account' | 'phone_number'"),
    }),
  )
  .output(
    type({
      'data?': type(NotificationEventConditionSchema).array(),
      'meta?': PaginationMetaSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
