import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeScalingPlanResourcesRequestSchema,
  DescribeScalingPlanResourcesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesRouter =
  t.router({
    postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResources: t.procedure
      .input(DescribeScalingPlanResourcesRequestSchema)
      .output(DescribeScalingPlanResourcesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
