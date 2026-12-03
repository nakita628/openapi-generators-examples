import { os } from '@orpc/server'
import { SubscriptionShippingAddressUpdatedEventSchema } from '../components'

export const postSubscriptionShippingAddressUpdated = os
  .route({
    method: 'POST',
    path: '/subscription_shipping_address_updated',
    summary: 'Triggered when shipping address is added or updated for a subscription.',
    description: 'Triggered when shipping address is added or updated for a subscription.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(SubscriptionShippingAddressUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
