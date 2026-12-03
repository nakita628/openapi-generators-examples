import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateScalingPlanRequestSchema, UpdateScalingPlanResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanRouter = t.router({
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlan: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateScalingPlanRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateScalingPlanResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
