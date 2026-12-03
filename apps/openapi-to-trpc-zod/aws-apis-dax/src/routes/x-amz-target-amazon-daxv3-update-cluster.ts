import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateClusterRequestSchema, UpdateClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3UpdateClusterRouter = t.router({
  postXAmzTargetAmazonDAXV3UpdateCluster: t.procedure
    .input(UpdateClusterRequestSchema)
    .output(UpdateClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
