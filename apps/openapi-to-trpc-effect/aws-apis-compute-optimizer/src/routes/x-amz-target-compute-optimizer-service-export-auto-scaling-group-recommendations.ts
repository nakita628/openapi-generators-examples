import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExportAutoScalingGroupRecommendationsRequestSchema,
  ExportAutoScalingGroupRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsRouter =
  t.router({
    postXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendations: t.procedure
      .input(Schema.toStandardSchemaV1(ExportAutoScalingGroupRecommendationsRequestSchema))
      .output(Schema.toStandardSchemaV1(ExportAutoScalingGroupRecommendationsResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
