import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeletePartitionIndexRequestSchema,
  DeletePartitionIndexResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeletePartitionIndexRouter = t.router({
  postXAmzTargetAWSGlueDeletePartitionIndex: t.procedure
    .input(DeletePartitionIndexRequestSchema)
    .output(DeletePartitionIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
