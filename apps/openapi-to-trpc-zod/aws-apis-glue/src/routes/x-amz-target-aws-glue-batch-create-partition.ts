import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchCreatePartitionRequestSchema,
  BatchCreatePartitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchCreatePartitionRouter = t.router({
  postXAmzTargetAWSGlueBatchCreatePartition: t.procedure
    .input(BatchCreatePartitionRequestSchema)
    .output(BatchCreatePartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
