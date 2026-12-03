import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemCancellationScheduledEventSchema } from '../components'

export const postOmnichannelSubscriptionItemCancellationScheduled = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_cancellation_scheduled',
    summary: 'Triggered when an omnichannel subscription item is scheduled for cancellation',
    description: 'Triggered when an omnichannel subscription item is scheduled for cancellation.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemCancellationScheduledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
