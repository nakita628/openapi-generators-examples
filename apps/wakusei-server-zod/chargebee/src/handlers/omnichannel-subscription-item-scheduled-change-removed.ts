import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemScheduledChangeRemovedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemScheduledChangeRemoved = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_scheduled_change_removed',
    summary: 'Triggered when an omnichannel subscription item scheduled change is removed',
    description: 'Triggered when an omnichannel subscription item scheduled change is removed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemScheduledChangeRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
