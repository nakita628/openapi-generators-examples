import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDataQualityRuleRecommendationRunRequestSchema,
  GetDataQualityRuleRecommendationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDataQualityRuleRecommendationRunRouter = t.router({
  postXAmzTargetAWSGlueGetDataQualityRuleRecommendationRun: t.procedure
    .input(GetDataQualityRuleRecommendationRunRequestSchema)
    .output(GetDataQualityRuleRecommendationRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
