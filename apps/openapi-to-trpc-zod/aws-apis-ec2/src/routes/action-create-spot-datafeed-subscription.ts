import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateSpotDatafeedSubscriptionRouter = t.router({
  getActionCreateSpotDatafeedSubscription: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        DryRun: z.boolean().exactOptional(),
        Prefix: z.string().exactOptional(),
        Action: z.literal('CreateSpotDatafeedSubscription'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSpotDatafeedSubscription: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateSpotDatafeedSubscription'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
