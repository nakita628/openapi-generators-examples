import { os } from '@orpc/server'
import { type } from 'arktype'

export const getNotificationsJson = os
  .route({
    method: 'GET',
    path: '/notifications.json',
    tags: ['Notifications'],
    summary: 'Get the notifications that belong to the current user',
    successDescription: 'notifications',
  })
  .output(
    type({
      'notifications?': type(
        type({
          'id?': 'number.integer',
          'user_id?': 'number.integer',
          'notification_type?': 'number.integer',
          'read?': 'boolean',
          'created_at?': 'string',
          'post_number?': 'number.integer | null',
          'topic_id?': 'number.integer | null',
          'slug?': 'string | null',
          'data?': type({
            'badge_id?': 'number.integer',
            'badge_name?': 'string',
            'badge_slug?': 'string',
            'badge_title?': 'boolean',
            'username?': 'string',
          }),
        }),
      ).array(),
      'total_rows_notifications?': 'number.integer',
      'seen_notification_id?': 'number.integer',
      'load_more_notifications?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
