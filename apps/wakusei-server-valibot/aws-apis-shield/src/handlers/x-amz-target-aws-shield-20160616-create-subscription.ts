import { os } from '@orpc/server'
import { CreateSubscriptionRequestSchema, CreateSubscriptionResponseSchema } from '../components'

export const postXAmzTargetAWSShield20160616CreateSubscription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.CreateSubscription',
    description:
      "<p>Activates Shield Advanced for an account.</p> <note> <p>For accounts that are members of an Organizations organization, Shield Advanced subscriptions are billed against the organization's payer account, regardless of whether the payer account itself is subscribed. </p> </note> <p>When you initially create a subscription, your subscription is set to be automatically renewed at the end of the existing subscription period. You can change this by submitting an <code>UpdateSubscription</code> request. </p>",
    successDescription: 'Success',
  })
  .input(CreateSubscriptionRequestSchema)
  .output(CreateSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
