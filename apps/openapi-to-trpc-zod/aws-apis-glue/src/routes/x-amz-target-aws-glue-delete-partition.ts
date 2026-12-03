import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePartitionRequestSchema, DeletePartitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeletePartitionRouter = t.router({
  postXAmzTargetAWSGlueDeletePartition: t.procedure
    .input(DeletePartitionRequestSchema)
    .output(DeletePartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
