import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemDunningExpiredEventSchema } from '../components'

export const postOmnichannelSubscriptionItemDunningExpired = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_dunning_expired',
    summary: "Triggered when an omnichannel subscription item's dunning has expired",
    description: "Triggered when an omnichannel subscription item's dunning period has expired.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemDunningExpiredEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
