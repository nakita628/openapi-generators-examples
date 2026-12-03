import { os } from '@orpc/server'
import { SubscriptionRampUpdatedEventSchema } from '../components'

export const postSubscriptionRampUpdated = os
  .route({
    method: 'POST',
    path: '/subscription_ramp_updated',
    summary: 'Triggered when a subscription ramp is updated.',
    description: 'Triggered when a ramp is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionRampUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
