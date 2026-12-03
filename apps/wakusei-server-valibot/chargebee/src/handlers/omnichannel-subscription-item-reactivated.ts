import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemReactivatedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemReactivated = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_reactivated',
    summary: "Triggered when an omnichannel subscription item's refund is reversed",
    description: "Triggered when an omnichannel subscription item's refund is reversed.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemReactivatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
