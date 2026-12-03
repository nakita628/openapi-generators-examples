import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateSpotDatafeedSubscriptionRouter = t.router({
  getActionCreateSpotDatafeedSubscription: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        DryRun: v.optional(v.boolean()),
        Prefix: v.optional(v.string()),
        Action: v.literal('CreateSpotDatafeedSubscription'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSpotDatafeedSubscription: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateSpotDatafeedSubscription'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
