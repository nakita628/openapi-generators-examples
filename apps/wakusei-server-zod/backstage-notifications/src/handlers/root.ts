import { os } from '@orpc/server'
import * as z from 'zod'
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

export const post = os
  .route({
    method: 'POST',
    path: '/',
    description: 'Deprecated alias for `POST /notifications`.',
    deprecated: true,
    successDescription: 'The notifications that were created.',
  })
  .input(NotificationSendOptionsSchema)
  .output(z.array(NotificationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getId = os
  .route({
    method: 'GET',
    path: '/{id}',
    description: 'Deprecated alias for `GET /notifications/{id}`.',
    deprecated: true,
    successDescription: 'The requested notification.',
  })
  .input(z.object({ id: z.string() }))
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
