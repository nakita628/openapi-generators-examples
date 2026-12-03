import { initTRPC, TRPCError } from '@trpc/server'
import { CreateClusterRequestSchema, CreateClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3CreateClusterRouter = t.router({
  postXAmzTargetAmazonDAXV3CreateCluster: t.procedure
    .input(CreateClusterRequestSchema)
    .output(CreateClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
