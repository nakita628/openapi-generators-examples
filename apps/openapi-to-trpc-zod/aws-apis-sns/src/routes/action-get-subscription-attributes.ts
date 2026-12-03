import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetSubscriptionAttributesRouter = t.router({
  getActionGetSubscriptionAttributes: t.procedure
    .input(
      z.object({
        SubscriptionArn: z.string(),
        Action: z.literal('GetSubscriptionAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSubscriptionAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('GetSubscriptionAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
