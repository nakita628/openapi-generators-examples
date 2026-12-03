import { os } from '@orpc/server'
import {
  UpdateAnomalySubscriptionRequestSchema,
  UpdateAnomalySubscriptionResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription',
    description: 'Updates an existing cost anomaly monitor subscription. ',
    successDescription: 'Success',
  })
  .input(UpdateAnomalySubscriptionRequestSchema)
  .output(UpdateAnomalySubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
