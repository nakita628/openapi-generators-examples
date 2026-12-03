import { initTRPC, TRPCError } from '@trpc/server'
import { CreateClusterRequestSchema, CreateClusterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceCreateClusterRouter = t.router({
  postXAmzTargetBaldrApiServiceCreateCluster: t.procedure
    .input(CreateClusterRequestSchema)
    .output(CreateClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
