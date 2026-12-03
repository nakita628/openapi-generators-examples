import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AttributeValueSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTopicRouter = t.router({
  getActionCreateTopic: t.procedure
    .input(
      v.object({
        Name: v.string(),
        Attributes: v.optional(v.record(v.string(), AttributeValueSchema)),
        Tags: v.optional(v.array(TagSchema)),
        DataProtectionPolicy: v.optional(v.string()),
        Action: v.literal('CreateTopic'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTopic: t.procedure
    .input(v.object({ Action: v.literal('CreateTopic'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
