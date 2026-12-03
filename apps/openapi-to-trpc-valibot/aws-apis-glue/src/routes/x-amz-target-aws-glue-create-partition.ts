import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePartitionRequestSchema, CreatePartitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreatePartitionRouter = t.router({
  postXAmzTargetAWSGlueCreatePartition: t.procedure
    .input(CreatePartitionRequestSchema)
    .output(CreatePartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
