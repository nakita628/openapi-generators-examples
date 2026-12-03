import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelDataQualityRuleRecommendationRunRequestSchema,
  CancelDataQualityRuleRecommendationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunRouter = t.router({
  postXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRun: t.procedure
    .input(Schema.toStandardSchemaV1(CancelDataQualityRuleRecommendationRunRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelDataQualityRuleRecommendationRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
