import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteEventSubscriptionRouter = t.router({
  getActionDeleteEventSubscription: t.procedure
    .input(
      z.object({
        SubscriptionName: z.string().max(2147483647),
        Action: z.literal('DeleteEventSubscription'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteEventSubscription: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteEventSubscription'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
