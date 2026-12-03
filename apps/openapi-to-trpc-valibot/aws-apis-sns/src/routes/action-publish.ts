import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MessageAttributeValueSchema } from '../components'

const t = initTRPC.create()

export const ActionPublishRouter = t.router({
  getActionPublish: t.procedure
    .input(
      v.object({
        TopicArn: v.optional(v.string()),
        TargetArn: v.optional(v.string()),
        PhoneNumber: v.optional(v.string()),
        Message: v.string(),
        Subject: v.optional(v.string()),
        MessageStructure: v.optional(v.string()),
        MessageAttributes: v.optional(v.record(v.string(), MessageAttributeValueSchema)),
        MessageDeduplicationId: v.optional(v.string()),
        MessageGroupId: v.optional(v.string()),
        Action: v.literal('Publish'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPublish: t.procedure
    .input(v.object({ Action: v.literal('Publish'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
