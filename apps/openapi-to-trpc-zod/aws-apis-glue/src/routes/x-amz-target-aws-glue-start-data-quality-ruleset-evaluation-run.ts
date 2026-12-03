import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartDataQualityRulesetEvaluationRunRequestSchema,
  StartDataQualityRulesetEvaluationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunRouter = t.router({
  postXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRun: t.procedure
    .input(StartDataQualityRulesetEvaluationRunRequestSchema)
    .output(StartDataQualityRulesetEvaluationRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
