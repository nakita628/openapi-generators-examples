import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeScalingPlanResourcesRequestSchema,
  DescribeScalingPlanResourcesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesRouter =
  t.router({
    postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResources: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeScalingPlanResourcesRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeScalingPlanResourcesResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
