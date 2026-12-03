import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageAttributeValueSchema } from '../components'

const t = initTRPC.create()

export const ActionPublishRouter = t.router({
  getActionPublish: t.procedure
    .input(
      z.object({
        TopicArn: z.string().exactOptional(),
        TargetArn: z.string().exactOptional(),
        PhoneNumber: z.string().exactOptional(),
        Message: z.string(),
        Subject: z.string().exactOptional(),
        MessageStructure: z.string().exactOptional(),
        MessageAttributes: z.record(z.string(), MessageAttributeValueSchema).exactOptional(),
        MessageDeduplicationId: z.string().exactOptional(),
        MessageGroupId: z.string().exactOptional(),
        Action: z.literal('Publish'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPublish: t.procedure
    .input(z.object({ Action: z.literal('Publish'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
