import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEdgeDeploymentStageRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteEdgeDeploymentStageRouter = t.router({
  postXAmzTargetSageMakerDeleteEdgeDeploymentStage: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEdgeDeploymentStageRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
