import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListNotificationsResponseSchema,
  NotificationSchema,
  NotificationSendOptionsSchema,
  NotificationSeveritySchema,
  OrderFieldSchema,
} from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    description: 'Deprecated alias for `GET /notifications`.',
    deprecated: true,
    successDescription: 'A page of notifications for the current user.',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'orderField?': OrderFieldSchema,
      'topic?': type('string'),
      'search?': type('string'),
      'read?': type("'true' | 'false'"),
      'saved?': type("'true' | 'false'"),
      'createdAfter?': type('string'),
      'minimumSeverity?': NotificationSeveritySchema,
    }),
  )
  .output(ListNotificationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post = os
  .route({
    method: 'POST',
    path: '/',
    description: 'Deprecated alias for `POST /notifications`.',
    deprecated: true,
    successDescription: 'The notifications that were created.',
  })
  .input(NotificationSendOptionsSchema)
  .output(type(NotificationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getId = os
  .route({
    method: 'GET',
    path: '/{id}',
    description: 'Deprecated alias for `GET /notifications/{id}`.',
    deprecated: true,
    successDescription: 'The requested notification.',
  })
  .input(type({ id: type('string') }))
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
