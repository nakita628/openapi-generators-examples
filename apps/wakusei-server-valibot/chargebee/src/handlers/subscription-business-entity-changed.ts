import { os } from '@orpc/server'
import { SubscriptionBusinessEntityChangedEventSchema } from '../components'

export const postSubscriptionBusinessEntityChanged = os
  .route({
    method: 'POST',
    path: '/subscription_business_entity_changed',
    summary: "Triggered when a subscription's business entity is changed",
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionBusinessEntityChangedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
