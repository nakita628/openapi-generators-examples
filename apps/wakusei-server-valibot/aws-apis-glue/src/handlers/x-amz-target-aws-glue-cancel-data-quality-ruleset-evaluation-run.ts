import { os } from '@orpc/server'
import {
  CancelDataQualityRulesetEvaluationRunRequestSchema,
  CancelDataQualityRulesetEvaluationRunResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueCancelDataQualityRulesetEvaluationRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun',
    description: 'Cancels a run where a ruleset is being evaluated against a data source.',
    successDescription: 'Success',
  })
  .input(CancelDataQualityRulesetEvaluationRunRequestSchema)
  .output(CancelDataQualityRulesetEvaluationRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
