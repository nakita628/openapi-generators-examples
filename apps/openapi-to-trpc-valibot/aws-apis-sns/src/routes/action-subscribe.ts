import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AttributeValueSchema } from '../components'

const t = initTRPC.create()

export const ActionSubscribeRouter = t.router({
  getActionSubscribe: t.procedure
    .input(
      v.object({
        TopicArn: v.string(),
        Protocol: v.string(),
        Endpoint: v.optional(v.string()),
        Attributes: v.optional(v.record(v.string(), AttributeValueSchema)),
        ReturnSubscriptionArn: v.optional(v.boolean()),
        Action: v.literal('Subscribe'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSubscribe: t.procedure
    .input(v.object({ Action: v.literal('Subscribe'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
