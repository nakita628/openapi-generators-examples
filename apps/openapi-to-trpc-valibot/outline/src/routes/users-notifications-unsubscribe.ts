import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const usersNotificationsUnsubscribeRouter = t.router({
  postUsersNotificationsUnsubscribe: t.procedure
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
            v.description('The notification event type to unsubscribe from.'),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: UserSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
