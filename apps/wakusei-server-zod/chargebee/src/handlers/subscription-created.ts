import { os } from '@orpc/server'
import { SubscriptionCreatedEventSchema } from '../components'

export const postSubscriptionCreated = os
  .route({
    method: 'POST',
    path: '/subscription_created',
    summary: 'Triggered when a new subscription is created.',
    description: 'Triggered when a new subscription is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
