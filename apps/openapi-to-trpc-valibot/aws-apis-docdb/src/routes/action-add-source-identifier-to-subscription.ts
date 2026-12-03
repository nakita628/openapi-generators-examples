import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAddSourceIdentifierToSubscriptionRouter = t.router({
  getActionAddSourceIdentifierToSubscription: t.procedure
    .input(
      v.object({
        SubscriptionName: v.string(),
        SourceIdentifier: v.string(),
        Action: v.literal('AddSourceIdentifierToSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddSourceIdentifierToSubscription: t.procedure
    .input(
      v.object({
        Action: v.literal('AddSourceIdentifierToSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
