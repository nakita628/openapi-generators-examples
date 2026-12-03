import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRemoveSourceIdentifierFromSubscriptionRouter = t.router({
  getActionRemoveSourceIdentifierFromSubscription: t.procedure
    .input(
      z.object({
        SubscriptionName: z.string(),
        SourceIdentifier: z.string(),
        Action: z.literal('RemoveSourceIdentifierFromSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveSourceIdentifierFromSubscription: t.procedure
    .input(
      z.object({
        Action: z.literal('RemoveSourceIdentifierFromSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
