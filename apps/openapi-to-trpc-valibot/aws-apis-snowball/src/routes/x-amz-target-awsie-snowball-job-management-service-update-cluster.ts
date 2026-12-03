import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateClusterRequestSchema, UpdateClusterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceUpdateClusterRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateCluster: t.procedure
    .input(UpdateClusterRequestSchema)
    .output(UpdateClusterResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
