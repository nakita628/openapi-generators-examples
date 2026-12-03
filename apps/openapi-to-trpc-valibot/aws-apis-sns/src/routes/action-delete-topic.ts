import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTopicRouter = t.router({
  getActionDeleteTopic: t.procedure
    .input(
      v.object({
        TopicArn: v.string(),
        Action: v.literal('DeleteTopic'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTopic: t.procedure
    .input(v.object({ Action: v.literal('DeleteTopic'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
