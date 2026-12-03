import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListSubscriptionsByTopicRouter = t.router({
  getActionListSubscriptionsByTopic: t.procedure
    .input(
      v.object({
        TopicArn: v.string(),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListSubscriptionsByTopic'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListSubscriptionsByTopic: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListSubscriptionsByTopic'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
