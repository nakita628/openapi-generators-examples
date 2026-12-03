import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeScalingPlansRequestSchema,
  DescribeScalingPlansResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansRouter = t.router({
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlans: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeScalingPlansRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeScalingPlansResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
