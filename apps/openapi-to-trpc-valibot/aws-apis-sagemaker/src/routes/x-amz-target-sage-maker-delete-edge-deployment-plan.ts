import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEdgeDeploymentPlanRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteEdgeDeploymentPlanRouter = t.router({
  postXAmzTargetSageMakerDeleteEdgeDeploymentPlan: t.procedure
    .input(DeleteEdgeDeploymentPlanRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
