import { os } from '@orpc/server'
import { EntitlementOverridesUpdatedEventSchema } from '../components'

export const postEntitlementOverridesUpdated = os
  .route({
    method: 'POST',
    path: '/entitlement_overrides_updated',
    summary: 'One or more `entitlement_override`s for a subscription were added or updated.',
    description: 'One or more `entitlement_override`s for a subscription were added or updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(EntitlementOverridesUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
