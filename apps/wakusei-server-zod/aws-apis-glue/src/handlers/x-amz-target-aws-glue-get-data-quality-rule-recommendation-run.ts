import { os } from '@orpc/server'
import {
  GetDataQualityRuleRecommendationRunRequestSchema,
  GetDataQualityRuleRecommendationRunResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetDataQualityRuleRecommendationRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetDataQualityRuleRecommendationRun',
    description: 'Gets the specified recommendation run that was used to generate rules.',
    successDescription: 'Success',
  })
  .input(GetDataQualityRuleRecommendationRunRequestSchema)
  .output(GetDataQualityRuleRecommendationRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
