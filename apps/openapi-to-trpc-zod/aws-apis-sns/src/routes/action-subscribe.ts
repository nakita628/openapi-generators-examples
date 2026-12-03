import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AttributeValueSchema } from '../components'

const t = initTRPC.create()

export const ActionSubscribeRouter = t.router({
  getActionSubscribe: t.procedure
    .input(
      z.object({
        TopicArn: z.string(),
        Protocol: z.string(),
        Endpoint: z.string().exactOptional(),
        Attributes: z.record(z.string(), AttributeValueSchema).exactOptional(),
        ReturnSubscriptionArn: z.boolean().exactOptional(),
        Action: z.literal('Subscribe'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSubscribe: t.procedure
    .input(z.object({ Action: z.literal('Subscribe'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
