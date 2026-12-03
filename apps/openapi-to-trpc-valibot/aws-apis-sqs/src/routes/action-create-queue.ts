import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateQueueRouter = t.router({
  getActionCreateQueue: t.procedure
    .input(
      v.object({
        QueueName: v.string(),
        Attribute: v.optional(v.record(v.string(), StringSchema)),
        Tag: v.optional(v.record(v.string(), TagValueSchema)),
        Action: v.literal('CreateQueue'),
        Version: v.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateQueue: t.procedure
    .input(v.object({ Action: v.literal('CreateQueue'), Version: v.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
