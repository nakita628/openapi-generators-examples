import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemGracePeriodExpiredEventSchema } from '../components'

export const postOmnichannelSubscriptionItemGracePeriodExpired = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_grace_period_expired',
    summary: "Triggered when an omnichannel subscription item's grace period has expired",
    description: "Triggered when an omnichannel subscription item's grace period has expired.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemGracePeriodExpiredEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
