import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateClusterRequestSchema, UpdateClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateCluster: t.procedure
    .input(UpdateClusterRequestSchema)
    .output(UpdateClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
