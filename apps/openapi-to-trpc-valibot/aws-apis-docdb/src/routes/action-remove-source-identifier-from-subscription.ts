import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRemoveSourceIdentifierFromSubscriptionRouter = t.router({
  getActionRemoveSourceIdentifierFromSubscription: t.procedure
    .input(
      v.object({
        SubscriptionName: v.string(),
        SourceIdentifier: v.string(),
        Action: v.literal('RemoveSourceIdentifierFromSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveSourceIdentifierFromSubscription: t.procedure
    .input(
      v.object({
        Action: v.literal('RemoveSourceIdentifierFromSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
