import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEdgeDeploymentPlanRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteEdgeDeploymentPlanRouter = t.router({
  postXAmzTargetSageMakerDeleteEdgeDeploymentPlan: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEdgeDeploymentPlanRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
