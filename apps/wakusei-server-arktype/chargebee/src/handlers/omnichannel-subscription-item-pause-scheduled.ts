import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemPauseScheduledEventSchema } from '../components'

export const postOmnichannelSubscriptionItemPauseScheduled = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_pause_scheduled',
    summary: 'Triggered when an omnichannel subscription item is scheduled for pause.',
    description: 'Triggered when an omnichannel subscription item is scheduled for pause.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemPauseScheduledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
