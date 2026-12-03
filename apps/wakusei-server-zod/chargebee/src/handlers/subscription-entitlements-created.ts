import { os } from '@orpc/server'
import { SubscriptionEntitlementsCreatedEventSchema } from '../components'

export const postSubscriptionEntitlementsCreated = os
  .route({
    method: 'POST',
    path: '/subscription_entitlements_created',
    summary:
      'Triggered on subscription creation, alongside the subscription_created event whenever the subscription has subscription_entitlements. The event payload contains the first 100 subscription_entitlements. The has_next attribute is set to true if more than 100 subscription entitlements are available. You can retrieve the next page by calling the “List subscription entitlements” endpoint, passing the offset parameter as 1.',
    description:
      'Triggered on subscription creation, alongside the subscription_created event whenever the subscription has subscription_entitlements. The event payload contains the first 100 subscription_entitlements. The has_next attribute is set to true if more than 100 subscription entitlements are available. You can retrieve the next page by calling the "List subscription entitlements" endpoint, passing the offset parameter as 1.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionEntitlementsCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
