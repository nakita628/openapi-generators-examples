import { os } from '@orpc/server'
import {
  DescribeSubscriptionRequestSchema,
  DescribeSubscriptionResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616DescribeSubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DescribeSubscription',
    description: 'Provides details about the Shield Advanced subscription for an account.',
    successDescription: 'Success',
  })
  .input(DescribeSubscriptionRequestSchema)
  .output(DescribeSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
