import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterEcsClusterRequestSchema, RegisterEcsClusterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218RegisterEcsClusterRouter = t.router({
  postXAmzTargetOpsWorks20130218RegisterEcsCluster: t.procedure
    .input(RegisterEcsClusterRequestSchema)
    .output(RegisterEcsClusterResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
