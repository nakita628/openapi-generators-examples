import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchUpdatePartitionRequestSchema,
  BatchUpdatePartitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchUpdatePartitionRouter = t.router({
  postXAmzTargetAWSGlueBatchUpdatePartition: t.procedure
    .input(BatchUpdatePartitionRequestSchema)
    .output(BatchUpdatePartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
