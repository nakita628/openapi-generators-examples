import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemScheduledDowngradeRemovedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemScheduledDowngradeRemoved = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_scheduled_downgrade_removed',
    summary: 'Triggered when an omnichannel subscription item scheduled downgrade is removed',
    deprecated: true,
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemScheduledDowngradeRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
