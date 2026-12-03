import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(PaginationSchema).and(
      type({
        'eventType?': type('string').describe('Filter to notifications of a specific event type.'),
        'archived?': type('boolean').describe(
          'When true, only archived notifications are returned.',
        ),
      }),
    ),
  )
  .output(
    type({
      'data?': type(NotificationSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
