import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const post = os
  .route({
    method: 'POST',
    path: '/',
    description: 'Deprecated alias for `POST /notifications`.',
    deprecated: true,
    successDescription: 'The notifications that were created.',
  })
  .input(NotificationSendOptionsSchema)
  .output(v.array(NotificationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getId = os
  .route({
    method: 'GET',
    path: '/{id}',
    description: 'Deprecated alias for `GET /notifications/{id}`.',
    deprecated: true,
    successDescription: 'The requested notification.',
  })
  .input(v.object({ id: v.string() }))
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
