import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemRecoveredEventSchema } from '../components'

export const postOmnichannelSubscriptionItemRecovered = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_recovered',
    summary:
      'Triggered when an omnichannel subscription item is recovered from grace period or dunning',
    description:
      'Triggered when an omnichannel subscription item recovers from a billing issue and is active again.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemRecoveredEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
