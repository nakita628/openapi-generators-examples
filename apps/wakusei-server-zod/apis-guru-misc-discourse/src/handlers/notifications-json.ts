import { os } from '@orpc/server'
import * as z from 'zod'

export const getNotificationsJson = os
  .route({
    method: 'GET',
    path: '/notifications.json',
    tags: ['Notifications'],
    summary: 'Get the notifications that belong to the current user',
    successDescription: 'notifications',
  })
  .output(
    z.object({
      load_more_notifications: z.string().exactOptional(),
      notifications: z
        .array(
          z.object({
            created_at: z.string().exactOptional(),
            data: z
              .object({
                badge_id: z.int().exactOptional(),
                badge_name: z.string().exactOptional(),
                badge_slug: z.string().exactOptional(),
                badge_title: z.boolean().exactOptional(),
                username: z.string().exactOptional(),
              })
              .exactOptional(),
            id: z.int().exactOptional(),
            notification_type: z.int().exactOptional(),
            post_number: z.string().nullable().exactOptional(),
            read: z.boolean().exactOptional(),
            slug: z.string().nullable().exactOptional(),
            topic_id: z.int().nullable().exactOptional(),
            user_id: z.int().exactOptional(),
          }),
        )
        .exactOptional(),
      seen_notification_id: z.int().exactOptional(),
      total_rows_notifications: z.int().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
