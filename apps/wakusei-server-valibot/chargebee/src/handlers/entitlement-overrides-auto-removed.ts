import { os } from '@orpc/server'
import { EntitlementOverridesAutoRemovedEventSchema } from '../components'

export const postEntitlementOverridesAutoRemoved = os
  .route({
    method: 'POST',
    path: '/entitlement_overrides_auto_removed',
    summary:
      'When a limited period `entitlement_override` expires, it is no longer returned. No event is immediately triggered for it. However, after expiry, the `entitlement_override` record gets deleted within 12 hours, triggering the `entitlement_overrides_auto_removed` event. Therefore, this event can be considered a delayed notification for one or more `entitlement_overrides` having expired.',
    description:
      'When a limited period `entitlement_override` expires, it is no longer returned. No event is immediately triggered for it. However, after expiry, the `entitlement_override` record gets deleted within 12 hours, triggering the `entitlement_overrides_auto_removed` event. Therefore, this event can be considered a delayed notification for one or more `entitlement_overrides` having expired.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(EntitlementOverridesAutoRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
