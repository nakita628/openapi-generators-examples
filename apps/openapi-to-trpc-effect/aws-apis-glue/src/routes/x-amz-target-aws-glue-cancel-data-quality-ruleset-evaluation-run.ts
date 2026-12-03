import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelDataQualityRulesetEvaluationRunRequestSchema,
  CancelDataQualityRulesetEvaluationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRunRouter = t.router({
  postXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRun: t.procedure
    .input(Schema.toStandardSchemaV1(CancelDataQualityRulesetEvaluationRunRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelDataQualityRulesetEvaluationRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
