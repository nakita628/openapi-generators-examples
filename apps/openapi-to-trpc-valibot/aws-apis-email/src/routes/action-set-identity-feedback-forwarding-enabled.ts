import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetIdentityFeedbackForwardingEnabledRouter = t.router({
  getActionSetIdentityFeedbackForwardingEnabled: t.procedure
    .input(
      v.object({
        Identity: v.string(),
        ForwardingEnabled: v.boolean(),
        Action: v.literal('SetIdentityFeedbackForwardingEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityFeedbackForwardingEnabled: t.procedure
    .input(
      v.object({
        Action: v.literal('SetIdentityFeedbackForwardingEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
