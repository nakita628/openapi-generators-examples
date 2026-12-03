import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAutoScalingGroupRecommendationsRequestSchema,
  GetAutoScalingGroupRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendations: t.procedure
    .input(Schema.toStandardSchemaV1(GetAutoScalingGroupRecommendationsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAutoScalingGroupRecommendationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
