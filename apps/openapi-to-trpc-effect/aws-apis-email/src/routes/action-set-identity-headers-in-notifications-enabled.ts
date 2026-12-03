import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSetIdentityHeadersInNotificationsEnabledRouter = t.router({
  getActionSetIdentityHeadersInNotificationsEnabled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Identity: Schema.String,
          NotificationType: Schema.Literals(['Bounce', 'Complaint', 'Delivery']),
          Enabled: Schema.Boolean,
          Action: Schema.Literal('SetIdentityHeadersInNotificationsEnabled'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityHeadersInNotificationsEnabled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetIdentityHeadersInNotificationsEnabled'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
