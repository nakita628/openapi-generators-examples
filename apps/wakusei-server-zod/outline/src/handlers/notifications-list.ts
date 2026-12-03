import { os } from '@orpc/server'
import * as z from 'zod'
import { NotificationSchema, PaginationSchema, PolicySchema } from '../components'

export const postNotificationsList = os
  .route({
    method: 'POST',
    path: '/notifications.list',
    tags: ['Notifications'],
    summary: 'List notifications',
    description:
      "List the authenticated user's notifications, most recent first, optionally filtered by event type or archived status.",
  })
  .input(
    z.intersection(
      PaginationSchema,
      z.object({
        eventType: z
          .string()
          .meta({ description: 'Filter to notifications of a specific event type.' })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'When true, only archived notifications are returned.' })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(NotificationSchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
