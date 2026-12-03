import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemRenewedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemRenewed = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_renewed',
    summary: 'Triggered when an omnichannel subscription item is renewed',
    description: 'Triggered when an omnichannel subscription item is renewed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemRenewedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
