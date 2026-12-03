import { os } from '@orpc/server'
import {
  GetDataQualityRulesetEvaluationRunRequestSchema,
  GetDataQualityRulesetEvaluationRunResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetDataQualityRulesetEvaluationRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetDataQualityRulesetEvaluationRun',
    description: 'Retrieves a specific run where a ruleset is evaluated against a data source.',
    successDescription: 'Success',
  })
  .input(GetDataQualityRulesetEvaluationRunRequestSchema)
  .output(GetDataQualityRulesetEvaluationRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
