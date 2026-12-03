import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AttributeValueSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTopicRouter = t.router({
  getActionCreateTopic: t.procedure
    .input(
      z.object({
        Name: z.string(),
        Attributes: z.record(z.string(), AttributeValueSchema).exactOptional(),
        Tags: z.array(TagSchema).exactOptional(),
        DataProtectionPolicy: z.string().exactOptional(),
        Action: z.literal('CreateTopic'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTopic: t.procedure
    .input(z.object({ Action: z.literal('CreateTopic'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
