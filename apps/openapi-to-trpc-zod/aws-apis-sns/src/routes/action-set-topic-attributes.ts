import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetTopicAttributesRouter = t.router({
  getActionSetTopicAttributes: t.procedure
    .input(
      z.object({
        TopicArn: z.string(),
        AttributeName: z.string(),
        AttributeValue: z.string().exactOptional(),
        Action: z.literal('SetTopicAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetTopicAttributes: t.procedure
    .input(z.object({ Action: z.literal('SetTopicAttributes'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
