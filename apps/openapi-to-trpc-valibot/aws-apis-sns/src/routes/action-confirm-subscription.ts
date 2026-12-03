import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionConfirmSubscriptionRouter = t.router({
  getActionConfirmSubscription: t.procedure
    .input(
      v.object({
        TopicArn: v.string(),
        Token: v.string(),
        AuthenticateOnUnsubscribe: v.optional(v.string()),
        Action: v.literal('ConfirmSubscription'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionConfirmSubscription: t.procedure
    .input(v.object({ Action: v.literal('ConfirmSubscription'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
