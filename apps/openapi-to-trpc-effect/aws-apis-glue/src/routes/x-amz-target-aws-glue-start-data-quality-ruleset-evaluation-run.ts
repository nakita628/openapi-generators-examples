import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartDataQualityRulesetEvaluationRunRequestSchema,
  StartDataQualityRulesetEvaluationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartDataQualityRulesetEvaluationRunRouter = t.router({
  postXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRun: t.procedure
    .input(Schema.toStandardSchemaV1(StartDataQualityRulesetEvaluationRunRequestSchema))
    .output(Schema.toStandardSchemaV1(StartDataQualityRulesetEvaluationRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
