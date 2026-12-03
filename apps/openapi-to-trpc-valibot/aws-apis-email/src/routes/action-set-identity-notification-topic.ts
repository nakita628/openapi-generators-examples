import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetIdentityNotificationTopicRouter = t.router({
  getActionSetIdentityNotificationTopic: t.procedure
    .input(
      v.object({
        Identity: v.string(),
        NotificationType: v.picklist(['Bounce', 'Complaint', 'Delivery']),
        SnsTopic: v.optional(v.string()),
        Action: v.literal('SetIdentityNotificationTopic'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityNotificationTopic: t.procedure
    .input(
      v.object({
        Action: v.literal('SetIdentityNotificationTopic'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
