import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemDowngradeScheduledEventSchema } from '../components'

export const postOmnichannelSubscriptionItemDowngradeScheduled = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_downgrade_scheduled',
    summary: 'Triggered when an omnichannel subscription item downgrade is scheduled',
    deprecated: true,
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemDowngradeScheduledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
