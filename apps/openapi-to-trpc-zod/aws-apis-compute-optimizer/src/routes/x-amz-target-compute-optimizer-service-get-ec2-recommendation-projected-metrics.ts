import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetEC2RecommendationProjectedMetricsRequestSchema,
  GetEC2RecommendationProjectedMetricsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsRouter = t.router(
  {
    postXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetrics: t.procedure
      .input(GetEC2RecommendationProjectedMetricsRequestSchema)
      .output(GetEC2RecommendationProjectedMetricsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
