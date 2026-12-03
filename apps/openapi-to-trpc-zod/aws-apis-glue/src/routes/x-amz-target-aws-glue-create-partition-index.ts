import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreatePartitionIndexRequestSchema,
  CreatePartitionIndexResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreatePartitionIndexRouter = t.router({
  postXAmzTargetAWSGlueCreatePartitionIndex: t.procedure
    .input(CreatePartitionIndexRequestSchema)
    .output(CreatePartitionIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
