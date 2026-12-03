import { os } from '@orpc/server'
import { SubscriptionScheduledCancellationRemovedEventSchema } from '../components'

export const postSubscriptionScheduledCancellationRemoved = os
  .route({
    method: 'POST',
    path: '/subscription_scheduled_cancellation_removed',
    summary: 'Triggered when scheduled cancellation is removed for the subscription.',
    description: 'Triggered when scheduled cancellation is removed for the subscription.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionScheduledCancellationRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
