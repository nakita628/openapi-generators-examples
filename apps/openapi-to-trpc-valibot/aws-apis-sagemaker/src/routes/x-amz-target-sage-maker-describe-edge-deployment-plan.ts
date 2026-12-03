import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEdgeDeploymentPlanRequestSchema,
  DescribeEdgeDeploymentPlanResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeEdgeDeploymentPlanRouter = t.router({
  postXAmzTargetSageMakerDescribeEdgeDeploymentPlan: t.procedure
    .input(DescribeEdgeDeploymentPlanRequestSchema)
    .output(DescribeEdgeDeploymentPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
