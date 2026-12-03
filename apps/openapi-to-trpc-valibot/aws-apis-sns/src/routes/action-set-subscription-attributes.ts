import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetSubscriptionAttributesRouter = t.router({
  getActionSetSubscriptionAttributes: t.procedure
    .input(
      v.object({
        SubscriptionArn: v.string(),
        AttributeName: v.string(),
        AttributeValue: v.optional(v.string()),
        Action: v.literal('SetSubscriptionAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSubscriptionAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('SetSubscriptionAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
