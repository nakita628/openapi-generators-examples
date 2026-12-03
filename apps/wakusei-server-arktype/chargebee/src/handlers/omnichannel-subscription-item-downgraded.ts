import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemDowngradedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemDowngraded = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_downgraded',
    summary: 'Triggered when an omnichannel subscription item is downgraded',
    description: 'Triggered when an omnichannel subscription item is downgraded.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemDowngradedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
