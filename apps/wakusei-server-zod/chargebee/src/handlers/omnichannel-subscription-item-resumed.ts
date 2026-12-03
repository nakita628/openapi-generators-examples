import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemResumedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemResumed = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_resumed',
    summary: 'Triggered when an omnichannel subscription item is resumed',
    description: 'Triggered when an omnichannel subscription item is resumed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemResumedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
