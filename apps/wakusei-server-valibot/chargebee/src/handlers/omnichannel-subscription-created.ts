import { os } from '@orpc/server'
import { OmnichannelSubscriptionCreatedEventSchema } from '../components'

export const postOmnichannelSubscriptionCreated = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_created',
    summary: 'Triggered when an omnichannel subscription is created',
    description: 'Triggered when an omnichannel subscription is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
