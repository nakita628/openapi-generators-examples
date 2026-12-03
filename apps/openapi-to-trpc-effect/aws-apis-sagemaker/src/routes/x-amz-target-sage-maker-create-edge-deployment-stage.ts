import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEdgeDeploymentStageRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateEdgeDeploymentStageRouter = t.router({
  postXAmzTargetSageMakerCreateEdgeDeploymentStage: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEdgeDeploymentStageRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
