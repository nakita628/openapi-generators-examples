import { os } from '@orpc/server'
import {
  StartDataQualityRulesetEvaluationRunRequestSchema,
  StartDataQualityRulesetEvaluationRunResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueStartDataQualityRulesetEvaluationRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StartDataQualityRulesetEvaluationRun',
    description:
      'Once you have a ruleset definition (either recommended or your own), you call this operation to evaluate the ruleset against a data source (Glue table). The evaluation computes results which you can retrieve with the <code>GetDataQualityResult</code> API.',
    successDescription: 'Success',
  })
  .input(StartDataQualityRulesetEvaluationRunRequestSchema)
  .output(StartDataQualityRulesetEvaluationRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
