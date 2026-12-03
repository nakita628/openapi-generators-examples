import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartDataQualityRuleRecommendationRunRequestSchema,
  StartDataQualityRuleRecommendationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartDataQualityRuleRecommendationRunRouter = t.router({
  postXAmzTargetAWSGlueStartDataQualityRuleRecommendationRun: t.procedure
    .input(Schema.toStandardSchemaV1(StartDataQualityRuleRecommendationRunRequestSchema))
    .output(Schema.toStandardSchemaV1(StartDataQualityRuleRecommendationRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
