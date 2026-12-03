import { os } from '@orpc/server'
import { OmnichannelSubscriptionMovedInEventSchema } from '../components'

export const postOmnichannelSubscriptionMovedIn = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_moved_in',
    summary: 'Triggered when an omnichannel subscription is moved to another customer',
    description: 'Triggered when an omnichannel subscription is moved to another customer\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionMovedInEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
