import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionConfirmSubscriptionRouter = t.router({
  getActionConfirmSubscription: t.procedure
    .input(
      z.object({
        TopicArn: z.string(),
        Token: z.string(),
        AuthenticateOnUnsubscribe: z.string().exactOptional(),
        Action: z.literal('ConfirmSubscription'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionConfirmSubscription: t.procedure
    .input(z.object({ Action: z.literal('ConfirmSubscription'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
