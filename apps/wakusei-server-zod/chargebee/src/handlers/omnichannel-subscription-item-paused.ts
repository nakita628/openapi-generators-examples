import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemPausedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemPaused = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_paused',
    summary: 'Triggered when an omnichannel subscription item is paused',
    description: 'Triggered when an omnichannel subscription item is paused.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemPausedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
