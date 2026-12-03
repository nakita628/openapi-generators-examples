import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteEventSubscriptionRouter = t.router({
  getActionDeleteEventSubscription: t.procedure
    .input(
      v.object({
        SubscriptionName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteEventSubscription'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteEventSubscription: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteEventSubscription'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
