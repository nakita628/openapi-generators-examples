import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PublishBatchRequestEntrySchema } from '../components'

const t = initTRPC.create()

export const ActionPublishBatchRouter = t.router({
  getActionPublishBatch: t.procedure
    .input(
      z.object({
        TopicArn: z.string(),
        PublishBatchRequestEntries: z.array(PublishBatchRequestEntrySchema),
        Action: z.literal('PublishBatch'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPublishBatch: t.procedure
    .input(z.object({ Action: z.literal('PublishBatch'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
