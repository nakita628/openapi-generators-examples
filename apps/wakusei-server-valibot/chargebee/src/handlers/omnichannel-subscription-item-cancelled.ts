import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemCancelledEventSchema } from '../components'

export const postOmnichannelSubscriptionItemCancelled = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_cancelled',
    summary: 'Triggered when an omnichannel subscription item is cancelled',
    description: 'Triggered when an omnichannel subscription item is cancelled.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemCancelledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
