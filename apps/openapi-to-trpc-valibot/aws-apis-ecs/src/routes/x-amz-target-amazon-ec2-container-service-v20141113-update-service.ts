import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateServiceRequestSchema, UpdateServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateServiceRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateService: t.procedure
    .input(UpdateServiceRequestSchema)
    .output(UpdateServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
