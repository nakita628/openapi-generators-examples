import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopEdgeDeploymentStageRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopEdgeDeploymentStageRouter = t.router({
  postXAmzTargetSageMakerStopEdgeDeploymentStage: t.procedure
    .input(Schema.toStandardSchemaV1(StopEdgeDeploymentStageRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
