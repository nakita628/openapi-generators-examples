import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteClusterRequestSchema, DeleteClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeleteClusterRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteCluster: t.procedure
    .input(DeleteClusterRequestSchema)
    .output(DeleteClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
