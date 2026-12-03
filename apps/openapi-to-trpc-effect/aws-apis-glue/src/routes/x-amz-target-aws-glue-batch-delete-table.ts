import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchDeleteTableRequestSchema, BatchDeleteTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchDeleteTableRouter = t.router({
  postXAmzTargetAWSGlueBatchDeleteTable: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteTableRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDeleteTableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
