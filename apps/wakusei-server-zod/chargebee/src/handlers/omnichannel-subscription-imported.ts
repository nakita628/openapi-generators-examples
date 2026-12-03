import { os } from '@orpc/server'
import { OmnichannelSubscriptionImportedEventSchema } from '../components'

export const postOmnichannelSubscriptionImported = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscription_imported',
    summary: 'Triggered when an omnichannel subscription is imported',
    description: 'Triggered when an omnichannel subscription is imported.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(OmnichannelSubscriptionImportedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
