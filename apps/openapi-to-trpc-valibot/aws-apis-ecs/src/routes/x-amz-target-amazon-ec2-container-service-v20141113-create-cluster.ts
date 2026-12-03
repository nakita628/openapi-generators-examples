import { initTRPC, TRPCError } from '@trpc/server'
import { CreateClusterRequestSchema, CreateClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113CreateClusterRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateCluster: t.procedure
    .input(CreateClusterRequestSchema)
    .output(CreateClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
