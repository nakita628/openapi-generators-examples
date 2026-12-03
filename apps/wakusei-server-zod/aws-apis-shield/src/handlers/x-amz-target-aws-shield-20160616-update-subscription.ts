import { os } from '@orpc/server'
import { UpdateSubscriptionRequestSchema, UpdateSubscriptionResponseSchema } from '../components'

export const postXAmzTargetAWSShield20160616UpdateSubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.UpdateSubscription',
    description:
      "<p>Updates the details of an existing subscription. Only enter values for parameters you want to change. Empty parameters are not updated.</p> <note> <p>For accounts that are members of an Organizations organization, Shield Advanced subscriptions are billed against the organization's payer account, regardless of whether the payer account itself is subscribed. </p> </note>",
    successDescription: 'Success',
  })
  .input(UpdateSubscriptionRequestSchema)
  .output(UpdateSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
