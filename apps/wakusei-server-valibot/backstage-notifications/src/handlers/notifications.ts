import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      orderField: v.optional(OrderFieldSchema),
      topic: v.optional(v.string()),
      search: v.optional(v.string()),
      read: v.optional(v.picklist(['true', 'false'])),
      saved: v.optional(v.picklist(['true', 'false'])),
      createdAfter: v.optional(v.string()),
      minimumSeverity: v.optional(NotificationSeveritySchema),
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
  .output(v.array(NotificationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsUpdate = os
  .route({
    method: 'POST',
    path: '/notifications/update',
    description: 'Mark notifications as read/unread or saved/unsaved.',
    successDescription: 'The notifications that were updated.',
  })
  .input(UpdateNotificationsRequestSchema)
  .output(v.array(NotificationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsId = os
  .route({
    method: 'GET',
    path: '/notifications/{id}',
    description: 'Get a single notification by id for the current user.',
    successDescription: 'The requested notification.',
  })
  .input(v.object({ id: v.string() }))
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
