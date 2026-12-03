import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteServiceRequestSchema, DeleteServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeleteServiceRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteService: t.procedure
    .input(DeleteServiceRequestSchema)
    .output(DeleteServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
