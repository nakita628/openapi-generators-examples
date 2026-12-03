import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateQueueRouter = t.router({
  getActionCreateQueue: t.procedure
    .input(
      z.object({
        QueueName: z.string(),
        Attribute: z.record(z.string(), StringSchema).exactOptional(),
        Tag: z.record(z.string(), TagValueSchema).exactOptional(),
        Action: z.literal('CreateQueue'),
        Version: z.literal('2012-11-05'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateQueue: t.procedure
    .input(z.object({ Action: z.literal('CreateQueue'), Version: z.literal('2012-11-05') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
