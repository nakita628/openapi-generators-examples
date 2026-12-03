import { os } from '@orpc/server'
import {
  CancelDataQualityRuleRecommendationRunRequestSchema,
  CancelDataQualityRuleRecommendationRunResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun',
    description: 'Cancels the specified recommendation run that was being used to generate rules.',
    successDescription: 'Success',
  })
  .input(CancelDataQualityRuleRecommendationRunRequestSchema)
  .output(CancelDataQualityRuleRecommendationRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
