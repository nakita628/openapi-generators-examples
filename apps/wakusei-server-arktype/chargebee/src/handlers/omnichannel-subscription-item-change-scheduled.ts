import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemChangeScheduledEventSchema } from '../components'

export const postOmnichannelSubscriptionItemChangeScheduled = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_change_scheduled',
    summary: 'Triggered when an omnichannel subscription item change is scheduled',
    description: 'Triggered when an omnichannel subscription item change is scheduled.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemChangeScheduledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
