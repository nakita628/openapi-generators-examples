import { os } from '@orpc/server'
import {
  GetSubscriptionStateRequestSchema,
  GetSubscriptionStateResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616GetSubscriptionState = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.GetSubscriptionState',
    description:
      'Returns the <code>SubscriptionState</code>, either <code>Active</code> or <code>Inactive</code>.',
    successDescription: 'Success',
  })
  .input(GetSubscriptionStateRequestSchema)
  .output(GetSubscriptionStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
