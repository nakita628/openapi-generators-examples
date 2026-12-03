import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchCreatePartitionRequestSchema,
  BatchCreatePartitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchCreatePartitionRouter = t.router({
  postXAmzTargetAWSGlueBatchCreatePartition: t.procedure
    .input(Schema.toStandardSchemaV1(BatchCreatePartitionRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchCreatePartitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
