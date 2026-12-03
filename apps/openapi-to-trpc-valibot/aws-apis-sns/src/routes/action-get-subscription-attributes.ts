import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetSubscriptionAttributesRouter = t.router({
  getActionGetSubscriptionAttributes: t.procedure
    .input(
      v.object({
        SubscriptionArn: v.string(),
        Action: v.literal('GetSubscriptionAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSubscriptionAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('GetSubscriptionAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
