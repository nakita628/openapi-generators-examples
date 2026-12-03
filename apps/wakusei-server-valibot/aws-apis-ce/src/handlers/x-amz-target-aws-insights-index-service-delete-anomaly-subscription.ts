import { os } from '@orpc/server'
import {
  DeleteAnomalySubscriptionRequestSchema,
  DeleteAnomalySubscriptionResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription',
    description: 'Deletes a cost anomaly subscription. ',
    successDescription: 'Success',
  })
  .input(DeleteAnomalySubscriptionRequestSchema)
  .output(DeleteAnomalySubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
