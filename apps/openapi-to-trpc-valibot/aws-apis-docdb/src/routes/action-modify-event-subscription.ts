import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyEventSubscriptionRouter = t.router({
  getActionModifyEventSubscription: t.procedure
    .input(
      v.object({
        SubscriptionName: v.string(),
        SnsTopicArn: v.optional(v.string()),
        SourceType: v.optional(v.string()),
        EventCategories: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Enabled: v.optional(v.boolean()),
        Action: v.literal('ModifyEventSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyEventSubscription: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyEventSubscription'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
