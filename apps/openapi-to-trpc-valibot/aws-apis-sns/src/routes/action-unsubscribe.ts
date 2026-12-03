import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionUnsubscribeRouter = t.router({
  getActionUnsubscribe: t.procedure
    .input(
      v.object({
        SubscriptionArn: v.string(),
        Action: v.literal('Unsubscribe'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUnsubscribe: t.procedure
    .input(v.object({ Action: v.literal('Unsubscribe'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
