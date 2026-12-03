import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetIdentityNotificationTopicRouter = t.router({
  getActionSetIdentityNotificationTopic: t.procedure
    .input(
      z.object({
        Identity: z.string(),
        NotificationType: z.enum(['Bounce', 'Complaint', 'Delivery']),
        SnsTopic: z.string().exactOptional(),
        Action: z.literal('SetIdentityNotificationTopic'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityNotificationTopic: t.procedure
    .input(
      z.object({
        Action: z.literal('SetIdentityNotificationTopic'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
