import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetIdentityFeedbackForwardingEnabledRouter = t.router({
  getActionSetIdentityFeedbackForwardingEnabled: t.procedure
    .input(
      z.object({
        Identity: z.string(),
        ForwardingEnabled: z.boolean(),
        Action: z.literal('SetIdentityFeedbackForwardingEnabled'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityFeedbackForwardingEnabled: t.procedure
    .input(
      z.object({
        Action: z.literal('SetIdentityFeedbackForwardingEnabled'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
