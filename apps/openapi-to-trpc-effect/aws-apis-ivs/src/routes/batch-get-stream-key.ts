import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetStreamKeyResponseSchema, StreamKeyArnSchema } from '../components'

const t = initTRPC.create()

export const BatchGetStreamKeyRouter = t.router({
  postBatchGetStreamKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          arns: Schema.Array(StreamKeyArnSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'Array of ARNs, one per stream key.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetStreamKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
