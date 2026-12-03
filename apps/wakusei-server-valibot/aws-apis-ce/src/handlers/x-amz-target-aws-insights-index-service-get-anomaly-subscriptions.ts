import { os } from '@orpc/server'
import {
  GetAnomalySubscriptionsRequestSchema,
  GetAnomalySubscriptionsResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions',
    description:
      'Retrieves the cost anomaly subscription objects for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs). ',
    successDescription: 'Success',
  })
  .input(GetAnomalySubscriptionsRequestSchema)
  .output(GetAnomalySubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
