import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(NotificationEventSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
