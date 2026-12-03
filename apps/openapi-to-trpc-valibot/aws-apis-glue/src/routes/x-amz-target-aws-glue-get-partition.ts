import { initTRPC, TRPCError } from '@trpc/server'
import { GetPartitionRequestSchema, GetPartitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetPartitionRouter = t.router({
  postXAmzTargetAWSGlueGetPartition: t.procedure
    .input(GetPartitionRequestSchema)
    .output(GetPartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
