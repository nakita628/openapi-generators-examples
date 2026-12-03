import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemUpdatedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemUpdated = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_updated',
    summary: 'Triggered when an omnichannel subscription item is updated',
    description: 'Triggered when an omnichannel subscription item is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
