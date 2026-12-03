import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelDataQualityRulesetEvaluationRunRequestSchema,
  CancelDataQualityRulesetEvaluationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunRouter = t.router({
  postXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRun: t.procedure
    .input(CancelDataQualityRulesetEvaluationRunRequestSchema)
    .output(CancelDataQualityRulesetEvaluationRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
