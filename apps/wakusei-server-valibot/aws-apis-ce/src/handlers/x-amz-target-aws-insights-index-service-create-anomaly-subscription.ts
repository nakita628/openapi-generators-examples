import { os } from '@orpc/server'
import {
  CreateAnomalySubscriptionRequestSchema,
  CreateAnomalySubscriptionResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription',
    description:
      'Adds an alert subscription to a cost anomaly detection monitor. You can use each subscription to define subscribers with email or SNS notifications. Email subscribers can set an absolute or percentage threshold and a time frequency for receiving notifications. ',
    successDescription: 'Success',
  })
  .input(CreateAnomalySubscriptionRequestSchema)
  .output(CreateAnomalySubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
