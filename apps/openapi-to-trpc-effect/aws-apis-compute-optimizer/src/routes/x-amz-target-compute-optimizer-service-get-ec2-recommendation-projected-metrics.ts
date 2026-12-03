import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetEC2RecommendationProjectedMetricsRequestSchema,
  GetEC2RecommendationProjectedMetricsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsRouter = t.router(
  {
    postXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetrics: t.procedure
      .input(Schema.toStandardSchemaV1(GetEC2RecommendationProjectedMetricsRequestSchema))
      .output(Schema.toStandardSchemaV1(GetEC2RecommendationProjectedMetricsResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
