import { os } from '@orpc/server'
import { SubscriptionCanceledWithBackdatingEventSchema } from '../components'

export const postSubscriptionCanceledWithBackdating = os
  .route({
    method: 'POST',
    path: '/subscription_canceled_with_backdating',
    summary: 'Triggered when a subscription is canceled with cancel_at set to a value in the past.',
    description:
      'Triggered when a subscription is canceled with cancel_at set to a value in the past.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionCanceledWithBackdatingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
