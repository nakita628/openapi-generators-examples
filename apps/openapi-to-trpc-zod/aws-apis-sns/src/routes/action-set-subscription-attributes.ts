import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetSubscriptionAttributesRouter = t.router({
  getActionSetSubscriptionAttributes: t.procedure
    .input(
      z.object({
        SubscriptionArn: z.string(),
        AttributeName: z.string(),
        AttributeValue: z.string().exactOptional(),
        Action: z.literal('SetSubscriptionAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSubscriptionAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('SetSubscriptionAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
