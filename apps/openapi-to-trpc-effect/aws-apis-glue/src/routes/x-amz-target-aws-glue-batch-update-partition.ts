import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchUpdatePartitionRequestSchema,
  BatchUpdatePartitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchUpdatePartitionRouter = t.router({
  postXAmzTargetAWSGlueBatchUpdatePartition: t.procedure
    .input(Schema.toStandardSchemaV1(BatchUpdatePartitionRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchUpdatePartitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
