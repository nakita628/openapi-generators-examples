import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAutoScalingGroupRecommendationsRequestSchema,
  GetAutoScalingGroupRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendations: t.procedure
    .input(GetAutoScalingGroupRecommendationsRequestSchema)
    .output(GetAutoScalingGroupRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
