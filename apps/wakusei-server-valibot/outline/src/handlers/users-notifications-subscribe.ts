import { os } from '@orpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

export const postUsersNotificationsSubscribe = os
  .route({
    method: 'POST',
    path: '/users.notificationsSubscribe',
    tags: ['Users'],
    summary: 'Subscribe to a notification type',
    description:
      'Enable a specific type of notification for the authenticated user. This controls which events the user receives email and in-app notifications for.',
  })
  .input(
    v.partial(
      v.object({
        eventType: v.pipe(
          v.picklist([
            'documents.publish',
            'documents.update',
            'documents.add_user',
            'collections.add_user',
            'revisions.create',
            'collections.create',
            'comments.create',
            'comments.resolve',
            'reactions.create',
            'documents.mentioned',
            'comments.mentioned',
            'documents.group_mentioned',
            'comments.group_mentioned',
            'emails.invite_accepted',
            'emails.onboarding',
            'emails.features',
            'emails.export_completed',
            'access_requests.create',
          ]),
          v.description('The notification event type to subscribe to.'),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ data: UserSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
