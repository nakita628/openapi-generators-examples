import { os } from '@orpc/server'
import { SubscriptionChangedWithBackdatingEventSchema } from '../components'

export const postSubscriptionChangedWithBackdating = os
  .route({
    method: 'POST',
    path: '/subscription_changed_with_backdating',
    summary:
      'Triggered when a subscription is changed with changes_scheduled_at set to a value in the past.',
    description:
      'Triggered when a subscription is changed with changes_scheduled_at set to a value in the past.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionChangedWithBackdatingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
