import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetIdentityHeadersInNotificationsEnabledRouter = t.router({
  getActionSetIdentityHeadersInNotificationsEnabled: t.procedure
    .input(
      v.object({
        Identity: v.string(),
        NotificationType: v.picklist(['Bounce', 'Complaint', 'Delivery']),
        Enabled: v.boolean(),
        Action: v.literal('SetIdentityHeadersInNotificationsEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityHeadersInNotificationsEnabled: t.procedure
    .input(
      v.object({
        Action: v.literal('SetIdentityHeadersInNotificationsEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
