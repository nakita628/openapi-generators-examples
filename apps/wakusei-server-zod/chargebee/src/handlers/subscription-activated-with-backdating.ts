import { os } from '@orpc/server'
import { SubscriptionActivatedWithBackdatingEventSchema } from '../components'

export const postSubscriptionActivatedWithBackdating = os
  .route({
    method: 'POST',
    path: '/subscription_activated_with_backdating',
    summary:
      'Triggered after the subscription changes to `active` from another `status`, while the change is backdated.',
    description:
      'Triggered after the subscription changes to `active` from another `status`, while the change is backdated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionActivatedWithBackdatingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
