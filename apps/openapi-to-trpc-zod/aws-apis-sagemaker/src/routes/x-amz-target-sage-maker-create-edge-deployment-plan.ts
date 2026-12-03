import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateEdgeDeploymentPlanRequestSchema,
  CreateEdgeDeploymentPlanResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateEdgeDeploymentPlanRouter = t.router({
  postXAmzTargetSageMakerCreateEdgeDeploymentPlan: t.procedure
    .input(CreateEdgeDeploymentPlanRequestSchema)
    .output(CreateEdgeDeploymentPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
