import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDeletePartitionRequestSchema,
  BatchDeletePartitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchDeletePartitionRouter = t.router({
  postXAmzTargetAWSGlueBatchDeletePartition: t.procedure
    .input(BatchDeletePartitionRequestSchema)
    .output(BatchDeletePartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
