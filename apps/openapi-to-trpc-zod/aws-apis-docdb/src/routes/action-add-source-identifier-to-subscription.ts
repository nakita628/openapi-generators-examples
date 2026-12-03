import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAddSourceIdentifierToSubscriptionRouter = t.router({
  getActionAddSourceIdentifierToSubscription: t.procedure
    .input(
      z.object({
        SubscriptionName: z.string(),
        SourceIdentifier: z.string(),
        Action: z.literal('AddSourceIdentifierToSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddSourceIdentifierToSubscription: t.procedure
    .input(
      z.object({
        Action: z.literal('AddSourceIdentifierToSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
