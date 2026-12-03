import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemResubscribedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemResubscribed = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_resubscribed',
    summary: 'Triggered when an omnichannel subscription item is resubscribed',
    description: 'Triggered when an omnichannel subscription item is resubscribed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemResubscribedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
