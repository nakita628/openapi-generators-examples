import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteSpotDatafeedSubscriptionRouter = t.router({
  getActionDeleteSpotDatafeedSubscription: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteSpotDatafeedSubscription'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSpotDatafeedSubscription: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteSpotDatafeedSubscription'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
