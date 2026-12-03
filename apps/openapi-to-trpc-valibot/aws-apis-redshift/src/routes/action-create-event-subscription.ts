import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateEventSubscriptionRouter = t.router({
  getActionCreateEventSubscription: t.procedure
    .input(
      v.object({
        SubscriptionName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SnsTopicArn: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SourceType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SourceIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        EventCategories: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Severity: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Enabled: v.optional(v.boolean()),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateEventSubscription'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateEventSubscription: t.procedure
    .input(
      v.object({ Action: v.literal('CreateEventSubscription'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
