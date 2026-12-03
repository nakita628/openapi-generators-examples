import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateScalingPlanRequestSchema, UpdateScalingPlanResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanRouter = t.router({
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlan: t.procedure
    .input(UpdateScalingPlanRequestSchema)
    .output(UpdateScalingPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
