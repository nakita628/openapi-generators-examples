import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEdgeDeploymentStageRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteEdgeDeploymentStageRouter = t.router({
  postXAmzTargetSageMakerDeleteEdgeDeploymentStage: t.procedure
    .input(DeleteEdgeDeploymentStageRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
