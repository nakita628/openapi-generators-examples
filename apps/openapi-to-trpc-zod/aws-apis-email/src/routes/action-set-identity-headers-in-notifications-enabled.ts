import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetIdentityHeadersInNotificationsEnabledRouter = t.router({
  getActionSetIdentityHeadersInNotificationsEnabled: t.procedure
    .input(
      z.object({
        Identity: z.string(),
        NotificationType: z.enum(['Bounce', 'Complaint', 'Delivery']),
        Enabled: z.boolean(),
        Action: z.literal('SetIdentityHeadersInNotificationsEnabled'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityHeadersInNotificationsEnabled: t.procedure
    .input(
      z.object({
        Action: z.literal('SetIdentityHeadersInNotificationsEnabled'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
