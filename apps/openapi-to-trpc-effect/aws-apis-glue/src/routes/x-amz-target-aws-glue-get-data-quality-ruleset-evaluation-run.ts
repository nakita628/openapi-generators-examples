import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDataQualityRulesetEvaluationRunRequestSchema,
  GetDataQualityRulesetEvaluationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDataQualityRulesetEvaluationRunRouter = t.router({
  postXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRun: t.procedure
    .input(Schema.toStandardSchemaV1(GetDataQualityRulesetEvaluationRunRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDataQualityRulesetEvaluationRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
