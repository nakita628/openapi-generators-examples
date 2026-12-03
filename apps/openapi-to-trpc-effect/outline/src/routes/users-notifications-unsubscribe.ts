import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const usersNotificationsUnsubscribeRouter = t.router({
  postUsersNotificationsUnsubscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventType: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The notification event type to unsubscribe from.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
