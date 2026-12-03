import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEdgeDeploymentStageRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateEdgeDeploymentStageRouter = t.router({
  postXAmzTargetSageMakerCreateEdgeDeploymentStage: t.procedure
    .input(CreateEdgeDeploymentStageRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
