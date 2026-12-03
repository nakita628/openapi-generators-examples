import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDataQualityRulesetEvaluationRunRequestSchema,
  GetDataQualityRulesetEvaluationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunRouter = t.router({
  postXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRun: t.procedure
    .input(GetDataQualityRulesetEvaluationRunRequestSchema)
    .output(GetDataQualityRulesetEvaluationRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
