import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemGracePeriodStartedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemGracePeriodStarted = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_grace_period_started',
    summary: "Triggered when an omnichannel subscription item's grace period has started",
    description: 'Triggered when an omnichannel subscription item has entered a grace period.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemGracePeriodStartedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
