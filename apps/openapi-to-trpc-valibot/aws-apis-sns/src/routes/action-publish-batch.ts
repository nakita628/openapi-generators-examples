import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PublishBatchRequestEntrySchema } from '../components'

const t = initTRPC.create()

export const ActionPublishBatchRouter = t.router({
  getActionPublishBatch: t.procedure
    .input(
      v.object({
        TopicArn: v.string(),
        PublishBatchRequestEntries: v.array(PublishBatchRequestEntrySchema),
        Action: v.literal('PublishBatch'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPublishBatch: t.procedure
    .input(v.object({ Action: v.literal('PublishBatch'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
