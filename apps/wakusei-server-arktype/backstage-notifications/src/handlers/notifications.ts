import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListNotificationsResponseSchema,
  NotificationSchema,
  NotificationSendOptionsSchema,
  NotificationSeveritySchema,
  OrderFieldSchema,
  UpdateNotificationsRequestSchema,
} from '../components'

export const getNotifications = os
  .route({
    method: 'GET',
    path: '/notifications',
    description: 'List notifications for the current user.',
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

export const postNotifications = os
  .route({
    method: 'POST',
    path: '/notifications',
    description: 'Send a notification to one or more recipients (service credentials required).',
    successDescription: 'The notifications that were created.',
  })
  .input(NotificationSendOptionsSchema)
  .output(type(NotificationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsUpdate = os
  .route({
    method: 'POST',
    path: '/notifications/update',
    description: 'Mark notifications as read/unread or saved/unsaved.',
    successDescription: 'The notifications that were updated.',
  })
  .input(UpdateNotificationsRequestSchema)
  .output(type(NotificationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsId = os
  .route({
    method: 'GET',
    path: '/notifications/{id}',
    description: 'Get a single notification by id for the current user.',
    successDescription: 'The requested notification.',
  })
  .input(type({ id: type('string') }))
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
