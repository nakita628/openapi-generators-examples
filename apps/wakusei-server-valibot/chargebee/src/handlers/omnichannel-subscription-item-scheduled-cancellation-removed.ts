import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemScheduledCancellationRemovedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemScheduledCancellationRemoved = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_scheduled_cancellation_removed',
    summary: 'Triggered when an omnichannel subscription item scheduled cancellation is removed',
    description:
      'Triggered when an omnichannel subscription item scheduled cancellation is removed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemScheduledCancellationRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
