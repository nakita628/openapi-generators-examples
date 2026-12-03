import { os } from '@orpc/server'
import { SubscriptionCreatedWithBackdatingEventSchema } from '../components'

export const postSubscriptionCreatedWithBackdating = os
  .route({
    method: 'POST',
    path: '/subscription_created_with_backdating',
    summary:
      'Triggered when a subscription is created and the value of subscription.started_at is in the past.',
    description:
      'Triggered when a subscription is created and the value of subscription.started_at is in the past.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionCreatedWithBackdatingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
