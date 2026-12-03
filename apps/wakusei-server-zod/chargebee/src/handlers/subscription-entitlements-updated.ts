import { os } from '@orpc/server'
import { SubscriptionEntitlementsUpdatedEventSchema } from '../components'

export const postSubscriptionEntitlementsUpdated = os
  .route({
    method: 'POST',
    path: '/subscription_entitlements_updated',
    summary:
      'Triggered on subscription update, alongside the subscription_updated event whenever the subscription has subscription_entitlements updated. The event payload contains the first 100 subscription_entitlements. The has_next attribute is set to true if more than 100 subscription entitlements are available. You can retrieve the next page by calling the “List subscription entitlements” endpoint, passing the offset parameter as 1.',
    description:
      'Triggered on subscription change, alongside the subscription_changed event whenever there are updates to a subscription\'s entitlements resulting from modifications to its recurring and non recurring items. The event payload contains the first 100 subscription_entitlements. The has_next attribute is set to true if more than 100 subscription entitlements are available. You can retrieve the next page by calling the "List subscription entitlements" endpoint, passing the offset parameter as 1.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionEntitlementsUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
