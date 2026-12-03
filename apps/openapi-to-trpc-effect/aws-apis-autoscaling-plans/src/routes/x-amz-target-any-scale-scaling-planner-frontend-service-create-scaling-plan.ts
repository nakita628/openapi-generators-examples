import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateScalingPlanRequestSchema, CreateScalingPlanResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanRouter = t.router({
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlan: t.procedure
    .input(Schema.toStandardSchemaV1(CreateScalingPlanRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateScalingPlanResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
