import { os } from '@orpc/server'
import { OmnichannelSubscriptionItemDunningStartedEventSchema } from '../components'

export const postOmnichannelSubscriptionItemDunningStarted = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_item_dunning_started',
    summary: "Triggered when an omnichannel subscription item's dunning has started",
    description: 'Triggered when an omnichannel subscription item has entered a dunning period.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionItemDunningStartedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
