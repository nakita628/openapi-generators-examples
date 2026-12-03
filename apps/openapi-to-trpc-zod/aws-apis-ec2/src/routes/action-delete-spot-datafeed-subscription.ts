import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteSpotDatafeedSubscriptionRouter = t.router({
  getActionDeleteSpotDatafeedSubscription: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteSpotDatafeedSubscription'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSpotDatafeedSubscription: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteSpotDatafeedSubscription'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
