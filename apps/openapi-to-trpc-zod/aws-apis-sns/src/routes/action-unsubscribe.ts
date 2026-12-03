import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUnsubscribeRouter = t.router({
  getActionUnsubscribe: t.procedure
    .input(
      z.object({
        SubscriptionArn: z.string(),
        Action: z.literal('Unsubscribe'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUnsubscribe: t.procedure
    .input(z.object({ Action: z.literal('Unsubscribe'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
