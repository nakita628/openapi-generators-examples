import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartEdgeDeploymentStageRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStartEdgeDeploymentStageRouter = t.router({
  postXAmzTargetSageMakerStartEdgeDeploymentStage: t.procedure
    .input(Schema.toStandardSchemaV1(StartEdgeDeploymentStageRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
