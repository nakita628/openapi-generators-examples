import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetECSServiceRecommendationProjectedMetricsRequestSchema,
  GetECSServiceRecommendationProjectedMetricsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsRouter =
  t.router({
    postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetrics: t.procedure
      .input(Schema.toStandardSchemaV1(GetECSServiceRecommendationProjectedMetricsRequestSchema))
      .output(Schema.toStandardSchemaV1(GetECSServiceRecommendationProjectedMetricsResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
