import { os } from '@orpc/server'
import { EntitlementOverridesRemovedEventSchema } from '../components'

export const postEntitlementOverridesRemoved = os
  .route({
    method: 'POST',
    path: '/entitlement_overrides_removed',
    summary:
      'Triggered when one or more `entitlement_override` objects are removed. This is not triggered when Chargebee removes the objects automatically upon expiry.',
    description:
      'Triggered when one or more `entitlement_override` objects are removed. This is not triggered when Chargebee removes the objects automatically upon expiry.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(EntitlementOverridesRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
