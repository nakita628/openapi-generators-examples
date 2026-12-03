import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetPartitionRequestSchema, BatchGetPartitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchGetPartitionRouter = t.router({
  postXAmzTargetAWSGlueBatchGetPartition: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetPartitionRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchGetPartitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
