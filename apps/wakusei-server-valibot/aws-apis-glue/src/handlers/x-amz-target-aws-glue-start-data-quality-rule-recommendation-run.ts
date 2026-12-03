import { os } from '@orpc/server'
import {
  StartDataQualityRuleRecommendationRunRequestSchema,
  StartDataQualityRuleRecommendationRunResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueStartDataQualityRuleRecommendationRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun',
    description:
      "Starts a recommendation run that is used to generate rules when you don't know what rules to write. Glue Data Quality analyzes the data and comes up with recommendations for a potential ruleset. You can then triage the ruleset and modify the generated ruleset to your liking.",
    successDescription: 'Success',
  })
  .input(StartDataQualityRuleRecommendationRunRequestSchema)
  .output(StartDataQualityRuleRecommendationRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
