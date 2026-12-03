import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteClusterRequestSchema, DeleteClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DeleteClusterRouter = t.router({
  postXAmzTargetAmazonDAXV3DeleteCluster: t.procedure
    .input(DeleteClusterRequestSchema)
    .output(DeleteClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
