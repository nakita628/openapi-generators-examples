import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PublishBatchRequestEntrySchema } from '../components'

const t = initTRPC.create()

export const ActionPublishBatchRouter = t.router({
  getActionPublishBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TopicArn: Schema.String,
          PublishBatchRequestEntries: Schema.Array(PublishBatchRequestEntrySchema),
          Action: Schema.Literal('PublishBatch'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPublishBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('PublishBatch'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
