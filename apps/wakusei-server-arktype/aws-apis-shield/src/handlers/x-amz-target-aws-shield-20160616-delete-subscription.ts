import { os } from '@orpc/server'
import { DeleteSubscriptionRequestSchema, DeleteSubscriptionResponseSchema } from '../components'

export const postXAmzTargetAWSShield20160616DeleteSubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DeleteSubscription',
    description:
      'Removes Shield Advanced from an account. Shield Advanced requires a 1-year subscription commitment. You cannot delete a subscription prior to the completion of that commitment. ',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DeleteSubscriptionRequestSchema)
  .output(DeleteSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
