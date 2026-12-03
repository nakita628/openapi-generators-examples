import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemExpiredEventSchema } from '../components'

export const postOmnichannelSubscriptionItemExpired = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_expired',
    summary: 'Triggered when an omnichannel subscription item expires',
    description: 'Triggered when an omnichannel subscription item is expired.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemExpiredEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
