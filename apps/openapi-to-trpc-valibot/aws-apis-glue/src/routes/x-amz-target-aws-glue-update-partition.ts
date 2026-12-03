import { initTRPC, TRPCError } from '@trpc/server'
import { UpdatePartitionRequestSchema, UpdatePartitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdatePartitionRouter = t.router({
  postXAmzTargetAWSGlueUpdatePartition: t.procedure
    .input(UpdatePartitionRequestSchema)
    .output(UpdatePartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
