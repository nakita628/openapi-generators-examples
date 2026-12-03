import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemUpgradedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemUpgraded = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_upgraded',
    summary: 'Triggered when an omnichannel subscription item is upgraded',
    description: 'Triggered when an omnichannel subscription item is upgraded.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemUpgradedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
