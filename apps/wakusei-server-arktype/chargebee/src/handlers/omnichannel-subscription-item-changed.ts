import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemChangedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemChanged = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_changed',
    summary: 'Triggered when an omnichannel subscription item is changed',
    description: 'Triggered when an omnichannel subscription item is changed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemChangedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
