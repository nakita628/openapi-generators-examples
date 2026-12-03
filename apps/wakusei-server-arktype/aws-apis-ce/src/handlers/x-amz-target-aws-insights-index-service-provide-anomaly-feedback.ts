import { os } from '@orpc/server'
import {
  ProvideAnomalyFeedbackRequestSchema,
  ProvideAnomalyFeedbackResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedback = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback',
    description: 'Modifies the feedback property of a given cost anomaly. ',
    successDescription: 'Success',
  })
  .input(ProvideAnomalyFeedbackRequestSchema)
  .output(ProvideAnomalyFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
