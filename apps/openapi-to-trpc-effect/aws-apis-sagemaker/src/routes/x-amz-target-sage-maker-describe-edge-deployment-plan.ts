import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEdgeDeploymentPlanRequestSchema,
  DescribeEdgeDeploymentPlanResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeEdgeDeploymentPlanRouter = t.router({
  postXAmzTargetSageMakerDescribeEdgeDeploymentPlan: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEdgeDeploymentPlanRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEdgeDeploymentPlanResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
