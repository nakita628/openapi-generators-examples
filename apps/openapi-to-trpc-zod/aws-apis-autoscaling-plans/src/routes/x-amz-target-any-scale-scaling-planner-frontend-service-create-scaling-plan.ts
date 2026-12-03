import { initTRPC, TRPCError } from '@trpc/server'
import { CreateScalingPlanRequestSchema, CreateScalingPlanResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanRouter = t.router({
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlan: t.procedure
    .input(CreateScalingPlanRequestSchema)
    .output(CreateScalingPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
