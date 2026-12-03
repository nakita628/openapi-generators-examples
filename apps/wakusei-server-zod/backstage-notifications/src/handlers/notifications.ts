import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      orderField: OrderFieldSchema.exactOptional(),
      topic: z.string().exactOptional(),
      search: z.string().exactOptional(),
      read: z.enum(['true', 'false']).exactOptional(),
      saved: z.enum(['true', 'false']).exactOptional(),
      createdAfter: z.string().exactOptional(),
      minimumSeverity: NotificationSeveritySchema.exactOptional(),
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
  .output(z.array(NotificationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsUpdate = os
  .route({
    method: 'POST',
    path: '/notifications/update',
    description: 'Mark notifications as read/unread or saved/unsaved.',
    successDescription: 'The notifications that were updated.',
  })
  .input(UpdateNotificationsRequestSchema)
  .output(z.array(NotificationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsId = os
  .route({
    method: 'GET',
    path: '/notifications/{id}',
    description: 'Get a single notification by id for the current user.',
    successDescription: 'The requested notification.',
  })
  .input(z.object({ id: z.string() }))
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
