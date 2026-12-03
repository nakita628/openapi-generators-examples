import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      v.partial(
        v.object({
          eventType: v.pipe(
            v.string(),
            v.description('Filter to notifications of a specific event type.'),
          ),
          archived: v.pipe(
            v.boolean(),
            v.description('When true, only archived notifications are returned.'),
          ),
        }),
      ),
    ]),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(NotificationSchema),
        pagination: PaginationSchema,
        policies: v.array(PolicySchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
