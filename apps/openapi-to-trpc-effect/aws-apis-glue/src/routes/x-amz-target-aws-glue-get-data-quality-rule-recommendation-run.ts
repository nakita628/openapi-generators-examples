import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDataQualityRuleRecommendationRunRequestSchema,
  GetDataQualityRuleRecommendationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDataQualityRuleRecommendationRunRouter = t.router({
  postXAmzTargetAWSGlueGetDataQualityRuleRecommendationRun: t.procedure
    .input(Schema.toStandardSchemaV1(GetDataQualityRuleRecommendationRunRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDataQualityRuleRecommendationRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
