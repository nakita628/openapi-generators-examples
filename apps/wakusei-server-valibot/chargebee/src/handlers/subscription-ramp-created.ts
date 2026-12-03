import { os } from '@orpc/server'
import { SubscriptionRampCreatedEventSchema } from '../components'

export const postSubscriptionRampCreated = os
  .route({
    method: 'POST',
    path: '/subscription_ramp_created',
    summary: 'Triggered when a ramp is created.',
    description: 'Triggered when a ramp is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionRampCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
