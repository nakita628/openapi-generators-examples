import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetTopicAttributesRouter = t.router({
  getActionGetTopicAttributes: t.procedure
    .input(
      z.object({
        TopicArn: z.string(),
        Action: z.literal('GetTopicAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTopicAttributes: t.procedure
    .input(z.object({ Action: z.literal('GetTopicAttributes'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
