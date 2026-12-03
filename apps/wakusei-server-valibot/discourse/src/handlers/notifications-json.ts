import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNotificationsJson = os
  .route({
    method: 'GET',
    path: '/notifications.json',
    tags: ['Notifications'],
    summary: 'Get the notifications that belong to the current user',
    successDescription: 'notifications',
  })
  .output(
    v.partial(
      v.object({
        notifications: v.array(
          v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              user_id: v.pipe(v.number(), v.integer()),
              notification_type: v.pipe(v.number(), v.integer()),
              read: v.boolean(),
              created_at: v.string(),
              post_number: v.nullable(v.pipe(v.number(), v.integer())),
              topic_id: v.nullable(v.pipe(v.number(), v.integer())),
              slug: v.nullable(v.string()),
              data: v.partial(
                v.object({
                  badge_id: v.pipe(v.number(), v.integer()),
                  badge_name: v.string(),
                  badge_slug: v.string(),
                  badge_title: v.boolean(),
                  username: v.string(),
                }),
              ),
            }),
          ),
        ),
        total_rows_notifications: v.pipe(v.number(), v.integer()),
        seen_notification_id: v.pipe(v.number(), v.integer()),
        load_more_notifications: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
