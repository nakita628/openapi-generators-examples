import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetChannelResponseSchema, ChannelArnSchema } from '../components'

const t = initTRPC.create()

export const BatchGetChannelRouter = t.router({
  postBatchGetChannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          arns: Schema.Array(ChannelArnSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'Array of ARNs, one per channel.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
