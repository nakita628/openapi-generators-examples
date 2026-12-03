import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListSubscriptionsByTopicRouter = t.router({
  getActionListSubscriptionsByTopic: t.procedure
    .input(
      z.object({
        TopicArn: z.string(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListSubscriptionsByTopic'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListSubscriptionsByTopic: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListSubscriptionsByTopic'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
