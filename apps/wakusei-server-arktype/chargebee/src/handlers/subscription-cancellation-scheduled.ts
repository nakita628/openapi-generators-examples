import { os } from '@orpc/server'
import { SubscriptionCancellationScheduledEventSchema } from '../components'

export const postSubscriptionCancellationScheduled = os
  .route({
    method: 'POST',
    path: '/subscription_cancellation_scheduled',
    summary: 'Triggered when subscription is scheduled to cancel at end of current term.',
    description: 'Triggered when subscription is scheduled to cancel at end of current term.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionCancellationScheduledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
