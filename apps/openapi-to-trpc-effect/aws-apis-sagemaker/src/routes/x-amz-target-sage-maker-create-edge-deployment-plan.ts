import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateEdgeDeploymentPlanRequestSchema,
  CreateEdgeDeploymentPlanResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateEdgeDeploymentPlanRouter = t.router({
  postXAmzTargetSageMakerCreateEdgeDeploymentPlan: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEdgeDeploymentPlanRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateEdgeDeploymentPlanResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
