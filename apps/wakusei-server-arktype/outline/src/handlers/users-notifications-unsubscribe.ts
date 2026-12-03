import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

export const postUsersNotificationsUnsubscribe = os
  .route({
    method: 'POST',
    path: '/users.notificationsUnsubscribe',
    tags: ['Users'],
    summary: 'Unsubscribe from a notification type',
    description: 'Disable a specific type of notification for the authenticated user.',
  })
  .input(
    type({
      'eventType?': type
        .enumerated(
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
        )
        .describe('The notification event type to unsubscribe from.'),
    }),
  )
  .output(type({ 'data?': UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
