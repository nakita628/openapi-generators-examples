import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDeletePartitionRequestSchema,
  BatchDeletePartitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchDeletePartitionRouter = t.router({
  postXAmzTargetAWSGlueBatchDeletePartition: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeletePartitionRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDeletePartitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
