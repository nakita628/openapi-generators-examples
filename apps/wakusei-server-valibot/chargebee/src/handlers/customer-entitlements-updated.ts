import { os } from '@orpc/server'
import { CustomerEntitlementsUpdatedEventSchema } from '../components'

export const postCustomerEntitlementsUpdated = os
  .route({
    method: 'POST',
    path: '/customer_entitlements_updated',
    summary: 'Triggered when entitlements for the list of customers got updated.',
    description: 'Triggered when a `customer_entitlement` is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CustomerEntitlementsUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
