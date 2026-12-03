import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetECSServiceRecommendationProjectedMetricsRequestSchema,
  GetECSServiceRecommendationProjectedMetricsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsRouter =
  t.router({
    postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetrics: t.procedure
      .input(GetECSServiceRecommendationProjectedMetricsRequestSchema)
      .output(GetECSServiceRecommendationProjectedMetricsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
