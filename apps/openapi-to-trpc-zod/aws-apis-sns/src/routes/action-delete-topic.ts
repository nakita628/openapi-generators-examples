import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTopicRouter = t.router({
  getActionDeleteTopic: t.procedure
    .input(
      z.object({
        TopicArn: z.string(),
        Action: z.literal('DeleteTopic'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTopic: t.procedure
    .input(z.object({ Action: z.literal('DeleteTopic'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
